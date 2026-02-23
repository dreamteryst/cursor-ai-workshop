import { InvalidAmountError, InvalidCurrencyError } from "../errors/domain-error";

const SUPPORTED_CURRENCIES = ["THB", "USD", "EUR", "JPY"] as const;
export type Currency = (typeof SUPPORTED_CURRENCIES)[number];

export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

/**
 * Money Value Object — uses integer arithmetic (cents/satang) to avoid
 * floating-point precision issues critical in FinTech.
 */
export class Money {
  private constructor(
    readonly amountInCents: number,
    readonly currency: Currency
  ) {}

  static create(amountInCents: number, currency: string): Result<Money, InvalidAmountError | InvalidCurrencyError> {
    if (!Number.isInteger(amountInCents) || amountInCents < 0) {
      return { ok: false, error: new InvalidAmountError(amountInCents) };
    }

    if (!SUPPORTED_CURRENCIES.includes(currency as Currency)) {
      return { ok: false, error: new InvalidCurrencyError(currency) };
    }

    return { ok: true, value: new Money(amountInCents, currency as Currency) };
  }

  static zero(currency: Currency): Money {
    return new Money(0, currency);
  }

  add(other: Money): Result<Money, InvalidCurrencyError> {
    if (this.currency !== other.currency) {
      return { ok: false, error: new InvalidCurrencyError(`Cannot add ${this.currency} and ${other.currency}`) };
    }
    return { ok: true, value: new Money(this.amountInCents + other.amountInCents, this.currency) };
  }

  subtract(other: Money): Result<Money, InvalidCurrencyError | InvalidAmountError> {
    if (this.currency !== other.currency) {
      return { ok: false, error: new InvalidCurrencyError(`Cannot subtract ${this.currency} and ${other.currency}`) };
    }
    const result = this.amountInCents - other.amountInCents;
    if (result < 0) {
      return { ok: false, error: new InvalidAmountError(result) };
    }
    return { ok: true, value: new Money(result, this.currency) };
  }

  isGreaterThanOrEqual(other: Money): boolean {
    return this.currency === other.currency && this.amountInCents >= other.amountInCents;
  }

  equals(other: Money): boolean {
    return this.amountInCents === other.amountInCents && this.currency === other.currency;
  }

  format(): string {
    const major = Math.floor(this.amountInCents / 100);
    const minor = this.amountInCents % 100;
    const formatted = `${major.toLocaleString()}.${minor.toString().padStart(2, "0")}`;
    return `${formatted} ${this.currency}`;
  }
}
