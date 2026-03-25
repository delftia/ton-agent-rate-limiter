export type AgentAction = "transfer" | "unknown";

export interface ParsedIntent {
  action: AgentAction;
  amount: number | null;
  to: string | null;
  rawText: string;
}

export interface ShieldStatus {
  agentId: string;
  breaches: number;
  cooldownUntil: number | null;
  blocked: boolean;
  callsInCurrentWindow: number;
  maxCallsPerMinute: number;
}

export interface ExecutionResult {
  ok: true;
  intent: ParsedIntent;
  execution: unknown;
}
