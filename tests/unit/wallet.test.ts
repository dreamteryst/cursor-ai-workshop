import { describe, test, expect } from "bun:test";
import { Wallet } from "../../src/domain/aggregates/wallet";
import { Money } from "../../src/domain/value-objects/money";

describe("Wallet Aggregate", () => {
  test("should create wallet with zero balance", () => {
    const wallet = Wallet.create("Somchai", "THB");
    expect(wallet.balance.amountInCents).toBe(0);
    expect(wallet.ownerName).toBe("Somchai");
  });

  test("should deposit funds", () => {
    const wallet = Wallet.create("Somchai", "THB");
    const money = Money.create(50000, "THB");
    if (!money.ok) throw new Error("Setup failed");

    const result = wallet.deposit(money.value);
    expect(result.ok).toBe(true);
    expect(wallet.balance.amountInCents).toBe(50000);
  });

  test("should withdraw funds when sufficient balance", () => {
    const wallet = Wallet.create("Somchai", "THB");
    const deposit = Money.create(100000, "THB");
    const withdraw = Money.create(30000, "THB");
    if (!deposit.ok || !withdraw.ok) throw new Error("Setup failed");

    wallet.deposit(deposit.value);
    const result = wallet.withdraw(withdraw.value);

    expect(result.ok).toBe(true);
    expect(wallet.balance.amountInCents).toBe(70000);
  });

  test("should reject withdrawal when insufficient funds", () => {
    const wallet = Wallet.create("Somchai", "THB");
    const withdraw = Money.create(10000, "THB");
    if (!withdraw.ok) throw new Error("Setup failed");

    const result = wallet.withdraw(withdraw.value);
    expect(result.ok).toBe(false);
  });

  test("should emit domain events on deposit", () => {
    const wallet = Wallet.create("Somchai", "THB");
    const money = Money.create(25000, "THB");
    if (!money.ok) throw new Error("Setup failed");

    wallet.deposit(money.value);
    expect(wallet.domainEvents).toHaveLength(1);
    expect(wallet.domainEvents[0].eventType).toBe("FUNDS_DEPOSITED");
  });

  // TODO: Workshop exercise — add tests for transfer between wallets
});
