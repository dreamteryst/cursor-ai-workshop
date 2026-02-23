import { InvalidTransactionStateError } from "../errors/domain-error";
import { Money, type Result } from "../value-objects/money";
import { TransactionId } from "../value-objects/transaction-id";
import { WalletId } from "../value-objects/wallet-id";

export enum TransactionStatus {
  Pending = "PENDING",
  Completed = "COMPLETED",
  Failed = "FAILED",
  Reversed = "REVERSED",
}

export enum TransactionType {
  Deposit = "DEPOSIT",
  Withdrawal = "WITHDRAWAL",
  Transfer = "TRANSFER",
}

const VALID_TRANSITIONS: Record<TransactionStatus, TransactionStatus[]> = {
  [TransactionStatus.Pending]: [TransactionStatus.Completed, TransactionStatus.Failed],
  [TransactionStatus.Completed]: [TransactionStatus.Reversed],
  [TransactionStatus.Failed]: [],
  [TransactionStatus.Reversed]: [],
};

export class Transaction {
  private constructor(
    readonly id: TransactionId,
    readonly type: TransactionType,
    readonly amount: Money,
    readonly fromWalletId: WalletId | null,
    readonly toWalletId: WalletId | null,
    private _status: TransactionStatus,
    readonly createdAt: Date
  ) {}

  get status(): TransactionStatus {
    return this._status;
  }

  static createDeposit(toWalletId: WalletId, amount: Money): Transaction {
    return new Transaction(
      TransactionId.create(),
      TransactionType.Deposit,
      amount,
      null,
      toWalletId,
      TransactionStatus.Pending,
      new Date()
    );
  }

  static createWithdrawal(fromWalletId: WalletId, amount: Money): Transaction {
    return new Transaction(
      TransactionId.create(),
      TransactionType.Withdrawal,
      amount,
      fromWalletId,
      null,
      TransactionStatus.Pending,
      new Date()
    );
  }

  static createTransfer(fromWalletId: WalletId, toWalletId: WalletId, amount: Money): Transaction {
    return new Transaction(
      TransactionId.create(),
      TransactionType.Transfer,
      amount,
      fromWalletId,
      toWalletId,
      TransactionStatus.Pending,
      new Date()
    );
  }

  complete(): Result<void, InvalidTransactionStateError> {
    return this.transitionTo(TransactionStatus.Completed);
  }

  fail(): Result<void, InvalidTransactionStateError> {
    return this.transitionTo(TransactionStatus.Failed);
  }

  reverse(): Result<void, InvalidTransactionStateError> {
    return this.transitionTo(TransactionStatus.Reversed);
  }

  private transitionTo(newStatus: TransactionStatus): Result<void, InvalidTransactionStateError> {
    const allowed = VALID_TRANSITIONS[this._status];
    if (!allowed.includes(newStatus)) {
      return {
        ok: false,
        error: new InvalidTransactionStateError(this._status, newStatus),
      };
    }
    this._status = newStatus;
    return { ok: true, value: undefined };
  }
}
