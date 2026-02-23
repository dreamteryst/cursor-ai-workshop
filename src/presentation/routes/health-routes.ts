import { Hono } from "hono";

export function createHealthRoutes(): Hono {
  const app = new Hono();

  app.get("/", (c) => {
    return c.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      runtime: "bun",
      version: process.env.npm_package_version ?? "1.0.0",
    });
  });

  return app;
}
