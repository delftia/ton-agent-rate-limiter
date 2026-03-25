import type { ParsedIntent } from "../../shared/src/index.js";

export interface TonMcpConfig {
  enabled: boolean;
  url: string;
  toolName: string;
}

export interface TonExecutionService {
  execute(intent: ParsedIntent): Promise<unknown>;
}
