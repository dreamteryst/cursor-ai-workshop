import { Hono } from "hono";
import { cors } from "hono/cors";
import { serveStatic } from "hono/bun";

import { InMemoryWalletRepository } from "../infrastructure/repositories/in-memory-wallet-repository";
import { InMemoryTransactionRepository } from "../infrastructure/repositories/in-memory-transaction-repository";
import { CreateWalletUseCase } from "../application/use-cases/create-wallet";
import { DepositFundsUseCase } from "../application/use-cases/deposit-funds";
import { WithdrawFundsUseCase } from "../application/use-cases/withdraw-funds";
import { GetWalletUseCase, ListWalletsUseCase } from "../application/use-cases/get-wallet";
import { createWalletRoutes } from "./routes/wallet-routes";
import { createHealthRoutes } from "./routes/health-routes";
import { errorHandler } from "./middlewares/error-handler";

const walletRepo = new InMemoryWalletRepository();
const txRepo = new InMemoryTransactionRepository();

const app = new Hono();

app.use("*", cors());
app.use("*", errorHandler);

app.route("/health", createHealthRoutes());

app.route(
  "/api/wallets",
  createWalletRoutes({
    createWallet: new CreateWalletUseCase(walletRepo),
    depositFunds: new DepositFundsUseCase(walletRepo, txRepo),
    withdrawFunds: new WithdrawFundsUseCase(walletRepo, txRepo),
    getWallet: new GetWalletUseCase(walletRepo),
    listWallets: new ListWalletsUseCase(walletRepo),
  })
);

app.use("/*", serveStatic({ root: "./public" }));

app.get("/", (c) => c.redirect("/index.html"));

const port = Number(process.env.PORT) || 3000;

export default {
  port,
  fetch: app.fetch,
};

console.log(`
  ╔══════════════════════════════════════════════════╗
  ║   Cursor AI Workshop — FinTech Wallet Server     ║
  ║                                                  ║
  ║   Local:  http://localhost:${port}                  ║
  ║   Health: http://localhost:${port}/health            ║
  ║   API:    http://localhost:${port}/api/wallets       ║
  ╚══════════════════════════════════════════════════╝
`);
