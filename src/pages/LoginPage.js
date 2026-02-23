// Login Page Object
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = 'input#Email';
    this.passwordInput = 'input#Password';
    this.loginButton = 'input[type="submit"].login-button';
  }

  async login(email, password) {
    await this.page.waitForSelector(this.emailInput, { timeout: 8000 });
    await this.page.fill(this.emailInput, email);
    
    await this.page.waitForSelector(this.passwordInput, { timeout: 8000 });
    await this.page.fill(this.passwordInput, password);
    
    await this.page.waitForSelector(this.loginButton, { timeout: 8000 });
    await this.page.click(this.loginButton);
    await this.page.waitForLoadState('load');
  }

  async logout() {
    try {
      const logoutSelectors = ['a.logout', 'a[href*="logout"]', 'button:has-text("Log out")', 'a:has-text("Log out")'];
      
      for (const selector of logoutSelectors) {
        try {
          const logoutLink = await this.page.locator(selector).first();
          if (await logoutLink.isVisible({ timeout: 2000 }).catch(() => false)) {
            await logoutLink.click();
            await this.page.waitForLoadState('load');
            return;
          }
        } catch (e) {
        }
      }
    } catch (e) {
    }
  }
}

module.exports = LoginPage;
