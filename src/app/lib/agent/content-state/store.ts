/**
 * @file: store.ts
 * @description: content_events append-only 存储与 content_state 快照投影
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state],[store]
 *
 * @brief: 内存实现为基线；生产实现按同一接口落 PostgreSQL
 */

import { applyEvent, IllegalTransitionError } from "./transitions";
import type { ContentEvent, ContentState } from "./types";

/** 状态存储接口（同步内存实现） */
export interface ContentStateStore {
  get(contentId: string): ContentState | undefined;
  /** 追加事件并返回最新快照；eventId 幂等 */
  append(event: ContentEvent): ContentState;
  /** 读取事件时间线（副本） */
  history(contentId: string): ContentEvent[];
  /** 按事件重建快照 */
  rebuild(contentId: string): ContentState | undefined;
}

/** 异步状态存储接口（PostgreSQL 等持久化实现） */
export interface AsyncContentStateStore {
  get(contentId: string): Promise<ContentState | undefined>;
  append(event: ContentEvent): Promise<ContentState>;
  history(contentId: string): Promise<ContentEvent[]>;
  rebuild(contentId: string): Promise<ContentState | undefined>;
}

function expectedVersionOf(event: ContentEvent): number | undefined {
  const value = event.payload.expectedVersion;
  return typeof value === "number" && Number.isInteger(value) ? value : undefined;
}

/**
 * 内存实现：用于本地开发、单元测试与契约验证。
 * 语义与 PostgreSQL 实现保持一致：事件先校验后追加，快照可重建。
 */
export class InMemoryContentStateStore implements ContentStateStore {
  private readonly states = new Map<string, ContentState>();
  private readonly eventLog = new Map<string, ContentEvent[]>();
  private readonly seenEventIds = new Set<string>();

  get(contentId: string): ContentState | undefined {
    return this.states.get(contentId);
  }

  history(contentId: string): ContentEvent[] {
    return [...(this.eventLog.get(contentId) ?? [])];
  }

  append(event: ContentEvent): ContentState {
    const current = this.states.get(event.contentId);

    // 幂等：重复投递只生效一次
    if (this.seenEventIds.has(event.eventId)) {
      if (!current) {
        throw new IllegalTransitionError(
          event.contentId,
          event.eventType,
          "missing",
          event.toStatus,
          `事件 ${event.eventId} 已投递但内容快照缺失`,
        );
      }
      return current;
    }

    // 乐观锁：调用方可携带 expectedVersion
    const expectedVersion = expectedVersionOf(event);
    if (current && expectedVersion !== undefined && current.version !== expectedVersion) {
      throw new IllegalTransitionError(
        event.contentId,
        event.eventType,
        current.status,
        event.toStatus,
        `版本冲突（expected=${expectedVersion}, actual=${current.version}）`,
      );
    }

    const next = applyEvent(current, event);

    this.seenEventIds.add(event.eventId);
    const log = this.eventLog.get(event.contentId) ?? [];
    log.push(event);
    this.eventLog.set(event.contentId, log);
    this.states.set(event.contentId, next);

    return next;
  }

  rebuild(contentId: string): ContentState | undefined {
    const events = this.eventLog.get(contentId) ?? [];
    const seen = new Set<string>();
    let state: ContentState | undefined;

    for (const event of events) {
      if (seen.has(event.eventId)) continue;
      seen.add(event.eventId);
      state = applyEvent(state, event);
    }

    if (state) {
      this.states.set(contentId, state);
    }
    return state;
  }
}
