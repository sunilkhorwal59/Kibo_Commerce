// Shopping Cart Page Object
const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.checkoutButton = 'button[name="checkout"]';
    this.termsCheckbox = 'input#termsofservice';
    this.cartItemRow = 'tr[class*="cart-item"]';
  }

  async getCartItemsCount() {
    const items = this.page.locator(this.cartItemRow);
    const count = await items.count();
    return count;
  }

  async proceedToCheckout() {
    const termsCheckbox = this.page.locator(this.termsCheckbox);
    if (await termsCheckbox.isVisible().catch(() => false)) {
      const isChecked = await termsCheckbox.isChecked().catch(() => false);
      if (!isChecked) {
        await termsCheckbox.check();
        console.log('[DEBUG] Terms of service checkbox checked');
      }
    }

    await this.page.locator(this.checkoutButton).click();
    await this.page.waitForURL(/.*onepagecheckout/, { timeout: 10000 });
  }
}

module.exports = CartPage;
