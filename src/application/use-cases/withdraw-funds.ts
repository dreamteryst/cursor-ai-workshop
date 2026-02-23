import { Transaction } from "../../domain/entities/transaction";
import { WalletNotFoundError } from "../../domain/errors/domain-error";
import { Money } from "../../domain/value-objects/money";
import { WalletId } from "../../domain/value-objects/wallet-id";
import type { WithdrawDto, WalletResponseDto } from "../dtos/wallet-dto";
import type { TransactionRepository } from "../ports/transaction-repository";
import type { WalletRepository } from "../ports/wallet-repository";

export class WithdrawFundsUseCase {
  constructor(
    private readonly walletRepo: WalletRepository,
    private readonly txRepo: TransactionRepository
  ) {}

  async execute(dto: WithdrawDto): Promise<WalletResponseDto> {
    const walletId = WalletId.create(dto.walletId);
    const wallet = await this.walletRepo.findById(walletId);

    if (!wallet) {
      throw new WalletNotFoundError(dto.walletId);
    }

    const moneyResult = Money.create(dto.amountInCents, dto.currency);
    if (!moneyResult.ok) throw moneyResult.error;

    const withdrawResult = wallet.withdraw(moneyResult.value);
    if (!withdrawResult.ok) throw withdrawResult.error;

    const transaction = Transaction.createWithdrawal(walletId, moneyResult.value);
    const completeResult = transaction.complete();
    if (!completeResult.ok) throw completeResult.error;

    await this.walletRepo.save(wallet);
    await this.txRepo.save(transaction);

    return {
      id: wallet.id.value,
      ownerName: wallet.ownerName,
      balanceInCents: wallet.balance.amountInCents,
      currency: wallet.balance.currency,
      balanceFormatted: wallet.balance.format(),
      createdAt: wallet.createdAt.toISOString(),
    };
  }
}
