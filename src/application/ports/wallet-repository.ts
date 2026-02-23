import type { Wallet } from "../../domain/aggregates/wallet";
import type { WalletId } from "../../domain/value-objects/wallet-id";

export interface WalletRepository {
  findById(id: WalletId): Promise<Wallet | null>;
  findAll(): Promise<Wallet[]>;
  save(wallet: Wallet): Promise<void>;
}
