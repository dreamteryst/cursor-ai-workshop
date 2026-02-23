import { InsufficientFundsError } from "../errors/domain-error";
import { type DomainEvent, FundsDepositedEvent, FundsWithdrawnEvent } from "../events/domain-event";
import { Money, type Currency, type Result } from "../value-objects/money";
import { WalletId } from "../value-objects/wallet-id";

export class Wallet {
  private _domainEvents: DomainEvent[] = [];

  private constructor(
    readonly id: WalletId,
    readonly ownerName: string,
    private _balance: Money,
    readonly createdAt: Date
  ) {}

  get balance(): Money {
    return this._balance;
  }

  get domainEvents(): ReadonlyArray<DomainEvent> {
    return this._domainEvents;
  }

  static create(ownerName: string, currency: Currency): Wallet {
    return new Wallet(WalletId.create(), ownerName, Money.zero(currency), new Date());
  }

  static reconstitute(id: string, ownerName: string, balanceInCents: number, currency: Currency, createdAt: Date): Wallet {
    const balance = Money.create(balanceInCents, currency);
    if (!balance.ok) throw new Error("Invalid wallet state in database");
    return new Wallet(WalletId.create(id), ownerName, balance.value, createdAt);
  }

  deposit(amount: Money): Result<void, Error> {
    const newBalance = this._balance.add(amount);
    if (!newBalance.ok) return newBalance;

    this._balance = newBalance.value;
    this._domainEvents.push(
      new FundsDepositedEvent({
        walletId: this.id.value,
        amountInCents: amount.amountInCents,
        currency: amount.currency,
      })
    );
    return { ok: true, value: undefined };
  }

  withdraw(amount: Money): Result<void, InsufficientFundsError | Error> {
    if (!this._balance.isGreaterThanOrEqual(amount)) {
      return {
        ok: false,
        error: new InsufficientFundsError(this._balance.amountInCents, amount.amountInCents),
      };
    }

    const newBalance = this._balance.subtract(amount);
    if (!newBalance.ok) return newBalance;

    this._balance = newBalance.value;
    this._domainEvents.push(
      new FundsWithdrawnEvent({
        walletId: this.id.value,
        amountInCents: amount.amountInCents,
        currency: amount.currency,
      })
    );
    return { ok: true, value: undefined };
  }

  clearEvents(): void {
    this._domainEvents = [];
  }
}
