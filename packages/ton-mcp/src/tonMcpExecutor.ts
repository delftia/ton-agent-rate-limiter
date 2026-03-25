import { MCP_PROTOCOL_VERSION } from "../../shared/src/index.js";
import type { ParsedIntent } from "../../shared/src/index.js";
import { postJson } from "./httpClient.js";
import type { TonExecutionService } from "./types.js";

export class TonMcpExecutor implements TonExecutionService {
  constructor(
    private readonly url: string,
    private readonly toolName: string
  ) {}

  async execute(intent: ParsedIntent): Promise<unknown> {
    const init = await postJson(this.url, {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: {
          name: "ton-agent-shield-single-package",
          version: "1.1.0"
        }
      }
    });

    const sessionId =
      init.headers.get("mcp-session-id") ??
      init.headers.get("x-mcp-session-id") ??
      "";

    const call = await postJson(
      this.url,
      {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: {
          name: this.toolName,
          arguments: {
            amount: intent.amount,
            to: intent.to,
            rawText: intent.rawText
          }
        }
      },
      sessionId ? { "mcp-session-id": sessionId } : {}
    );

    return {
      provider: "ton-mcp",
      initialize: init.data,
      toolCall: call.data
    };
  }
}
