import OpenAI from "openai";
import type { ParsedIntent } from "../../shared/src/index.js";
import { fallbackIntent } from "./fallbackIntent.js";

export interface IntentParserConfig {
  apiKey: string;
  model: string;
}

export class OpenAiIntentParser {
  constructor(private readonly config: IntentParserConfig) {}

  async parse(text: string): Promise<ParsedIntent> {
    if (!this.config.apiKey) {
      return fallbackIntent(text);
    }

    const client = new OpenAI({ apiKey: this.config.apiKey });

    const response = await client.chat.completions.create({
      model: this.config.model,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Extract a TON wallet action from the user message. " +
            "Return strict JSON with keys action, amount, to, rawText. " +
            "Allowed actions: transfer, unknown."
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    try {
      return JSON.parse(response.choices[0].message.content ?? "{}") as ParsedIntent;
    } catch {
      return fallbackIntent(text);
    }
  }
}
