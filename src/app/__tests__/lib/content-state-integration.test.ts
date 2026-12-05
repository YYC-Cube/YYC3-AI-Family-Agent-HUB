/**
 * @file: content-state-integration.test.ts
 * @description: 状态承重接线 / PostgreSQL 实现 / A2A 信封集成测试
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [test],[agent],[content-state],[integration]
 */

import { describe, expect, it } from "vitest";
import { AgentOrchestrator } from "../../lib/agent/agent-orchestrator";
import {
  A2AEnvelopeError,
  IllegalTransitionError,
  PostgresContentStateStore,
  ProtocolPolicyError,
  V1_PROTOCOL_POLICY,
  V2_PROTOCOL_POLICY,
  buildA2AEnvelope,
} from "../../lib/agent/content-state";
import type {
  ContentEvent,
  ContentEventRow,
  ContentStateRow,
  SqlExecutor,
} from "../../lib/agent/content-state";

let seq = 0;

function makeEvent(
  eventType: ContentEvent["eventType"],
  fromStatus: ContentEvent["fromStatus"],
  toStatus: ContentEvent["toStatus"],
  payload: Record<string, unknown> = {},
): ContentEvent {
  seq += 1;
  return {
    eventId: `evt-${seq}`,
    contentId: "content-1",
    campaignId: "campaign-1",
    eventType,
    fromStatus,
    toStatus,
    actorRole: "meta-oracle",
    traceId: `trace-${seq}`,
    payload,
    occurredAt: `2026-11-26T00:00:${String(seq).padStart(2, "0")}.000Z`,
    schemaVersion: "1.0",
  };
}

function createdEvent(): ContentEvent {
  return makeEvent("content_created", "draft", "draft", {
    tenantId: "tenant-1",
    channelSet: ["wechat"],
    contentFingerprint: "fp-1",
    riskLevel: "low",
  });
}

/** 以 SQL 文本分派的内存替身，仅实现被测语句所需语义 */
class FakeSql implements SqlExecutor {
  readonly events = new Map<string, ContentEventRow>();
  readonly states = new Map<string, ContentStateRow>();
  /** 模拟读后写之间发生并发修改，使下一次快照 upsert 落空 */
  conflictNextStateWrite = false;

  async query<T = Record<string, unknown>>(
    text: string,
    params: readonly unknown[] = [],
  ): Promise<{ rows: T[] }> {
    if (text.includes("INSERT INTO content_events")) {
      const eventId = String(params[0]);
      if (this.events.has(eventId)) return { rows: [] };
      this.events.set(eventId, {
        event_id: eventId,
        content_id: String(params[1]),
        campaign_id: String(params[2]),
        event_type: String(params[3]),
        from_status: String(params[4]),
        to_status: String(params[5]),
        actor_role: String(params[6]),
        trace_id: String(params[7]),
        payload: JSON.parse(String(params[8])) as Record<string, unknown>,
        occurred_at: String(params[9]),
        schema_version: String(params[10]),
      });
      return { rows: [{ event_id: eventId }] as T[] };
    }

    if (text.includes("INSERT INTO content_state")) {
      if (this.conflictNextStateWrite) {
        this.conflictNextStateWrite = false;
        return { rows: [] };
      }
      const contentId = String(params[0]);
      const expected = Number(params[14]);
      const existing = this.states.get(contentId);
      if (existing && existing.version !== expected) return { rows: [] };
      const row: ContentStateRow = {
        content_id: contentId,
        campaign_id: String(params[1]),
        tenant_id: String(params[2]),
        status: String(params[3]),
        version: Number(params[4]),
        channel_set: params[5] as string[],
        review_cert_id: (params[6] as string | null) ?? null,
        content_fingerprint: String(params[7]),
        risk_level: String(params[8]),
        blocked_reason: (params[9] as string | null) ?? null,
        next_action: String(params[10]),
        updated_at: String(params[11]),
        trace_id: String(params[12]),
        last_event_id: String(params[13]),
      };
      this.states.set(contentId, row);
      return { rows: [{ version: row.version }] as T[] };
    }

    if (text.includes("FROM content_state")) {
      const row = this.states.get(String(params[0]));
      return { rows: row ? ([row] as T[]) : [] };
    }

    if (text.includes("FROM content_events")) {
      const rows = [...this.events.values()].filter(
        (row) => row.content_id === String(params[0]),
      );
      return { rows: rows as T[] };
    }

    throw new Error(`FakeSql 未识别语句: ${text.slice(0, 40)}`);
  }
}

