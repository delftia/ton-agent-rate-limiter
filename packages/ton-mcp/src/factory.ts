import { MockTonExecutor } from "./mockTonExecutor.js";
import { TonMcpExecutor } from "./tonMcpExecutor.js";
import type { TonExecutionService, TonMcpConfig } from "./types.js";

export function createTonExecutionService(config: TonMcpConfig): TonExecutionService {
  return config.enabled
    ? new TonMcpExecutor(config.url, config.toolName)
    : new MockTonExecutor();
}
