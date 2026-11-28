/**
 * @file: postgres-store.ts
 * @description: PostgreSQL 版 content_events / content_state 存储实现
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state],[postgres]
 *
 * @brief: 通过注入 SqlExecutor 落库，不绑定具体驱动；调用方负责事务边界
 */

import { IllegalTransitionError, applyEvent } from "./transitions";
import { CONTENT_STATUSES, type ContentEvent, type ContentRiskLevel, type ContentState, type ContentStatus } from "./types";
import type { AsyncContentStateStore } from "./store";

/** SQL 执行器（由 pg / postgres.js 等驱动适配） */
export interface SqlExecutor {
  query<T = Record<string, unknown>>(
    text: string,
    params?: readonly unknown[],
  ): Promise<{ rows: T[] }>;
}

export interface ContentStateRow {
  content_id: string;
  campaign_id: string;
  tenant_id: string;
  status: string;
  version: number;
  channel_set: string[];
  review_cert_id: string | null;
  content_fingerprint: string;
  risk_level: string;
  blocked_reason: string | null;
  next_action: string;
  updated_at: string | Date;
  trace_id: string;
  last_event_id: string;
}

export interface ContentEventRow {
  event_id: string;
  content_id: string;
  campaign_id: string;
  event_type: string;
  from_status: string;
  to_status: string;
  actor_role: string;
  trace_id: string;
  payload: Record<string, unknown>;
  occurred_at: string | Date;
  schema_version: string;
}

const STATUS_SET = new Set<string>(CONTENT_STATUSES);
const RISK_SET = new Set<string>(["low", "medium", "high"]);

function toIso(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : value;
}

function asStatus(value: string, field: string): ContentStatus {
  if (!STATUS_SET.has(value)) throw new Error(`非法状态值 ${field}=${value}`);
  return value as ContentStatus;
}

function asRisk(value: string): ContentRiskLevel {
  if (!RISK_SET.has(value)) throw new Error(`非法风险等级 risk_level=${value}`);
  return value as ContentRiskLevel;
}

export function rowToState(row: ContentStateRow): ContentState {
  return {
    contentId: row.content_id,
    campaignId: row.campaign_id,
    tenantId: row.tenant_id,
    status: asStatus(row.status, "status"),
    version: row.version,
    channelSet: row.channel_set ?? [],
    reviewCertId: row.review_cert_id ?? undefined,
    contentFingerprint: row.content_fingerprint,
    riskLevel: asRisk(row.risk_level),
    blockedReason: row.blocked_reason ?? undefined,
    nextAction: row.next_action,
    updatedAt: toIso(row.updated_at),
    traceId: row.trace_id,
  };
}

export function rowToEvent(row: ContentEventRow): ContentEvent {
  return {
    eventId: row.event_id,
    contentId: row.content_id,
    campaignId: row.campaign_id,
    eventType: row.event_type as ContentEvent["eventType"],
    fromStatus: asStatus(row.from_status, "from_status"),
    toStatus: asStatus(row.to_status, "to_status"),
    actorRole: row.actor_role as ContentEvent["actorRole"],
    traceId: row.trace_id,
    payload: row.payload ?? {},
    occurredAt: toIso(row.occurred_at),
    schemaVersion: "1.0",
  };
}

const SQL_INSERT_EVENT = `
INSERT INTO content_events
  (event_id, content_id, campaign_id, event_type, from_status, to_status,
   actor_role, trace_id, payload, occurred_at, schema_version)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10,$11)
ON CONFLICT (event_id) DO NOTHING
RETURNING event_id`;

const SQL_SELECT_STATE = `
SELECT content_id, campaign_id, tenant_id, status, version, channel_set,
       review_cert_id, content_fingerprint, risk_level, blocked_reason,
       next_action, updated_at, trace_id, last_event_id
FROM content_state
WHERE content_id = $1`;

