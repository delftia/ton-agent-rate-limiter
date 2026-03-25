import { Bot } from "grammy";
import type { ExecuteUserTextUseCase } from "../../../../packages/core/src/index.js";

export function createTelegramBot(token: string, useCase: ExecuteUserTextUseCase) {
  const bot = new Bot(token);

  bot.command("start", async (ctx) => {
    await ctx.reply(
      "TON Agent Shield\n\n" +
      "Try a message like:\n" +
      "send 1 TON to EQC...\n\n" +
      "Use /status to inspect the current shield state."
    );
  });

  bot.command("status", async (ctx) => {
    const status = useCase.getShieldStatus();

    await ctx.reply(
      [
        `Agent: ${status.agentId}`,
        `Blocked: ${status.blocked}`,
        `Breaches: ${status.breaches}`,
        `Calls: ${status.callsInCurrentWindow}/${status.maxCallsPerMinute}`,
        `Cooldown: ${status.cooldownUntil ?? "inactive"}`
      ].join("\n")
    );
  });

  bot.on("message:text", async (ctx) => {
    const text = ctx.message.text;
    if (text.startsWith("/")) return;

    try {
      const result = await useCase.execute(text);
      await ctx.reply(
        [
          "Intent:",
          JSON.stringify(result.intent, null, 2),
          "",
          "Execution:",
          JSON.stringify(result.execution, null, 2)
        ].join("\n")
      );
    } catch (error: unknown) {
      await ctx.reply(
        error instanceof Error ? `Blocked: ${error.message}` : "Blocked: unknown error"
      );
    }
  });

  return bot;
}
