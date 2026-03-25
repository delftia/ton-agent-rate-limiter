# Architecture

## Goal

Protect TON-facing AI agents from unsafe loops and transaction spam.

## Request flow

1. A user sends text through HTTP or Telegram
2. The AI parser extracts a structured intent
3. The shield checks limits and cooldown state
4. If allowed, execution goes to TON MCP or the local mock executor

## Hackathon fit

- AI is part of the execution path
- TON MCP is part of the execution path
- The product is infrastructure, not just a chatbot
- The safety layer is the core value
