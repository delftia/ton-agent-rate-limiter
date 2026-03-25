import { OpenAiIntentParser } from "../../../../packages/ai/src/index.js";
import { loadConfig } from "../../../../packages/config/src/index.js";
import { ExecuteUserTextUseCase } from "../../../../packages/core/src/index.js";
import { AgentShield } from "../../../../packages/shield/src/index.js";
import { createTonExecutionService } from "../../../../packages/ton-mcp/src/index.js";

export function createApplication() {
  const config = loadConfig();

  const parser = new OpenAiIntentParser({
    apiKey: config.openaiApiKey,
    model: config.openaiModel
  });

  const shield = new AgentShield({
    agentId: config.agentId,
    maxCallsPerMinute: config.maxCallsPerMinute,
    maxBreachesBeforeCooldown: config.maxBreachesBeforeCooldown,
    cooldownMs: config.cooldownMs
  });

  const tonExecutionService = createTonExecutionService({
    enabled: config.tonMcpEnabled,
    url: config.tonMcpUrl,
    toolName: config.tonMcpToolName
  });

  const useCase = new ExecuteUserTextUseCase(parser, shield, tonExecutionService);

  return { config, useCase };
}
