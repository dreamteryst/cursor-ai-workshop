# Cursor AI Workshop — FinTech Wallet Starter Template

> **Mastering Cursor AI for FinTech Excellence**
> Elevating Engineering Intelligence across Dev, QA, and Design

## Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Install Playwright browsers (for E2E tests)
bunx playwright install chromium

# 3. Start development server (with hot reload)
bun run dev

# 4. Open in browser
open http://localhost:3000
```

## Tech Stack

| Layer          | Technology                  |
| -------------- | --------------------------- |
| Runtime        | Bun                         |
| Language       | TypeScript (strict)         |
| Architecture   | Domain-Driven Design (DDD)  |
| Web Framework  | Hono                        |
| Unit Tests     | bun:test                    |
| E2E Tests      | Playwright + Page Object    |
| Deployment     | Railway + Docker            |

## Project Structure

```
cursor-ai-workshop/
├── .cursor/rules/           # AI Persona rules (Slide 6)
│   ├── general.md           # Global project rules
│   ├── backend-ddd.md       # Backend DDD expert
│   ├── qa-playwright.md     # QA automation expert
│   ├── frontend-ux.md       # UX/UI pro max skill
│   └── railway-deploy.md    # DevOps deployment expert
├── src/
│   ├── domain/              # Pure business logic (no external deps)
│   │   ├── aggregates/      # Wallet aggregate root
│   │   ├── entities/        # Transaction entity
│   │   ├── value-objects/   # Money, WalletId, TransactionId
│   │   ├── events/          # Domain events
│   │   └── errors/          # Domain-specific errors
│   ├── application/         # Use cases & orchestration
│   │   ├── use-cases/       # CreateWallet, Deposit, Withdraw
│   │   ├── ports/           # Repository interfaces
│   │   └── dtos/            # Data transfer objects
│   ├── infrastructure/      # External world implementations
│   │   ├── repositories/    # In-memory repository implementations
│   │   └── database/        # Seed scripts
│   └── presentation/        # HTTP layer
│       ├── routes/          # Hono route handlers
│       ├── middlewares/      # Error handling
│       ├── views/           # (Workshop: add UI components here)
│       └── server.ts        # Application entry point
├── tests/
│   ├── unit/                # Domain logic unit tests
│   ├── e2e/
│   │   ├── pages/           # Page Object Model classes
│   │   └── specs/           # E2E test specifications
│   └── setup.ts             # Test preload
├── public/                  # Static frontend files
│   └── index.html           # Wallet management UI
├── Dockerfile               # Bun-optimized Docker image
├── railway.json             # Railway deployment config
└── playwright.config.ts     # Playwright configuration
```

## Available Commands

```bash
bun run dev          # Start dev server with hot reload
bun run start        # Start production server
bun test             # Run unit tests
bun run test:e2e     # Run Playwright E2E tests
bun run test:e2e:ui  # Run E2E tests with Playwright UI
bun run lint         # TypeScript type check
```

## API Endpoints

| Method | Endpoint                    | Description          |
| ------ | --------------------------- | -------------------- |
| GET    | `/health`                   | Health check         |
| GET    | `/api/wallets`              | List all wallets     |
| POST   | `/api/wallets`              | Create a new wallet  |
| GET    | `/api/wallets/:id`          | Get wallet by ID     |
| POST   | `/api/wallets/:id/deposit`  | Deposit funds        |
| POST   | `/api/wallets/:id/withdraw` | Withdraw funds       |

### Example API Calls

```bash
# Create a wallet
curl -X POST http://localhost:3000/api/wallets \
  -H "Content-Type: application/json" \
  -d '{"ownerName": "Somchai", "currency": "THB"}'

# Deposit 1,000 THB (100,000 satang)
curl -X POST http://localhost:3000/api/wallets/<WALLET_ID>/deposit \
  -H "Content-Type: application/json" \
  -d '{"amountInCents": 100000, "currency": "THB"}'

# Withdraw 500 THB
curl -X POST http://localhost:3000/api/wallets/<WALLET_ID>/withdraw \
  -H "Content-Type: application/json" \
  -d '{"amountInCents": 50000, "currency": "THB"}'
```

## .cursor/rules — AI Personas (Slide 6)

This project uses **modular AI rules** that activate based on the file you're editing:

| File Pattern          | AI Persona Activated     | Rule File            |
| --------------------- | ------------------------ | -------------------- |
| `src/domain/**`       | Backend DDD Expert       | `backend-ddd.md`     |
| `src/application/**`  | Backend DDD Expert       | `backend-ddd.md`     |
| `tests/**/*.spec.ts`  | QA Playwright Expert     | `qa-playwright.md`   |
| `**/*.css`, `**/*.html` | UX/UI Pro Max          | `frontend-ux.md`     |
| `Dockerfile`, `railway.json` | DevOps Expert     | `railway-deploy.md`  |

## Workshop Exercises (Slide 9 — 90 Minutes)

### Step 1: Clone & Setup (10 min)
- Clone this repo
- Run `bun install`
- Start the dev server and explore the UI
- Browse the `.cursor/rules/` folder

### Step 2: PM/Design — Mock UI (20 min)
- Use Cursor Chat to enhance the wallet UI
- Try: *"Add a transaction history section below each wallet card"*
- Try: *"Create a dark/light theme toggle"*
- Try: *"Add a transfer form between two wallets"*

### Step 3: Dev — Domain Logic (30 min)
- Implement the `TransferFundsUseCase` (transfer between wallets)
- Add a new `TransferDto` route in `wallet-routes.ts`
- Try: *"Create a transfer use case that moves money from one wallet to another"*

### Step 4: QA — Write Tests (20 min)
- Complete the TODO tests in `tests/unit/money.test.ts`
- Add E2E tests for deposit/withdrawal with dialog handling
- Try: *"Write a Playwright test that creates a wallet, deposits 1000 THB, and verifies the balance"*

### Step 5: Integrate & Deploy (10 min)
- Run all tests: `bun test && bun run test:e2e`
- Fix any bugs using Cursor AI Terminal
- Push to GitHub and deploy to Railway

## Deployment to Railway (Slide 11)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

Or simply push to GitHub and connect the repo in Railway dashboard for auto-deploy.

## License

Internal training material — not for public distribution.
