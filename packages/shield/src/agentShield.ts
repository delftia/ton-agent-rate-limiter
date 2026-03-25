import type { ShieldStatus } from "../../shared/src/index.js";
import { AgentCooldownActiveError, RateLimitExceededError } from "./errors.js";
import type { ShieldConfig } from "./types.js";

interface RuntimeState {
  calls: number[];
  breaches: number;
  cooldownUntil: number;
}

export class AgentShield {
  private readonly states = new Map<string, RuntimeState>();

  constructor(private readonly config: ShieldConfig) {}

  private now(): number {
    return Date.now();
  }

  private getState(): RuntimeState {
    const existing = this.states.get(this.config.agentId);
    if (existing) return existing;

    const created: RuntimeState = {
      calls: [],
      breaches: 0,
      cooldownUntil: 0
    };

    this.states.set(this.config.agentId, created);
    return created;
  }

  getStatus(): ShieldStatus {
    const state = this.getState();
    state.calls = state.calls.filter((t) => this.now() - t < 60_000);

    return {
      agentId: this.config.agentId,
      breaches: state.breaches,
      cooldownUntil: state.cooldownUntil || null,
      blocked: state.cooldownUntil > this.now(),
      callsInCurrentWindow: state.calls.length,
      maxCallsPerMinute: this.config.maxCallsPerMinute
    };
  }

  reset(): void {
    this.states.set(this.config.agentId, {
      calls: [],
      breaches: 0,
      cooldownUntil: 0
    });
  }

  async run<T>(executor: () => Promise<T>): Promise<T> {
    const state = this.getState();

    if (state.cooldownUntil > this.now()) {
      throw new AgentCooldownActiveError(state.cooldownUntil);
    }

    state.calls = state.calls.filter((t) => this.now() - t < 60_000);

    if (state.calls.length >= this.config.maxCallsPerMinute) {
      state.breaches += 1;

      if (state.breaches >= this.config.maxBreachesBeforeCooldown) {
        state.cooldownUntil = this.now() + this.config.cooldownMs;
        throw new AgentCooldownActiveError(state.cooldownUntil);
      }

      throw new RateLimitExceededError();
    }

    state.calls.push(this.now());
    return executor();
  }
}
