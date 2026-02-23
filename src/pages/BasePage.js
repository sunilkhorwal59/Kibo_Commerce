// Base Page Class - Common methods for all pages
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) {
    await this.page.goto(url, { waitUntil: 'load' });
  }
}

module.exports = BasePage;
