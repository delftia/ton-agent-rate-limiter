import "dotenv/config";
import { DEFAULT_OPENAI_MODEL, DEFAULT_PORT, toBoolean, toNumber } from "../../shared/src/index.js";
import type { AppConfig } from "./types.js";

export function loadConfig(): AppConfig {
  return {
    port: toNumber(process.env.PORT, DEFAULT_PORT),
    agentId: process.env.AGENT_ID ?? "demo-agent",
    maxCallsPerMinute: toNumber(process.env.MAX_CALLS_PER_MINUTE, 5),
    maxBreachesBeforeCooldown: toNumber(process.env.MAX_BREACHES_BEFORE_COOLDOWN, 3),
    cooldownMs: toNumber(process.env.COOLDOWN_MS, 60000),
    openaiApiKey: process.env.OPENAI_API_KEY ?? "",
    openaiModel: process.env.OPENAI_MODEL ?? DEFAULT_OPENAI_MODEL,
    tonMcpEnabled: toBoolean(process.env.TON_MCP_ENABLED, false),
    tonMcpUrl: process.env.TON_MCP_URL ?? "http://localhost:3001/mcp",
    tonMcpToolName: process.env.TON_MCP_TOOL_NAME ?? "transfer_ton",
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN ?? ""
  };
}

export type { AppConfig } from "./types.js";
