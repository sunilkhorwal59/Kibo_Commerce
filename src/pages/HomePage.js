// Home Page Object
const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async searchProduct(productName) {
    const searchField = this.page.locator('input#small-searchterms');
    await searchField.click();
    await searchField.clear();
    await searchField.fill(productName);

    const searchButton = this.page.locator('.search-box input[type="submit"]');
    await searchButton.click();

    await this.page.waitForLoadState('load');
    await this.page.waitForSelector('.product-list, .search-results, .no-result', { timeout: 10000 }).catch(() => {});
  }

  async getSearchResults() {
    const searchResults = await this.page.locator('h2.product-title').all();
    return searchResults;
  }

  async getFirstProductName() {
    const firstProductLink = await this.page.locator('h2.product-title a').first();
    return await firstProductLink.textContent();
  }

  async clickFirstProduct() {
    const firstProductLink = await this.page.locator('h2.product-title a').first();
    await firstProductLink.click();
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async getSearchResultsCount() {
    const searchResults = await this.getSearchResults();
    return searchResults.length;
  }
}

module.exports = HomePage;
