import express from "express";
import { AgentCooldownActiveError, RateLimitExceededError } from "../../../../packages/shield/src/index.js";
import { createApplication } from "../bootstrap/createApplication.js";

export function createHttpServer() {
  const { config, useCase } = createApplication();
  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.get("/status", (_req, res) => {
    res.json(useCase.getShieldStatus());
  });

  app.post("/reset", (_req, res) => {
    useCase.resetShield();
    res.json({ ok: true });
  });

  app.post("/execute", async (req, res) => {
    try {
      const result = await useCase.execute(req.body?.text ?? "");
      res.json(result);
    } catch (error: unknown) {
      if (error instanceof AgentCooldownActiveError) {
        res.status(429).json({
          ok: false,
          code: error.code,
          message: error.message,
          cooldownUntil: error.cooldownUntil
        });
        return;
      }

      if (error instanceof RateLimitExceededError) {
        res.status(429).json({
          ok: false,
          code: error.code,
          message: error.message
        });
        return;
      }

      if (error instanceof Error) {
        res.status(500).json({
          ok: false,
          code: "INTERNAL_ERROR",
          message: error.message
        });
        return;
      }

      res.status(500).json({
        ok: false,
        code: "INTERNAL_ERROR",
        message: "Unknown error"
      });
    }
  });

  return {
    app,
    port: config.port
  };
}
