export class WalletId {
  private constructor(readonly value: string) {}

  static create(value?: string): WalletId {
    return new WalletId(value ?? crypto.randomUUID());
  }

  equals(other: WalletId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