const SQL_UPSERT_STATE = `
INSERT INTO content_state
  (content_id, campaign_id, tenant_id, status, version, channel_set,
   review_cert_id, content_fingerprint, risk_level, blocked_reason,
   next_action, updated_at, trace_id, last_event_id)
VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
ON CONFLICT (content_id) DO UPDATE SET
  campaign_id = EXCLUDED.campaign_id,
  tenant_id = EXCLUDED.tenant_id,
  status = EXCLUDED.status,
  version = EXCLUDED.version,
  channel_set = EXCLUDED.channel_set,
  review_cert_id = EXCLUDED.review_cert_id,
  content_fingerprint = EXCLUDED.content_fingerprint,
  risk_level = EXCLUDED.risk_level,
  blocked_reason = EXCLUDED.blocked_reason,
  next_action = EXCLUDED.next_action,
  updated_at = EXCLUDED.updated_at,
  trace_id = EXCLUDED.trace_id,
  last_event_id = EXCLUDED.last_event_id
WHERE content_state.version = $15
RETURNING version`;

const SQL_HISTORY = `
SELECT event_id, content_id, campaign_id, event_type, from_status, to_status,
       actor_role, trace_id, payload, occurred_at, schema_version
FROM content_events
WHERE content_id = $1
ORDER BY occurred_at ASC, created_at ASC`;

/**
 * PostgreSQL 实现。
 * 注意：append 由“事件插入 + 快照 upsert”两步组成，调用方应置于同一事务；
 * 快照 upsert 以 version 做乐观锁，冲突时抛 IllegalTransitionError。
 */
export class PostgresContentStateStore implements AsyncContentStateStore {
  constructor(private readonly sql: SqlExecutor) {}

  async get(contentId: string): Promise<ContentState | undefined> {
    const { rows } = await this.sql.query<ContentStateRow>(SQL_SELECT_STATE, [contentId]);
    return rows[0] ? rowToState(rows[0]) : undefined;
  }

  async history(contentId: string): Promise<ContentEvent[]> {
    const { rows } = await this.sql.query<ContentEventRow>(SQL_HISTORY, [contentId]);
    return rows.map(rowToEvent);
  }

  async append(event: ContentEvent): Promise<ContentState> {
    const inserted = await this.sql.query<{ event_id: string }>(SQL_INSERT_EVENT, [
      event.eventId,
      event.contentId,
      event.campaignId,
      event.eventType,
      event.fromStatus,
      event.toStatus,
      event.actorRole,
      event.traceId,
      JSON.stringify(event.payload),
      event.occurredAt,
      event.schemaVersion,
    ]);

    // 幂等：事件已存在则直接返回当前快照
    if (inserted.rows.length === 0) {
      const current = await this.get(event.contentId);
      if (!current) {
        throw new IllegalTransitionError(
          event.contentId,
          event.eventType,
          "missing",
          event.toStatus,
          `事件 ${event.eventId} 已存在但快照缺失`,
        );
      }
      return current;
    }

    const current = await this.get(event.contentId);
    const next = applyEvent(current, event);

    const upserted = await this.sql.query<{ version: number }>(SQL_UPSERT_STATE, [
      next.contentId,
      next.campaignId,
      next.tenantId,
      next.status,
      next.version,
      next.channelSet,
      next.reviewCertId ?? null,
      next.contentFingerprint,
      next.riskLevel,
      next.blockedReason ?? null,
      next.nextAction,
      next.updatedAt,
      next.traceId,
      event.eventId,
      current?.version ?? 0,
    ]);

    if (upserted.rows.length === 0) {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        current?.status ?? "missing",
        event.toStatus,
        "版本冲突：快照已被并发修改",
      );
    }

    return next;
  }

  async rebuild(contentId: string): Promise<ContentState | undefined> {
    const events = await this.history(contentId);
    let state: ContentState | undefined;
    for (const event of events) {
      state = applyEvent(state, event);
    }
    return state;
  }
}
