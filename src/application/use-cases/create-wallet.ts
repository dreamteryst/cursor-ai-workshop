import { Wallet } from "../../domain/aggregates/wallet";
import type { Currency } from "../../domain/value-objects/money";
import type { CreateWalletDto, WalletResponseDto } from "../dtos/wallet-dto";
import type { WalletRepository } from "../ports/wallet-repository";

export class CreateWalletUseCase {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(dto: CreateWalletDto): Promise<WalletResponseDto> {
    const wallet = Wallet.create(dto.ownerName, dto.currency as Currency);
    await this.walletRepo.save(wallet);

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
