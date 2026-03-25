import { OpenAiIntentParser } from "../../ai/src/index.js";
import type { ExecutionResult } from "../../shared/src/index.js";
import { AgentShield } from "../../shield/src/index.js";
import type { TonExecutionService } from "../../ton-mcp/src/index.js";

export class ExecuteUserTextUseCase {
  constructor(
    private readonly parser: OpenAiIntentParser,
    private readonly shield: AgentShield,
    private readonly tonExecutionService: TonExecutionService
  ) {}

  async execute(text: string): Promise<ExecutionResult> {
    const intent = await this.parser.parse(text);

    return this.shield.run(async () => ({
      ok: true as const,
      intent,
      execution: await this.tonExecutionService.execute(intent)
    }));
  }

  getShieldStatus() {
    return this.shield.getStatus();
  }

  resetShield() {
    this.shield.reset();
  }
}
