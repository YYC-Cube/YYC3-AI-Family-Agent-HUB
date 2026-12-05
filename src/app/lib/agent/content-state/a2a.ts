/**
 * @file: a2a.ts
 * @description: A2A 任务信封与 Agent Card — V1 受协议闸门约束，V2 开放
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[content-state],[a2a]
 *
 * @brief: 跨 Agent 委派必须携带 trace_id、超时与重试语义，并经协议闸门校验
 */

import {
  V1_PROTOCOL_POLICY,
  assertProtocolAllowed,
  type ProtocolPolicy,
} from "./protocol-policy";

/** Agent 能力卡（A2A 发现用） */
export interface AgentCard {
  agentId: string;
  name: string;
  capabilities: string[];
  protocols: Array<"mcp" | "a2a">;
  /** 声明式超时上限，实际信封不得超出 */
  maxTimeoutMs: number;
}

/** 重试语义 */
export interface A2ARetryPolicy {
  maxAttempts: number;
  backoffMs: number;
}

/** 跨 Agent 任务信封 */
export interface A2ATaskEnvelope {
  taskId: string;
  traceId: string;
  fromAgent: string;
  toAgent: string;
  intent: string;
  payload: Record<string, unknown>;
  timeoutMs: number;
  retry: A2ARetryPolicy;
  createdAt: string;
}

export interface A2AEnvelopeInput {
  taskId: string;
  traceId: string;
  fromAgent: string;
  toAgent: string;
  intent: string;
  payload?: Record<string, unknown>;
  timeoutMs?: number;
  retry?: Partial<A2ARetryPolicy>;
  createdAt?: string;
}

export const DEFAULT_A2A_TIMEOUT_MS = 15_000;
export const DEFAULT_A2A_RETRY: A2ARetryPolicy = { maxAttempts: 2, backoffMs: 500 };

const A2A_INVALID_ENVELOPE = "A2A_INVALID_ENVELOPE" as const;

export class A2AEnvelopeError extends Error {
  readonly code = A2A_INVALID_ENVELOPE;
  constructor(message: string) {
    super(`[${A2A_INVALID_ENVELOPE}] ${message}`);
    this.name = "A2AEnvelopeError";
  }
}

/**
 * 构建 A2A 任务信封。
 * V1 下会先被协议闸门拒绝；V2 起才可实际使用。
 * @throws ProtocolPolicyError | A2AEnvelopeError
 */
export function buildA2AEnvelope(
  input: A2AEnvelopeInput,
  policy: Readonly<ProtocolPolicy> = V1_PROTOCOL_POLICY,
): A2ATaskEnvelope {
  assertProtocolAllowed("a2a", policy);

  for (const key of ["taskId", "traceId", "fromAgent", "toAgent", "intent"] as const) {
    if (!input[key] || input[key].trim().length === 0) {
      throw new A2AEnvelopeError(`${key} 不得为空`);
    }
  }

  const timeoutMs = input.timeoutMs ?? DEFAULT_A2A_TIMEOUT_MS;
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > 120_000) {
    throw new A2AEnvelopeError(`timeoutMs 必须为 1~120000 的整数（当前 ${timeoutMs}）`);
  }

  const retry: A2ARetryPolicy = {
    maxAttempts: input.retry?.maxAttempts ?? DEFAULT_A2A_RETRY.maxAttempts,
    backoffMs: input.retry?.backoffMs ?? DEFAULT_A2A_RETRY.backoffMs,
  };
  if (!Number.isInteger(retry.maxAttempts) || retry.maxAttempts < 0 || retry.maxAttempts > 5) {
    throw new A2AEnvelopeError("retry.maxAttempts 必须为 0~5 的整数");
  }
  if (!Number.isInteger(retry.backoffMs) || retry.backoffMs < 0) {
    throw new A2AEnvelopeError("retry.backoffMs 必须为非负整数");
  }

  return {
    taskId: input.taskId,
    traceId: input.traceId,
    fromAgent: input.fromAgent,
    toAgent: input.toAgent,
    intent: input.intent,
    payload: input.payload ?? {},
    timeoutMs,
    retry,
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}
