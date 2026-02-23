import { test, expect } from "@playwright/test";
import { WalletPage } from "../pages/WalletPage";

test.describe("Wallet Management", () => {
  let walletPage: WalletPage;

  test.beforeEach(async ({ page }) => {
    walletPage = new WalletPage(page);
    await walletPage.goto();
  });

  test("should display the app title", async ({ page }) => {
    await expect(page.locator("header h1")).toHaveText("FinTech Wallet");
  });

  test("should create a new wallet", async () => {
    await walletPage.createWallet("Somchai", "THB");

    await expect(walletPage.walletCards.first()).toBeVisible();
    const count = await walletPage.getWalletCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("should show zero balance for new wallet", async () => {
    await walletPage.createWallet("Somying", "USD");

    const balance = walletPage.getWalletBalance(0);
    await expect(balance).toContainText("0.00");
  });

  // TODO: Workshop exercise — add deposit and withdrawal tests
  // Hint: Use page.on('dialog') to handle the prompt() dialog
});
