/**
 * @file: types.ts
 * @description: 内容营销域 content_state / content_events 类型定义
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state],[types]
 *
 * @brief: 内容生命周期状态机与事件信封的唯一类型源
 */

/** 内容生命周期状态（12 态） */
export const CONTENT_STATUSES = [
  "draft",
  "self_checked",
  "quality_review",
  "compliance_review",
  "approved",
  "scheduled",
  "published",
  "measured",
  "archived",
  "rejected",
  "withdrawn",
  "failed",
] as const;

export type ContentStatus = (typeof CONTENT_STATUSES)[number];

/** 内容风险等级 */
export type ContentRiskLevel = "low" | "medium" | "high";

/** 参与内容生命周期的角色（含系统与人工接管） */
export type ContentActorRole =
  | "meta-oracle"
  | "sentinel"
  | "prophet"
  | "thinker"
  | "master"
  | "bolero"
  | "navigator"
  | "creative"
  | "system"
  | "human";

/** content_state 快照（仅保留下一步决策所需字段） */
export interface ContentState {
  contentId: string;
  campaignId: string;
  tenantId: string;
  status: ContentStatus;
  /** 只增不改的内容版本号 */
  version: number;
  channelSet: string[];
  /** 审核凭证 ID，approved 后必填 */
  reviewCertId?: string;
  /** 内容指纹，与审核凭证绑定 */
  contentFingerprint: string;
  riskLevel: ContentRiskLevel;
  blockedReason?: string;
  nextAction: string;
  updatedAt: string;
  traceId: string;
}

/** 内容事件类型 */
export const CONTENT_EVENT_TYPES = [
  "content_created",
  "draft_completed",
  "self_check_passed",
  "self_check_failed",
  "quality_passed",
  "quality_rejected",
  "compliance_passed",
  "compliance_rejected",
  "cert_issued",
  "scheduled",
  "published",
  "publish_failed",
  "metrics_collected",
  "archived",
  "withdrawn",
  "rework_started",
  "manual_recovered",
  "circuit_opened",
] as const;

export type ContentEventType = (typeof CONTENT_EVENT_TYPES)[number];

/** 事件信封（append-only 事实源） */
export interface ContentEvent {
  /** 全局唯一，幂等键 */
  eventId: string;
  contentId: string;
  campaignId: string;
  eventType: ContentEventType;
  fromStatus: ContentStatus;
  toStatus: ContentStatus;
  actorRole: ContentActorRole;
  traceId: string;
  payload: Record<string, unknown>;
  occurredAt: string;
  schemaVersion: "1.0";
}

/** 状态到下一步动作的默认映射 */
export const NEXT_ACTION: Record<ContentStatus, string> = {
  draft: "compose",
  self_checked: "quality_review",
  quality_review: "quality_decide",
  compliance_review: "compliance_decide",
  approved: "schedule",
  scheduled: "publish",
  published: "collect_metrics",
  measured: "archive",
  archived: "reuse_or_retire",
  rejected: "rework",
  withdrawn: "incident_review",
  failed: "manual_takeover",
};

/** 可外发状态集合 */
export const PUBLISHED_STATUSES: ReadonlySet<ContentStatus> = new Set<ContentStatus>([
  "published",
  "measured",
  "archived",
]);
