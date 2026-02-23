---
description: General project rules applied to all files
globs: ["**/*"]
---

# General Project Rules — Cursor AI Workshop

## Project Context

This is a **FinTech workshop starter template** built with:
- **Runtime**: Bun
- **Language**: TypeScript (strict mode)
- **Architecture**: Domain-Driven Design (Hexagonal)
- **Web Framework**: Hono
- **Testing**: Bun test (unit) + Playwright (E2E)
- **Deployment**: Railway

## Code Quality

- Always use TypeScript strict mode — no `any` types unless absolutely necessary (and add a comment explaining why).
- Prefer `const` over `let`. Never use `var`.
- Use explicit return types on public functions and methods.
- Handle errors explicitly — no silent catches.
- Keep functions small and focused (< 30 lines as a guideline).

## File Organization

```
src/
├── domain/           # Pure business logic (no external deps)
│   ├── entities/
│   ├── value-objects/
│   ├── aggregates/
│   ├── events/
│   └── errors/
├── application/      # Use cases & orchestration
│   ├── use-cases/
│   ├── ports/        # Interfaces for infrastructure
│   └── dtos/
├── infrastructure/   # External world implementations
│   ├── repositories/
│   ├── external-services/
│   └── database/
└── presentation/     # HTTP layer
    ├── routes/
    ├── middlewares/
    └── views/
```

## Commit Messages

Use conventional commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.

## Security Reminders

- Never log sensitive data (passwords, tokens, PII).
- Validate all external input at the Presentation layer boundary.
- Use environment variables for secrets — never hardcode.
