# TON Agent Shield

A structured TypeScript project for the TON AI Agent Hackathon.

## Core flow

User / Telegram -> AI intent parser -> Shield -> TON MCP

## Why this version is reliable

This repository keeps a large, presentation-friendly structure, but it is implemented as a **single TypeScript package**.  
That avoids workspace linking issues, npm registry issues, and package-resolution problems on local Windows setups.

## Project structure

- `apps/api` — HTTP API, Telegram bot bootstrap, demo script
- `packages/shared` — shared types and constants
- `packages/config` — environment config loader
- `packages/ai` — OpenAI-powered intent parser with fallback mode
- `packages/shield` — rate limiting and cooldown logic
- `packages/ton-mcp` — TON MCP HTTP executor and mock executor
- `packages/core` — orchestration use case
- `packages/contracts` — Tact scaffold for a future on-chain policy layer
- `docs` — English documentation and pitch

## Quick start

```bash
npm install
copy .env.example .env
npm run build
npm run start
```

## Telegram bot

Set `TELEGRAM_BOT_TOKEN` in `.env`, then run:

```bash
npm run bot
```

## Demo script

Start the API first, then run:

```bash
npm run demo
```

## TON MCP mode

Start TON MCP separately:

```bash
npx @ton/mcp@alpha --http 3001
```

Then set:

```bash
TON_MCP_ENABLED=true
TON_MCP_URL=http://localhost:3001/mcp
TON_MCP_TOOL_NAME=transfer_ton
```
