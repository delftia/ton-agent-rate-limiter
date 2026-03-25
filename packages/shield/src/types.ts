export interface ShieldConfig {
  agentId: string;
  maxCallsPerMinute: number;
  maxBreachesBeforeCooldown: number;
  cooldownMs: number;
}
