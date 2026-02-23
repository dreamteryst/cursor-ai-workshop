export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InsufficientFundsError extends DomainError {
  readonly code = "INSUFFICIENT_FUNDS";

  constructor(available: number, requested: number) {
    super(
      `Insufficient funds: available ${available} cents, requested ${requested} cents`
    );
  }
}

export class InvalidAmountError extends DomainError {
  readonly code = "INVALID_AMOUNT";

  constructor(amount: number) {
    super(`Invalid amount: ${amount}. Amount must be a positive integer (cents)`);
  }
}

export class InvalidCurrencyError extends DomainError {
  readonly code = "INVALID_CURRENCY";

  constructor(currency: string) {
    super(`Invalid or unsupported currency: ${currency}`);
  }
}

export class WalletNotFoundError extends DomainError {
  readonly code = "WALLET_NOT_FOUND";

  constructor(walletId: string) {
    super(`Wallet not found: ${walletId}`);
  }
}

export class InvalidTransactionStateError extends DomainError {
  readonly code = "INVALID_TRANSACTION_STATE";

  constructor(from: string, to: string) {
    super(`Cannot transition from "${from}" to "${to}"`);
  }
}
