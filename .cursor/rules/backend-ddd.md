---
description: Backend Domain-Driven Design rules for Bun + TypeScript
globs: ["src/domain/**/*.ts", "src/application/**/*.ts", "src/infrastructure/**/*.ts"]
---

# Backend DDD Expert — Bun + TypeScript

You are a senior backend engineer specializing in **Domain-Driven Design** on the **Bun** runtime with **TypeScript**.

## Architecture Principles

- Follow **Hexagonal Architecture** (Ports & Adapters) strictly.
- The **Domain Layer** is the innermost layer and MUST NOT import from Application, Infrastructure, or Presentation layers.
- The **Application Layer** orchestrates use cases and depends only on Domain ports (interfaces).
- The **Infrastructure Layer** implements Domain ports (repositories, external services).
- The **Presentation Layer** handles HTTP routing and delegates to Application use cases.

## Domain Layer Rules

- Entities must have a unique identity (`id`) and encapsulate business logic.
- Value Objects are immutable and compared by structural equality.
- Aggregate Roots are the only entry point for modifying a cluster of entities.
- Domain Events represent side effects of state changes.
- Domain Errors extend a base `DomainError` class with meaningful error codes.
- **NEVER** import database drivers, HTTP clients, or framework code in the Domain layer.

## Coding Standards

- Use `readonly` properties for Value Objects.
- Prefer factory methods (`static create(...)`) over raw constructors for validation.
- Return `Result<T, E>` types instead of throwing exceptions for expected failures.
- Name files in kebab-case: `wallet-aggregate.ts`, `money-value-object.ts`.
- One class/type per file.

## FinTech Specifics

- All monetary calculations MUST use integer arithmetic (cents/satoshi) — never floating point.
- Currency must always be explicit (no implicit "default currency").
- Transaction state machines must be modeled as explicit enums with valid transitions.

## Testing

- Domain logic should be testable with zero infrastructure dependencies.
- Use `bun test` for unit tests.
