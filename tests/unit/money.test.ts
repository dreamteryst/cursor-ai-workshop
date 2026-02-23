import { describe, test, expect } from "bun:test";
import { Money } from "../../src/domain/value-objects/money";

describe("Money Value Object", () => {
  test("should create money with valid amount and currency", () => {
    const result = Money.create(10000, "THB");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.amountInCents).toBe(10000);
      expect(result.value.currency).toBe("THB");
    }
  });

  test("should reject negative amounts", () => {
    const result = Money.create(-100, "THB");
    expect(result.ok).toBe(false);
  });

  test("should reject unsupported currencies", () => {
    const result = Money.create(100, "BTC");
    expect(result.ok).toBe(false);
  });

  test("should add money of same currency", () => {
    const a = Money.create(5000, "THB");
    const b = Money.create(3000, "THB");
    if (!a.ok || !b.ok) throw new Error("Setup failed");

    const result = a.value.add(b.value);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.amountInCents).toBe(8000);
    }
  });

  test("should not add money of different currencies", () => {
    const thb = Money.create(5000, "THB");
    const usd = Money.create(3000, "USD");
    if (!thb.ok || !usd.ok) throw new Error("Setup failed");

    const result = thb.value.add(usd.value);
    expect(result.ok).toBe(false);
  });

  test("should format money correctly", () => {
    const result = Money.create(150075, "THB");
    if (!result.ok) throw new Error("Setup failed");

    expect(result.value.format()).toBe("1,500.75 THB");
  });

  // TODO: Workshop exercise — add more tests for subtract, equality, zero
});
