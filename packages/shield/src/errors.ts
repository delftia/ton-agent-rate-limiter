export class AgentCooldownActiveError extends Error {
  readonly code = "AGENT_COOLDOWN_ACTIVE";

  constructor(public readonly cooldownUntil: number) {
    super("Agent is currently in cooldown.");
    this.name = "AgentCooldownActiveError";
  }
}

export class RateLimitExceededError extends Error {
  readonly code = "RATE_LIMIT_EXCEEDED";

  constructor() {
    super("Rate limit exceeded.");
    this.name = "RateLimitExceededError";
  }
}
