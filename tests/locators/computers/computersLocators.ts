export const COMPUTER_LOCATORS = {
  computersMenu: '//ul[@class="top-menu"]//a[normalize-space()="Computers"]',
  desktopsSubmenu: '//ul[@class="top-menu"]//a[normalize-space()="Desktops"]',
  firstProductAddToCart:
    "body > div:nth-child(4) > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(2) > input:nth-child(1)",
  shoppingCartLink: 'a[href="/cart"]',
  cartItemName: '//h1[normalize-space()="Build your own cheap computer"]',

  notebooksSubmenu: '//ul[@class="top-menu"]//a[normalize-space()="Notebooks"]',
  firstNotebookAddToCart: '(//input[@value="Add to cart"])[1]',
  termsOfService: "#termsofservice",
  checkoutButton: "button#checkout",
  billingSave: '//input[@onclick="Billing.save()"]',
  shippingSave: '//input[@onclick="Shipping.save()"]',
  shippingMethod: '//input[@class="button-1 shipping-method-next-step-button"]',
  paymentMethod: '//input[@class="button-1 payment-method-next-step-button"]',
  paymentInfoContinueBtn:
    '//input[@class="button-1 payment-info-next-step-button"]',
  confirmOrderBtn: '//input[@value="Confirm"]',
  orderConfirmation:
    '//strong[normalize-space()="Your order has been successfully processed!"]',

  desktopItems: "div.item-box",
  desktopPrice: ".prices .price",
  accessorieSubmenu:
    "//ul[@class='top-menu']//a[normalize-space()='Accessories']",
  firstAccessory: '(//input[@value="Add to cart"])[1]',
  addToCart: "#add-to-cart-button-63",
  warningMessage: ".content",
  emptyCart: ".order-summary-content",
};
