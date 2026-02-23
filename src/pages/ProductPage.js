// Product Page Object
const BasePage = require('./BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.addToCartButton = '.product-essential [value ="Add to cart"]';
    this.addedToCartMessage = '.bar-notification.success';
  }

  async addToCart() {
    await this.page.locator(this.addToCartButton).click();
    await this.page.waitForSelector(this.addedToCartMessage, { timeout: 3000 }).catch(() => {});
  }
}

module.exports = ProductPage;
