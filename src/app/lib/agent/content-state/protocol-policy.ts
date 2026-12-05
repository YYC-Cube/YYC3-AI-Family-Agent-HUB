/**
 * @file: protocol-policy.ts
 * @description: Agent 协议闸门 — V1 仅启用 MCP，A2A 与多框架并存延后至 V2
 * @author: YanYuCloudCube Team
 * @version: v1.0.0
 * @created: 2026-11-26
 * @updated: 2026-11-26
 * @status: active
 * @tags: [lib],[agent],[protocol],[policy]
 *
 * @brief: 将“V1 不引入 A2A”从文档约定升级为可执行闸门
 */

export type AgentPhase = "V1" | "V2" | "V3";

export type ProtocolName = "mcp" | "a2a";

export interface ProtocolPolicy {
  readonly phase: AgentPhase;
  /** MCP 工具与资源接入 */
  readonly mcp: boolean;
  /** A2A Agent 间任务委派 */
  readonly a2a: boolean;
  /** 是否允许多编排框架并存 */
  readonly multiFramework: boolean;
  readonly reason: string;
}

/** V1 基线：只启用 MCP，不启用 A2A 与多框架并存 */
export const V1_PROTOCOL_POLICY: Readonly<ProtocolPolicy> = Object.freeze({
  phase: "V1",
  mcp: true,
  a2a: false,
  multiFramework: false,
  reason:
    "V1 以 LangGraph 单运行时 + MCP 工具接入为基线；多Agent并非默认答案，跨域 A2A 与多框架并存延后至 V2，避免协议与治理成本前置。",
});

/** V2 基线：开放 A2A，跨域协作需天枢授权与守护门控 */
export const V2_PROTOCOL_POLICY: Readonly<ProtocolPolicy> = Object.freeze({
  phase: "V2",
  mcp: true,
  a2a: true,
  multiFramework: false,
  reason: "V2 开放 A2A 跨域委派，携带 Agent Card、trace_id、超时与重试语义，须天枢授权与守护门控。",
});

export const A2A_POLICY_VIOLATION = "A2A_POLICY_VIOLATION" as const;

export class ProtocolPolicyError extends Error {
  readonly code = A2A_POLICY_VIOLATION;

  constructor(
    readonly protocol: ProtocolName,
    readonly phase: AgentPhase,
    reason: string,
  ) {
    super(`[${A2A_POLICY_VIOLATION}] ${protocol} 在 ${phase} 阶段不可用：${reason}`);
    this.name = "ProtocolPolicyError";
  }
}

/** 判断协议在当前策略下是否可用 */
export function isProtocolAllowed(
  protocol: ProtocolName,
  policy: Readonly<ProtocolPolicy> = V1_PROTOCOL_POLICY,
): boolean {
  return protocol === "mcp" ? policy.mcp : policy.a2a;
}

/**
 * 协议闸门：不可用时抛出 ProtocolPolicyError。
 * @throws ProtocolPolicyError
 */
export function assertProtocolAllowed(
  protocol: ProtocolName,
  policy: Readonly<ProtocolPolicy> = V1_PROTOCOL_POLICY,
): void {
  if (!isProtocolAllowed(protocol, policy)) {
    throw new ProtocolPolicyError(protocol, policy.phase, policy.reason);
  }
}
