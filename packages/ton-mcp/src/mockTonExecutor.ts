import type { ParsedIntent } from "../../shared/src/index.js";
import type { TonExecutionService } from "./types.js";

export class MockTonExecutor implements TonExecutionService {
  async execute(intent: ParsedIntent): Promise<unknown> {
    return {
      provider: "mock-ton",
      executed: true,
      intent,
      note: "Mock execution path used because TON_MCP_ENABLED=false."
    };
  }
}
