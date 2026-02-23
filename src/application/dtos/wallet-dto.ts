export interface CreateWalletDto {
  ownerName: string;
  currency: string;
}

export interface DepositDto {
  walletId: string;
  amountInCents: number;
  currency: string;
}

export interface WithdrawDto {
  walletId: string;
  amountInCents: number;
  currency: string;
}

export interface TransferDto {
  fromWalletId: string;
  toWalletId: string;
  amountInCents: number;
  currency: string;
}

export interface WalletResponseDto {
  id: string;
  ownerName: string;
  balanceInCents: number;
  currency: string;
  balanceFormatted: string;
  createdAt: string;
}

export interface TransactionResponseDto {
  id: string;
  type: string;
  amountInCents: number;
  currency: string;
  amountFormatted: string;
  status: string;
  fromWalletId: string | null;
  toWalletId: string | null;
  createdAt: string;
}
