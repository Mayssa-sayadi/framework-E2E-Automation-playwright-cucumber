import { expect, Page } from "@playwright/test";
import BaseAction from "../../utils/basePage";
import { COMPUTER_LOCATORS } from "../../locators/computers/computersLocators";

export class ComputersPage extends BaseAction {
  constructor(page: Page) {
    super(page);
  }
  /*
   ******************************COMPUTERS/DESKTOPS*******************************
   */
  public async navigateToComputers() {
    await this.clickElements(COMPUTER_LOCATORS.computersMenu);
  }

  public async goToDesktops() {
    await this.clickElements(COMPUTER_LOCATORS.desktopsSubmenu);
  }

  public async addFirstProductToCart() {
    await this.clickElements(COMPUTER_LOCATORS.firstProductAddToCart);
  }

  public async navigateToShopCart() {
    await this.clickElements(COMPUTER_LOCATORS.shoppingCartLink);
  }

  public async verifyProductInCart(expectedProduct: string) {
    const product = await this.getText(COMPUTER_LOCATORS.cartItemName);
    expect(product).toContain(expectedProduct);
  }
  /*
   */
  public async getDesktopPrices(): Promise<number[]> {
    await this.page.waitForSelector(COMPUTER_LOCATORS.desktopPrice);
    const prices = await this.page.$$eval(
      COMPUTER_LOCATORS.desktopPrice,
      (elements) =>
        elements.map((el) => {
          const text = el.textContent?.trim() ?? "";
          const raw = text.replace(/[^0-9.,]/g, "");
          return parseFloat(raw.replace(",", "."));
        }),
    );
    console.log("Collected desktop prices:", prices);
    return prices;
  }

  public async verifyPricesAreValid(prices: number[]) {
    expect(prices.length).toBeGreaterThan(1);

    prices.forEach((price) => {
      expect(price).toBeGreaterThan(0);
    });
  }

  public getCheapestPrice(prices: number[]): number {
    return Math.min(...prices);
  }

  /*
   ******************************COMPUTERS/NOOTEBOOKS*******************************
   */

  public async goToNotebooks() {
    await this.clickElements(COMPUTER_LOCATORS.notebooksSubmenu);
  }

  public async addFirstNotebook() {
    await this.clickElements(COMPUTER_LOCATORS.firstNotebookAddToCart);
  }

  public async acceptTermsOfServices() {
    await this.clickElements(COMPUTER_LOCATORS.termsOfService);
  }

  public async goTocheckout() {
    await this.clickElements(COMPUTER_LOCATORS.checkoutButton);
  }

  public async checkoutProcess() {
    await this.clickElements(COMPUTER_LOCATORS.billingSave);
    await this.clickElements(COMPUTER_LOCATORS.shippingSave);
    await this.clickElements(COMPUTER_LOCATORS.shippingMethod);
    await this.clickElements(COMPUTER_LOCATORS.paymentMethod);
    await this.clickElements(COMPUTER_LOCATORS.paymentInfoContinueBtn);
    await this.clickElements(COMPUTER_LOCATORS.confirmOrderBtn);
  }

  public async orderConfirmation() {
    const text = await this.getText(COMPUTER_LOCATORS.orderConfirmation);
    expect(text).toContain("Your order has been successfully processed!");
  }
  /*
   ******************************COMPUTERS/ACCESSORIES*******************************
   */
  public async goToAccessories() {
    await this.clickElements(COMPUTER_LOCATORS.accessorieSubmenu);
  }

  public async chooseFirstAccessory() {
    await this.clickElements(COMPUTER_LOCATORS.firstAccessory);
  }

  public async addToCartFirstAccessory() {
    await this.clickElements(COMPUTER_LOCATORS.addToCart);
  }

  public async verifyWarningMessage(expectedMessage: string) {
    const message = await this.getText(COMPUTER_LOCATORS.warningMessage);
    expect(message).toContain(expectedMessage);
  }
  public async verifyCartIsEmpty(){
    const cart = await this.getText(COMPUTER_LOCATORS.emptyCart)
    expect(cart).toContain("Your Shopping Cart is empty!");
  }
}