describe("AgentOrchestrator 状态承重接线", () => {
  it("通过编排器完成创建与读取", () => {
    const orchestrator = new AgentOrchestrator();
    const state = orchestrator.transitionContent(createdEvent());

    expect(state.status).toBe("draft");
    expect(orchestrator.getContentState("content-1")?.version).toBe(1);
    expect(orchestrator.getContentHistory("content-1")).toHaveLength(1);
    expect(orchestrator.rebuildContentState("content-1")).toEqual(state);
  });

  it("非法跃迁经编排器直接拒绝", () => {
    const orchestrator = new AgentOrchestrator();
    orchestrator.transitionContent(createdEvent());
    expect(() =>
      orchestrator.transitionContent(
        makeEvent("compliance_passed", "draft", "approved"),
      ),
    ).toThrow(IllegalTransitionError);
  });
});

describe("PostgresContentStateStore", () => {
  it("创建 → 跃迁 → 读取快照", async () => {
    const store = new PostgresContentStateStore(new FakeSql());

    const created = await store.append(createdEvent());
    expect(created.status).toBe("draft");
    expect(created.version).toBe(1);

    const advanced = await store.append(
      makeEvent("draft_completed", "draft", "self_checked"),
    );
    expect(advanced.status).toBe("self_checked");
    expect(advanced.version).toBe(2);

    const fetched = await store.get("content-1");
    expect(fetched).toEqual(advanced);
    expect((await store.history("content-1")).length).toBe(2);
  });

  it("重复事件幂等", async () => {
    const store = new PostgresContentStateStore(new FakeSql());
    const event = createdEvent();
    await store.append(event);
    const duplicated = await store.append(event);
    expect(duplicated.version).toBe(1);
    expect((await store.history("content-1")).length).toBe(1);
  });

  it("版本冲突抛 IllegalTransitionError", async () => {
    const sql = new FakeSql();
    const store = new PostgresContentStateStore(sql);
    await store.append(createdEvent());
    sql.conflictNextStateWrite = true;

    await expect(
      store.append(makeEvent("draft_completed", "draft", "self_checked")),
    ).rejects.toBeInstanceOf(IllegalTransitionError);
  });

  it("由事件重建快照", async () => {
    const store = new PostgresContentStateStore(new FakeSql());
    const created = await store.append(createdEvent());
    const advanced = await store.append(
      makeEvent("draft_completed", "draft", "self_checked"),
    );
    const rebuilt = await store.rebuild("content-1");
    expect(rebuilt).toEqual(advanced);
    expect(rebuilt).not.toEqual(created);
  });
});

describe("A2A 信封与协议闸门", () => {
  const input = {
    taskId: "task-1",
    traceId: "trace-a2a-1",
    fromAgent: "meta-oracle",
    toAgent: "creative",
    intent: "compose_draft",
  };

  it("V1 下构建 A2A 信封被闸门拒绝", () => {
    expect(() => buildA2AEnvelope(input, V1_PROTOCOL_POLICY)).toThrow(
      ProtocolPolicyError,
    );
  });

  it("V2 下返回带超时与重试语义的信封", () => {
    const envelope = buildA2AEnvelope(input, V2_PROTOCOL_POLICY);
    expect(envelope.timeoutMs).toBe(15_000);
    expect(envelope.retry).toEqual({ maxAttempts: 2, backoffMs: 500 });
    expect(envelope.traceId).toBe("trace-a2a-1");
  });

  it("缺少 trace_id 时拒绝", () => {
    expect(() =>
      buildA2AEnvelope({ ...input, traceId: "" }, V2_PROTOCOL_POLICY),
    ).toThrow(A2AEnvelopeError);
  });
});
