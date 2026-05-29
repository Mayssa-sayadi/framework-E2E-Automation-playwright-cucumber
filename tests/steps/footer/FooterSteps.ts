import { Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../utils/custom-world";
import { FooterPage } from "../../pages/footer/FooterPage";

Then("I verify the Information links in footer exists", async function (this: CustomWorld) {
 const page = this.page!;
 const footerPage = new FooterPage(page);
 await footerPage.verifyInformationLinksExists();
});

Then("I verify the Customer service links in footer exists", async function (this: CustomWorld) {
 const page = this.page!;
 const footerPage = new FooterPage(page);
 await footerPage.verifyCustomerServiceLinksExists();
});

Then("I verify the My account links in footer exists",async function (this: CustomWorld) {
 const page = this.page!;
 const footerPage = new FooterPage(page);
  await footerPage.verifyMyAccountLinksExists();

  },
);

Then("I verify the Follow Us links in footer exists",async function (this: CustomWorld) {
 const page = this.page!;   
 const footerPage = new FooterPage(page);
  await footerPage.verifyFollowUsLinksExists();

  },
);
