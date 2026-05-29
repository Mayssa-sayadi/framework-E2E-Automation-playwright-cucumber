import { expect, Page } from "@playwright/test";
import BaseAction from "../../utils/basePage";
import { OUTOFSTOCKPRODUCT_LOCATORS } from "../../locators/e2e/out-of-stock-productLocators";

export class OutOfStockPage extends BaseAction {
  constructor(page: Page) {
    super(page);
  }

  //   public async searchProductOutofstock() {
  //     await this.clickElements(OUTOFSTOCKPRODUCT_LOCATORS.bookBarMenu);
  //     await this.clickElements(OUTOFSTOCKPRODUCT_LOCATORS.book);
  //   }
  public async searchProductOutofstock() {
    console.log("click menu");

    await this.clickElements(OUTOFSTOCKPRODUCT_LOCATORS.bookBarMenu);

    console.log("menu ok");

    await this.clickElements(OUTOFSTOCKPRODUCT_LOCATORS.book);

    console.log("book ok");
  }
  public async addtocart() {
    await expect(
      this.page.locator(OUTOFSTOCKPRODUCT_LOCATORS.addtocartBtn),
    ).toBeHidden();
  }

  public async verifyProductOutofstock() {
    await expect(
      this.page.locator(OUTOFSTOCKPRODUCT_LOCATORS.message),
    ).toHaveText("Out of stock");
  }
}
