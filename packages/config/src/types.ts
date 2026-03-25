export interface AppConfig {
  port: number;
  agentId: string;
  maxCallsPerMinute: number;
  maxBreachesBeforeCooldown: number;
  cooldownMs: number;
  openaiApiKey: string;
  openaiModel: string;
  tonMcpEnabled: boolean;
  tonMcpUrl: string;
  tonMcpToolName: string;
  telegramBotToken: string;
}
