import type { Wallet } from "../../domain/aggregates/wallet";
import type { WalletId } from "../../domain/value-objects/wallet-id";
import type { WalletRepository } from "../../application/ports/wallet-repository";

export class InMemoryWalletRepository implements WalletRepository {
  private wallets = new Map<string, Wallet>();

  async findById(id: WalletId): Promise<Wallet | null> {
    return this.wallets.get(id.value) ?? null;
  }

  async findAll(): Promise<Wallet[]> {
    return Array.from(this.wallets.values());
  }

  async save(wallet: Wallet): Promise<void> {
    this.wallets.set(wallet.id.value, wallet);
  }
}
