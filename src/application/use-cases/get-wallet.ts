import { WalletNotFoundError } from "../../domain/errors/domain-error";
import { WalletId } from "../../domain/value-objects/wallet-id";
import type { WalletResponseDto } from "../dtos/wallet-dto";
import type { WalletRepository } from "../ports/wallet-repository";

export class GetWalletUseCase {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(walletId: string): Promise<WalletResponseDto> {
    const id = WalletId.create(walletId);
    const wallet = await this.walletRepo.findById(id);

    if (!wallet) {
      throw new WalletNotFoundError(walletId);
    }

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

export class ListWalletsUseCase {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(): Promise<WalletResponseDto[]> {
    const wallets = await this.walletRepo.findAll();

    return wallets.map((wallet) => ({
      id: wallet.id.value,
      ownerName: wallet.ownerName,
      balanceInCents: wallet.balance.amountInCents,
      currency: wallet.balance.currency,
      balanceFormatted: wallet.balance.format(),
      createdAt: wallet.createdAt.toISOString(),
    }));
  }
}
