import type { Locator, Page } from "@playwright/test";

export class WalletPage {
  readonly ownerNameInput: Locator;
  readonly currencySelect: Locator;
  readonly createButton: Locator;
  readonly walletCards: Locator;

  constructor(private readonly page: Page) {
    this.ownerNameInput = page.locator("#ownerName");
    this.currencySelect = page.locator("#currency");
    this.createButton = page.getByRole("button", { name: "Create Wallet" });
    this.walletCards = page.locator('[data-testid="wallet-card"]');
  }

  async goto(): Promise<this> {
    await this.page.goto("/");
    return this;
  }

  async createWallet(ownerName: string, currency: string = "THB"): Promise<this> {
    await this.ownerNameInput.fill(ownerName);
    await this.currencySelect.selectOption(currency);
    await this.createButton.click();
    return this;
  }

  async getWalletCount(): Promise<number> {
    return this.walletCards.count();
  }

  getWalletBalance(index: number): Locator {
    return this.walletCards.nth(index).locator('[data-testid="wallet-balance"]');
  }

  getDepositButton(index: number): Locator {
    return this.walletCards.nth(index).locator('[data-testid="deposit-btn"]');
  }

  getWithdrawButton(index: number): Locator {
    return this.walletCards.nth(index).locator('[data-testid="withdraw-btn"]');
  }
}
