import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../../utils/custom-world";
import { ComputersPage } from "../../pages/computers/ComputersPage";

/*
 ******************************COMPUTERS/DESKTOPS*******************************
 */
When("I navigate to computers", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.navigateToComputers();
});

When("I go to desktops", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.goToDesktops();
});

When("I add to cart the first desktop", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.addFirstProductToCart();
});

When("I navigate to the shopping cart", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.navigateToShopCart();
});

Then(
  "I should see the product {string} in cart",
  async function (this: CustomWorld, expectedProduct: string) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    await computersPage.verifyProductInCart(expectedProduct);
  },
);
/*
 ******************************COMPUTERS/DESKTOPS*******************************
 */
Then(
  "I collect the prices of all displayed desktops",
  async function (this: CustomWorld) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    await computersPage.getDesktopPrices();
  },
);
Then(
  "I verify that desktop prices are valid",
  async function (this: CustomWorld) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    const prices = await computersPage.getDesktopPrices();
    await computersPage.verifyPricesAreValid(prices);
  },
);
(Then(
  "I select the cheapest desktop price for desktop",
  async function (this: CustomWorld) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    const prices = await computersPage.getDesktopPrices();
    await computersPage.getCheapestPrice(prices);
  },
),
  /*
   ******************************COMPUTERS/NOOTEBOOKS*******************************
   */
  When("I go to Notebooks", async function (this: CustomWorld) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    await computersPage.goToNotebooks();
  }));

When("I add the first notebook to cart", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.addFirstNotebook();
});

When("I click on terms of service", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.acceptTermsOfServices();
});

When("I proceed to checkout", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.goTocheckout();
});

When("I complete the checkout process", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.checkoutProcess();
});

Then("I should see the order confirmation", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.orderConfirmation();
});
/*
   ******************************COMPUTERS/ACCESSORIES*******************************
*/
When("I go to Accessories", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.goToAccessories();
});

When("I choose the first accessory", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.chooseFirstAccessory();
});

When("I click add to cart", async function (this: CustomWorld) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.addToCartFirstAccessory();
});

Then("I should see the message warning {string}", async function (this: CustomWorld, message:string) {
  const page = this.page!;
  const computersPage = new ComputersPage(page);
  await computersPage.verifyWarningMessage(message);
});
Then(
  "I should have an empty shopping cart",
  async function (this: CustomWorld) {
    const page = this.page!;
    const computersPage = new ComputersPage(page);
    await computersPage.verifyCartIsEmpty();
  },
);
