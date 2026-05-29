import {OutOfStockPage} from "./../../pages/e2e/out-of-stock-productPage";
import { When, Then } from "@cucumber/cucumber";

import { CustomWorld } from "../../utils/custom-world";

When("search out of stock product", async function (this: CustomWorld) {
  const page = this.page!;
  const outOfStockPage = new OutOfStockPage(page);
  outOfStockPage.searchProductOutofstock();
});

When("try to add to the cart", async function (this: CustomWorld) {
  const page = this.page!;
  const outOfStockPage = new OutOfStockPage(page);
  outOfStockPage.addtocart();
});

Then(
  "out of stock message should be displayed",
  async function (this: CustomWorld) {
    const page = this.page!;
    const outOfStockPage = new OutOfStockPage(page);
    outOfStockPage.verifyProductOutofstock();
  },
);
