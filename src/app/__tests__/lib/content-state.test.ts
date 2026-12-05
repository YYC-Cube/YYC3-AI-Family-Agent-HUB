/**
 * @file: content-state.test.ts
 * @description: 内容状态承重模块契约测试（状态机 / 幂等 / 并发 / 重建 / 协议闸门）
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [test],[agent],[content-state]
 */

import { describe, expect, it } from "vitest";
import {
  IllegalTransitionError,
  InMemoryContentStateStore,
  ProtocolPolicyError,
  V1_PROTOCOL_POLICY,
  V2_PROTOCOL_POLICY,
  assertProtocolAllowed,
  isProtocolAllowed,
} from "../../lib/agent/content-state";
import type {
  ContentActorRole,
  ContentEvent,
  ContentEventType,
  ContentStatus,
} from "../../lib/agent/content-state";

let seq = 0;

function event(
  eventType: ContentEventType,
  fromStatus: ContentStatus,
  toStatus: ContentStatus,
  payload: Record<string, unknown> = {},
  overrides: Partial<ContentEvent> = {},
): ContentEvent {
  seq += 1;
  return {
    eventId: `evt-${seq}`,
    contentId: "content-1",
    campaignId: "campaign-1",
    eventType,
    fromStatus,
    toStatus,
    actorRole: "meta-oracle" as ContentActorRole,
    traceId: `trace-${seq}`,
    payload,
    occurredAt: `2026-11-26T00:00:${String(seq).padStart(2, "0")}.000Z`,
    schemaVersion: "1.0",
    ...overrides,
  };
}

const fingerprint = "fp-abc";

function created(): ContentEvent {
  return event("content_created", "draft", "draft", {
    tenantId: "tenant-1",
    channelSet: ["wechat", "xiaohongshu"],
    contentFingerprint: fingerprint,
    riskLevel: "medium",
  });
}

function toApproved(): ContentEvent[] {
  return [
    created(),
    event("draft_completed", "draft", "self_checked"),
    event("self_check_passed", "self_checked", "quality_review"),
    event("quality_passed", "quality_review", "compliance_review"),
    event("compliance_passed", "compliance_review", "approved"),
  ];
}

describe("content-state 状态机", () => {
  it("合法全链路：draft → archived", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved()) store.append(e);

    store.append(event("cert_issued", "approved", "approved", { certId: "cert-1" }));
    store.append(event("scheduled", "approved", "scheduled"));
    store.append(
      event("published", "scheduled", "published", {
        certId: "cert-1",
        contentFingerprint: fingerprint,
      }),
    );
    store.append(event("metrics_collected", "published", "measured"));
    const state = store.append(event("archived", "measured", "archived"));

    expect(state.status).toBe("archived");
    expect(state.version).toBe(10);
    expect(state.reviewCertId).toBe("cert-1");
    expect(store.history("content-1")).toHaveLength(10);
  });

  it("拒绝跳过审核：draft → approved", () => {
    const store = new InMemoryContentStateStore();
    store.append(created());
    expect(() =>
      store.append(event("compliance_passed", "draft", "approved")),
    ).toThrow(IllegalTransitionError);
  });

  it("未审不发：缺少审核凭证不得发布", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved()) store.append(e);
    store.append(event("scheduled", "approved", "scheduled"));

    expect(() =>
      store.append(
        event("published", "scheduled", "published", {
          certId: "cert-x",
          contentFingerprint: fingerprint,
        }),
      ),
    ).toThrow(/未审不发/);
  });

  it("内容指纹不一致时凭证失效", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved()) store.append(e);
    store.append(event("cert_issued", "approved", "approved", { certId: "cert-1" }));
    store.append(event("scheduled", "approved", "scheduled"));

    expect(() =>
      store.append(
        event("published", "scheduled", "published", {
          certId: "cert-1",
          contentFingerprint: "fp-changed",
        }),
      ),
    ).toThrow(/指纹不匹配/);
  });

  it("驳回后不得直接排期", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved().slice(0, 3)) store.append(e);
    store.append(event("quality_rejected", "quality_review", "rejected"));

    expect(() =>
      store.append(event("scheduled", "rejected", "scheduled")),
    ).toThrow(IllegalTransitionError);
  });

  it("撤回内容不得自动复投", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved()) store.append(e);
    store.append(event("withdrawn", "approved", "withdrawn"));

    expect(() =>
      store.append(event("published", "withdrawn", "published")),
    ).toThrow(IllegalTransitionError);
  });

  it("熔断进入 failed，人工接管后可回到 draft", () => {
    const store = new InMemoryContentStateStore();
    store.append(created());
    store.append(event("circuit_opened", "draft", "failed", { blockedReason: "CIRCUIT" }));
    const state = store.append(event("manual_recovered", "failed", "draft"));
    expect(state.status).toBe("draft");
  });

  it("重复事件幂等：版本不重复递增", () => {
    const store = new InMemoryContentStateStore();
    const createdEvent = created();
    const first = store.append(createdEvent);
    const duplicated = store.append(createdEvent);
    expect(duplicated.version).toBe(first.version);
    expect(store.history("content-1")).toHaveLength(1);
  });

  it("乐观锁：expectedVersion 不一致时拒绝", () => {
    const store = new InMemoryContentStateStore();
    store.append(created());
    expect(() =>
      store.append(
        event("draft_completed", "draft", "self_checked", { expectedVersion: 99 }),
      ),
    ).toThrow(/版本冲突/);
  });

  it("快照可由事件重建且与现值一致", () => {
    const store = new InMemoryContentStateStore();
    for (const e of toApproved()) store.append(e);
    store.append(event("cert_issued", "approved", "approved", { certId: "cert-1" }));

    const current = store.get("content-1");
    const rebuilt = store.rebuild("content-1");
    expect(rebuilt).toEqual(current);
  });
});

describe("V1 协议闸门", () => {
  it("V1 允许 MCP", () => {
    expect(isProtocolAllowed("mcp")).toBe(true);
    expect(() => assertProtocolAllowed("mcp")).not.toThrow();
  });

  it("V1 禁止 A2A", () => {
    expect(isProtocolAllowed("a2a")).toBe(false);
    expect(() => assertProtocolAllowed("a2a")).toThrow(ProtocolPolicyError);
    expect(() => assertProtocolAllowed("a2a")).toThrow(/A2A_POLICY_VIOLATION/);
  });

  it("V2 开放 A2A", () => {
    expect(V1_PROTOCOL_POLICY.a2a).toBe(false);
    expect(isProtocolAllowed("a2a", V2_PROTOCOL_POLICY)).toBe(true);
    expect(() => assertProtocolAllowed("a2a", V2_PROTOCOL_POLICY)).not.toThrow();
  });
});
