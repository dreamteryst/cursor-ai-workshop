export class TransactionId {
  private constructor(readonly value: string) {}

  static create(value?: string): TransactionId {
    return new TransactionId(value ?? crypto.randomUUID());
  }

  equals(other: TransactionId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
