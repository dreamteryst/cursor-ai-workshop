import type { Transaction } from "../../domain/entities/transaction";
import type { WalletId } from "../../domain/value-objects/wallet-id";

export interface TransactionRepository {
  save(transaction: Transaction): Promise<void>;
  findByWalletId(walletId: WalletId): Promise<Transaction[]>;
}
