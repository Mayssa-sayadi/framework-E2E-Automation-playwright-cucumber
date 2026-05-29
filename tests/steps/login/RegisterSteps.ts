import { RegisterPage } from './../../pages/login/RegisterPage';
import { Then, When } from "@cucumber/cucumber";
import { CustomWorld } from "../../utils/custom-world";

When("I click on Register link", async function (this: CustomWorld) {
  const page = this.page!;
  const registerPage = new RegisterPage(page);
  await registerPage.openRegisterPage();
});

When(
  "I fill the registration form with valid data",
  async function (this: CustomWorld) {
    const page = this.page!;
    const registerPage = new RegisterPage(page);
    await registerPage.fillRegistrationForm();
    this.generatedEmail = registerPage.generatedEmail;

  },
);

Then(
  "I should see registration success message",
  async function (this: CustomWorld) {
    const page = this.page!;
    const registerPage = new RegisterPage(page);
    await registerPage.verifyRegistrationSuccess();
  },
);
