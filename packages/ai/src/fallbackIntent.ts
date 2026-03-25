import type { ParsedIntent } from "../../shared/src/index.js";

export function fallbackIntent(text: string): ParsedIntent {
  const amountMatch = text.match(/(\d+(\.\d+)?)/);
  const addressMatch = text.match(/(EQ[A-Za-z0-9\-_]{10,})/);

  return {
    action: text.toLowerCase().includes("send") ? "transfer" : "unknown",
    amount: amountMatch ? Number(amountMatch[1]) : null,
    to: addressMatch ? addressMatch[1] : null,
    rawText: text
  };
}
