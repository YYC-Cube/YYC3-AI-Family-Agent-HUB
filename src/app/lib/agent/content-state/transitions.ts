/**
 * @file: transitions.ts
 * @description: 内容状态机合法跃迁、非法跃迁拒绝与快照投影
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state],[transitions]
 *
 * @brief: 状态机唯一实现 — 事件必须先过跃迁校验，再投影为 content_state
 */

import {
  NEXT_ACTION,
  type ContentEvent,
  type ContentEventType,
  type ContentRiskLevel,
  type ContentState,
  type ContentStatus,
} from "./types";

/** 非法跃迁错误码 */
export const ILLEGAL_TRANSITION = "ILLEGAL_TRANSITION" as const;

/** 非法跃迁异常（编排层据此拒绝执行并落 illegal_transition 审计） */
export class IllegalTransitionError extends Error {
  readonly code = ILLEGAL_TRANSITION;

  constructor(
    readonly contentId: string,
    readonly eventType: ContentEventType,
    readonly fromStatus: ContentStatus | "missing",
    readonly toStatus: ContentStatus,
    readonly reason: string,
  ) {
    super(
      `[${ILLEGAL_TRANSITION}] content=${contentId} event=${eventType} ` +
        `${fromStatus} -> ${toStatus}: ${reason}`,
    );
    this.name = "IllegalTransitionError";
  }
}

/** 事件类型 → 允许的状态跃迁对 */
export const EVENT_TRANSITION_PAIRS: Readonly<
  Record<ContentEventType, ReadonlyArray<readonly [ContentStatus, ContentStatus]>>
> = {
  content_created: [["draft", "draft"]],
  draft_completed: [["draft", "self_checked"]],
  self_check_passed: [["self_checked", "quality_review"]],
  self_check_failed: [["self_checked", "draft"]],
  quality_passed: [["quality_review", "compliance_review"]],
  quality_rejected: [["quality_review", "rejected"]],
  compliance_passed: [["compliance_review", "approved"]],
  compliance_rejected: [["compliance_review", "rejected"]],
  cert_issued: [["approved", "approved"]],
  scheduled: [["approved", "scheduled"]],
  published: [["scheduled", "published"]],
  publish_failed: [["scheduled", "failed"]],
  metrics_collected: [["published", "measured"]],
  archived: [["measured", "archived"]],
  withdrawn: [
    ["approved", "withdrawn"],
    ["scheduled", "withdrawn"],
    ["published", "withdrawn"],
  ],
  rework_started: [["rejected", "draft"]],
  manual_recovered: [["failed", "draft"]],
  circuit_opened: [
    ["draft", "failed"],
    ["self_checked", "failed"],
    ["quality_review", "failed"],
    ["compliance_review", "failed"],
    ["approved", "failed"],
    ["scheduled", "failed"],
    ["published", "failed"],
  ],
};

/** 是否需要有效审核凭证的状态 */
const CERT_REQUIRED_STATUS: ContentStatus = "published";

/** 审核态：进入这些状态会清除旧凭证 */
const REVIEW_STATUSES: ReadonlySet<ContentStatus> = new Set<ContentStatus>([
  "draft",
  "self_checked",
  "quality_review",
  "compliance_review",
]);

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function asStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.filter((v): v is string => typeof v === "string");
}

function asRiskLevel(value: unknown): ContentRiskLevel | undefined {
  return value === "low" || value === "medium" || value === "high" ? value : undefined;
}

/**
 * 校验事件是否可在当前快照上执行。
 * @throws IllegalTransitionError
 */
export function assertTransition(current: ContentState | undefined, event: ContentEvent): void {
  const expected = EVENT_TRANSITION_PAIRS[event.eventType];
  if (!expected) {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      current?.status ?? "missing",
      event.toStatus,
      "未知事件类型",
    );
  }

  if (!current) {
    if (event.eventType !== "content_created") {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        "missing",
        event.toStatus,
        "内容不存在，仅 content_created 可创建",
      );
    }
    return;
  }

  const pairs = expected.map(([from, to]) => `${from}->${to}`);
  if (event.eventType === "content_created") {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      current.status,
      event.toStatus,
      "内容已存在，禁止重复创建",
    );
  }
  if (!pairs.includes(`${event.fromStatus}->${event.toStatus}`)) {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      event.fromStatus,
      event.toStatus,
      `事件不允许该跃迁（允许：${pairs.join(", ")}）`,
    );
  }

  if (current.status !== event.fromStatus) {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      current.status,
      event.toStatus,
      `事件起点与当前状态不一致（event.fromStatus=${event.fromStatus}）`,
    );
  }

  if (event.toStatus === CERT_REQUIRED_STATUS) {
    const certId = asString(event.payload.certId);
    const fingerprint = asString(event.payload.contentFingerprint);
    if (!current.reviewCertId) {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        current.status,
        event.toStatus,
        "未审不发：缺少审核凭证",
      );
    }
    if (certId !== current.reviewCertId) {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        current.status,
        event.toStatus,
        "审核凭证不匹配",
      );
    }
    if (!fingerprint || fingerprint !== current.contentFingerprint) {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        current.status,
        event.toStatus,
        "内容指纹不匹配，凭证已失效",
      );
    }
  }

  if (event.eventType === "cert_issued" && !asString(event.payload.certId)) {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      current.status,
      event.toStatus,
      "签发凭证必须携带 certId",
    );
  }
}

/** 由创建事件生成初始快照 */
export function createInitialState(event: ContentEvent): ContentState {
  if (event.eventType !== "content_created") {
    throw new IllegalTransitionError(
      event.contentId,
      event.eventType,
      "missing",
      event.toStatus,
      "内容不存在，仅 content_created 可创建",
    );
  }

  return {
    contentId: event.contentId,
    campaignId: event.campaignId,
    tenantId: asString(event.payload.tenantId) ?? "default",
    status: "draft",
    version: 1,
    channelSet: asStringArray(event.payload.channelSet) ?? [],
    contentFingerprint: asString(event.payload.contentFingerprint) ?? "",
    riskLevel: asRiskLevel(event.payload.riskLevel) ?? "low",
    nextAction: NEXT_ACTION.draft,
    updatedAt: event.occurredAt,
    traceId: event.traceId,
    blockedReason: asString(event.payload.blockedReason),
  };
}

/** 将事件投影到快照（调用前必须已通过 assertTransition） */
export function projectState(current: ContentState, event: ContentEvent): ContentState {
  const reviewCertId =
    event.eventType === "cert_issued"
      ? asString(event.payload.certId)
      : REVIEW_STATUSES.has(event.toStatus)
        ? undefined
        : current.reviewCertId;

  return {
    ...current,
    campaignId: event.campaignId,
    status: event.toStatus,
    version: current.version + 1,
    channelSet: asStringArray(event.payload.channelSet) ?? current.channelSet,
    contentFingerprint: asString(event.payload.contentFingerprint) ?? current.contentFingerprint,
    riskLevel: asRiskLevel(event.payload.riskLevel) ?? current.riskLevel,
    reviewCertId,
    blockedReason: asString(event.payload.blockedReason),
    nextAction: NEXT_ACTION[event.toStatus],
    updatedAt: event.occurredAt,
    traceId: event.traceId,
  };
}

/** 纯函数：对单条事件应用校验与投影 */
export function applyEvent(
  current: ContentState | undefined,
  event: ContentEvent,
): ContentState {
  assertTransition(current, event);
  return current ? projectState(current, event) : createInitialState(event);
}
