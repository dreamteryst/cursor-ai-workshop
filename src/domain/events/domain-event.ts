export interface DomainEvent {
  readonly eventType: string;
  readonly occurredAt: Date;
  readonly payload: Record<string, unknown>;
}

export class FundsDepositedEvent implements DomainEvent {
  readonly eventType = "FUNDS_DEPOSITED";
  readonly occurredAt = new Date();

  constructor(readonly payload: { walletId: string; amountInCents: number; currency: string }) {}
}

export class FundsWithdrawnEvent implements DomainEvent {
  readonly eventType = "FUNDS_WITHDRAWN";
  readonly occurredAt = new Date();

  constructor(readonly payload: { walletId: string; amountInCents: number; currency: string }) {}
}

export class TransferCompletedEvent implements DomainEvent {
  readonly eventType = "TRANSFER_COMPLETED";
  readonly occurredAt = new Date();

  constructor(
    readonly payload: {
      transactionId: string;
      fromWalletId: string;
      toWalletId: string;
      amountInCents: number;
      currency: string;
    }
  ) {}
}
