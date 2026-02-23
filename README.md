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

| Layer          | Technology                                      |
| -------------- | ----------------------------------------------- |
| Runtime        | Bun                                             |
| Language       | TypeScript (strict)                             |
| Architecture   | Domain-Driven Design (DDD)                      |
| Web Framework  | Hono                                            |
| Unit Tests     | bun:test                                        |
| E2E Tests      | Playwright + Page Object Model                  |
| UI/UX Skill    | [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| Deployment     | Railway + Docker                                |

## Project Structure

```
cursor-ai-workshop/
├── .cursor/
│   ├── rules/                       # AI Persona rules (Slide 6)
│   │   ├── general.md               #   Global project rules
│   │   ├── backend-ddd.md           #   Backend DDD expert
│   │   ├── qa-playwright.md         #   QA automation expert
│   │   ├── frontend-ux.md           #   Frontend UX/UI expert
│   │   └── railway-deploy.md        #   DevOps deployment expert
│   └── skills/                      # AI Skills (Slide 7)
│       └── ui-ux-pro-max/           #   Design intelligence engine
│           ├── SKILL.md             #     Skill activation rules
│           ├── scripts/             #     Search & design system generator
│           └── data/                #     67 styles, 96 palettes, 57 fonts,
│                                    #     25 charts, 100 reasoning rules
├── src/
│   ├── domain/                      # Pure business logic (no external deps)
│   │   ├── aggregates/              #   Wallet aggregate root
│   │   ├── entities/                #   Transaction entity
│   │   ├── value-objects/           #   Money, WalletId, TransactionId
│   │   ├── events/                  #   Domain events
│   │   └── errors/                  #   Domain-specific errors
│   ├── application/                 # Use cases & orchestration
│   │   ├── use-cases/               #   CreateWallet, Deposit, Withdraw
│   │   ├── ports/                   #   Repository interfaces
│   │   └── dtos/                    #   Data transfer objects
│   ├── infrastructure/              # External world implementations
│   │   ├── repositories/            #   In-memory repository implementations
│   │   └── database/                #   Seed scripts
│   └── presentation/                # HTTP layer
│       ├── routes/                  #   Hono route handlers
│       ├── middlewares/             #   Error handling
│       ├── views/                   #   (Workshop: add UI components here)
│       └── server.ts               #   Application entry point
├── tests/
│   ├── unit/                        # Domain logic unit tests
│   ├── e2e/
│   │   ├── pages/                   #   Page Object Model classes
│   │   └── specs/                   #   E2E test specifications
│   └── setup.ts                     #   Test preload
├── public/
│   └── index.html                   # Wallet management UI
├── Dockerfile                       # Bun-optimized Docker image
├── railway.json                     # Railway deployment config
└── playwright.config.ts             # Playwright configuration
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

## AI Configuration

### .cursor/rules — Modular AI Personas (Slide 6)

Contextual rules that activate based on the file you're editing:

| File Pattern                         | AI Persona Activated     | Rule File            |
| ------------------------------------ | ------------------------ | -------------------- |
| `src/domain/**`, `src/application/**`| Backend DDD Expert       | `backend-ddd.md`     |
| `src/infrastructure/**`             | Backend DDD Expert       | `backend-ddd.md`     |
| `tests/**/*.spec.ts`                | QA Playwright Expert     | `qa-playwright.md`   |
| `**/*.css`, `**/*.html`, `**/*.tsx`  | Frontend UX/UI Expert    | `frontend-ux.md`     |
| `Dockerfile`, `railway.json`        | DevOps Expert            | `railway-deploy.md`  |
| All files                            | General Standards        | `general.md`         |

### .cursor/skills — UI/UX Pro Max (Slide 7)

Integrated [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) providing:

- **67 UI Styles** — Glassmorphism, Neumorphism, Bento Grid, Dark Mode, AI-Native UI, and more
- **96 Color Palettes** — Industry-specific palettes for FinTech, SaaS, Healthcare, etc.
- **57 Font Pairings** — Curated typography combinations with Google Fonts
- **25 Chart Types** — Recommendations for dashboards (OHLC, Candlestick, Heatmap, etc.)
- **100 Reasoning Rules** — Industry-specific design system generation engine
- **99 UX Guidelines** — Best practices, anti-patterns, and accessibility rules

The skill auto-activates when you request UI/UX work. Example prompts:

```
Build a dashboard for real-time market data with OHLC charts
Design a POS screen that is accessible and easy to use
Create a wallet transfer form with inline validation
```

You can also generate a complete design system via CLI:

```bash
python3 .cursor/skills/ui-ux-pro-max/scripts/search.py "fintech banking" --design-system -p "FinWallet"
```

## Workshop Exercises (Slide 9 — 90 Minutes)

### Step 1: Clone & Setup (10 min)
- Clone this repo
- Run `bun install`
- Start the dev server and explore the UI at http://localhost:3000
- Browse `.cursor/rules/` and `.cursor/skills/` folders

### Step 2: PM/Design — Mock UI (20 min)
- Use Cursor Chat to enhance the wallet UI
- Try: *"Add a transaction history section below each wallet card"*
- Try: *"Create a dark/light theme toggle"*
- Try: *"Add a transfer form between two wallets"*
- Try: *"Generate a design system for our FinTech wallet app"*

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

The included `Dockerfile` is optimized for Bun with multi-stage builds, and `railway.json` configures health checks at `/health` for zero-downtime deployments.

## License

Internal training material — not for public distribution.
