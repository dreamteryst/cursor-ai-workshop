import { Hono } from "hono";
import { DomainError } from "../../domain/errors/domain-error";
import type { CreateWalletUseCase } from "../../application/use-cases/create-wallet";
import type { DepositFundsUseCase } from "../../application/use-cases/deposit-funds";
import type { WithdrawFundsUseCase } from "../../application/use-cases/withdraw-funds";
import type { GetWalletUseCase, ListWalletsUseCase } from "../../application/use-cases/get-wallet";

interface WalletRouteDeps {
  createWallet: CreateWalletUseCase;
  depositFunds: DepositFundsUseCase;
  withdrawFunds: WithdrawFundsUseCase;
  getWallet: GetWalletUseCase;
  listWallets: ListWalletsUseCase;
}

export function createWalletRoutes(deps: WalletRouteDeps): Hono {
  const app = new Hono();

  app.get("/", async (c) => {
    const wallets = await deps.listWallets.execute();
    return c.json(wallets);
  });

  app.post("/", async (c) => {
    try {
      const body = await c.req.json();
      const wallet = await deps.createWallet.execute(body);
      return c.json(wallet, 201);
    } catch (error) {
      if (error instanceof DomainError) {
        return c.json({ error: error.message, code: error.code }, 400);
      }
      throw error;
    }
  });

  app.get("/:id", async (c) => {
    try {
      const wallet = await deps.getWallet.execute(c.req.param("id"));
      return c.json(wallet);
    } catch (error) {
      if (error instanceof DomainError) {
        return c.json({ error: error.message, code: error.code }, 404);
      }
      throw error;
    }
  });

  app.post("/:id/deposit", async (c) => {
    try {
      const body = await c.req.json();
      const wallet = await deps.depositFunds.execute({
        walletId: c.req.param("id"),
        ...body,
      });
      return c.json(wallet);
    } catch (error) {
      if (error instanceof DomainError) {
        return c.json({ error: error.message, code: error.code }, 400);
      }
      throw error;
    }
  });

  app.post("/:id/withdraw", async (c) => {
    try {
      const body = await c.req.json();
      const wallet = await deps.withdrawFunds.execute({
        walletId: c.req.param("id"),
        ...body,
      });
      return c.json(wallet);
    } catch (error) {
      if (error instanceof DomainError) {
        return c.json({ error: error.message, code: error.code }, 400);
      }
      throw error;
    }
  });

  return app;
}
