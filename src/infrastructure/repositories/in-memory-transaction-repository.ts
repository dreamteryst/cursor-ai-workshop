import type { Transaction } from "../../domain/entities/transaction";
import type { WalletId } from "../../domain/value-objects/wallet-id";
import type { TransactionRepository } from "../../application/ports/transaction-repository";

export class InMemoryTransactionRepository implements TransactionRepository {
  private transactions: Transaction[] = [];

  async save(transaction: Transaction): Promise<void> {
    this.transactions.push(transaction);
  }

  async findByWalletId(walletId: WalletId): Promise<Transaction[]> {
    return this.transactions.filter(
      (tx) =>
        tx.fromWalletId?.value === walletId.value ||
        tx.toWalletId?.value === walletId.value
    );
  }
}
