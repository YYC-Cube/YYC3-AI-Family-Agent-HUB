/**
 * @file: index.ts
 * @description: 内容状态承重模块入口
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state]
 */

export {
  CONTENT_STATUSES,
  CONTENT_EVENT_TYPES,
  NEXT_ACTION,
  PUBLISHED_STATUSES,
} from "./types";
export type {
  ContentActorRole,
  ContentEvent,
  ContentEventType,
  ContentRiskLevel,
  ContentState,
  ContentStatus,
} from "./types";

export {
  ILLEGAL_TRANSITION,
  IllegalTransitionError,
  EVENT_TRANSITION_PAIRS,
  applyEvent,
  assertTransition,
  createInitialState,
  projectState,
} from "./transitions";
export { InMemoryContentStateStore } from "./store";
export type { AsyncContentStateStore, ContentStateStore } from "./store";

export { PostgresContentStateStore, rowToEvent, rowToState } from "./postgres-store";
export type { ContentEventRow, ContentStateRow, SqlExecutor } from "./postgres-store";

export {
  A2AEnvelopeError,
  DEFAULT_A2A_RETRY,
  DEFAULT_A2A_TIMEOUT_MS,
  buildA2AEnvelope,
} from "./a2a";
export type {
  A2AEnvelopeInput,
  A2ARetryPolicy,
  A2ATaskEnvelope,
  AgentCard,
} from "./a2a";

export {
  A2A_POLICY_VIOLATION,
  ProtocolPolicyError,
  V1_PROTOCOL_POLICY,
  V2_PROTOCOL_POLICY,
  assertProtocolAllowed,
  isProtocolAllowed,
} from "./protocol-policy";
export type { AgentPhase, ProtocolName, ProtocolPolicy } from "./protocol-policy";
