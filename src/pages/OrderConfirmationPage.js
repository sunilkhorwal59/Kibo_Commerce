// Order Confirmation Page Object
const BasePage = require('./BasePage');

class OrderConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async extractOrderNumber() {
    try {
      const orderDetails = this.page.locator('.order-completed .details li strong').first();
      if (await orderDetails.isVisible({ timeout: 3000 }).catch(() => false)) {
        const text = await orderDetails.textContent();
        return text.trim();
      }

      const pageText = await this.page.locator('.order-completed').textContent();
      const match = pageText.match(/Order\s*(?:number)?[\s:#]*(\d+)/i);
      return match ? match[1] : null;
    } catch {
      return null;
    }
  }

  async getOrderSummary() {
    const orderNumber = await this.extractOrderNumber();
    const finalUrl = this.page.url();
    const timestamp = new Date().toLocaleString();

    return {
      orderNumber,
      finalUrl,
      timestamp
    };
  }
}

module.exports = OrderConfirmationPage;
