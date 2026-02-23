import type { Context, Next } from "hono";
import { DomainError } from "../../domain/errors/domain-error";

export async function errorHandler(c: Context, next: Next): Promise<Response | void> {
  try {
    await next();
  } catch (error) {
    console.error("[Error]", error);

    if (error instanceof DomainError) {
      return c.json({ error: error.message, code: error.code }, 400);
    }

    return c.json({ error: "Internal Server Error" }, 500);
  }
}
