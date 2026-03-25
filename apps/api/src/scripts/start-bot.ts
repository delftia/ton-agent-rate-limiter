import { createApplication } from "../bootstrap/createApplication.js";
import { createTelegramBot } from "../bot/createTelegramBot.js";

async function main() {
  const { config, useCase } = createApplication();

  if (!config.telegramBotToken) {
    console.error("TELEGRAM_BOT_TOKEN is empty.");
    process.exit(1);
  }

  const bot = createTelegramBot(config.telegramBotToken, useCase);
  await bot.start();
  console.log("Telegram bot started.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
