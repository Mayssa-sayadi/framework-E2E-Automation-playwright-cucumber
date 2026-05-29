import { Page, expect } from "@playwright/test";
import BaseAction from "../../utils/basePage";
import { FOOTER_LOCATORS } from "../../locators/footer/FooterLocators";

export class FooterPage extends BaseAction {
  constructor(page: Page) {
    super(page);
  }

  public async verifyInformationLinksExists() {
    const links = [
      FOOTER_LOCATORS.aboutUsLink,
      FOOTER_LOCATORS.sitemapLink,
      FOOTER_LOCATORS.privacyNoticeLink,
      FOOTER_LOCATORS.contactUsLink,
      FOOTER_LOCATORS.shippingAndReturnsLink,
      FOOTER_LOCATORS.conditionsOfUseLink,
    ];
    for (const link of links) {
      const isVisible = await this.page.locator(link).isVisible();
      expect(isVisible).toBeTruthy();
    }
  }
  public async verifyCustomerServiceLinksExists() {
    const links = [
      FOOTER_LOCATORS.searchLink,
      FOOTER_LOCATORS.newsLink,
      FOOTER_LOCATORS.blogLink,
      FOOTER_LOCATORS.recentlyViewedProductsLink,
      FOOTER_LOCATORS.compareProductsListLink,
      FOOTER_LOCATORS.newProductsLink,
    ];
    for (const link of links) {
      const isVisible = await this.page.locator(link).isVisible();
      expect(isVisible).toBeTruthy();
    }
  }
  public async verifyMyAccountLinksExists() {
    const links = [
      FOOTER_LOCATORS.myAccountLink,
      FOOTER_LOCATORS.ordersLink,
      FOOTER_LOCATORS.addressesLink,
      FOOTER_LOCATORS.shoppingCartLink,
      FOOTER_LOCATORS.wishlistLink,
    ];
    for (const link of links) {
      const isVisible = await this.page.locator(link).isVisible();
      expect(isVisible).toBeTruthy();
    }
  }
  public async verifyFollowUsLinksExists() {
    const links = [
      FOOTER_LOCATORS.facebookLink,
      FOOTER_LOCATORS.twitterLink,
      FOOTER_LOCATORS.rssLink,
      FOOTER_LOCATORS.youTubeLink,
      FOOTER_LOCATORS.GooglePlusLink,
    ];
    for (const link of links) {
      const isVisible = await this.page.locator(link).isVisible();
      expect(isVisible).toBeTruthy();
    }
  }
}
