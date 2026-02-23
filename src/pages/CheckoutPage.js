// Checkout Page Object
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstNameInput = 'input#BillingNewAddress_FirstName';
    this.lastNameInput = 'input#BillingNewAddress_LastName';
    this.emailInput = 'input#BillingNewAddress_Email';
    this.cityInput = 'input#BillingNewAddress_City';
    this.addressInput = 'input#BillingNewAddress_Address1';
    this.zipCodeInput = 'input#BillingNewAddress_ZipPostalCode';
    this.phoneInput = 'input#BillingNewAddress_PhoneNumber';
    this.billingSaveBtn = 'input[onclick*="Billing.save"]';
    this.shippingAddressDropdown = 'select#shipping-address-select';
    this.shippingSaveBtn = 'input[onclick*="Shipping.save"]';
    this.shippingMethodForm = '#co-shipping-method-form';
    this.shippingMethodSaveBtn = 'input[onclick*="ShippingMethod.save"]';
    this.paymentMethodForm = '#co-payment-method-form';
    this.paymentMethodSaveBtn = 'input[onclick*="PaymentMethod.save"]';
    this.paymentInfoForm = '#co-payment-info-form';
    this.paymentInfoSaveBtn = 'input[onclick*="PaymentInfo.save"]';
    this.confirmOrderBtn = 'input[onclick*="ConfirmOrder.save"]';
  }

  async fillBillingAddress(billingData) {
    const { firstName = 'John', lastName = 'Doe', email = 'john@example.com',
            city = 'New York', address = '123 Main St', zipCode = '10001', phone = '1234567890' } = billingData;

    const fields = [
      { selector: this.firstNameInput, value: firstName },
      { selector: this.lastNameInput, value: lastName },
      { selector: this.emailInput, value: email },
      { selector: this.cityInput, value: city },
      { selector: this.addressInput, value: address },
      { selector: this.zipCodeInput, value: zipCode },
      { selector: this.phoneInput, value: phone }
    ];

    for (const { selector, value } of fields) {
      const field = this.page.locator(selector);
      if (await field.isVisible({ timeout: 2000 }).catch(() => false)) {
        await field.fill(value);
      }
    }
  }

  async saveBillingAddress() {
    await this.page.locator(this.billingSaveBtn).click();
    await this.page.locator('#co-shipping-form').waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  async selectShippingAddress() {
    const dropdown = this.page.locator(this.shippingAddressDropdown);
    if (await dropdown.isVisible({ timeout: 1000 }).catch(() => false)) {
      const options = await dropdown.locator('option').all();
      if (options.length > 1) {
        await dropdown.selectOption({ index: 1 });
        await this.page.waitForLoadState('domcontentloaded').catch(() => {});
      }
    }
  }

  async proceedToShippingMethod() {
    await this.page.locator(this.shippingSaveBtn).click();
    await this.page.locator(this.shippingMethodForm).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async selectShippingMethod() {
    const shippingRadio = this.page.locator(`${this.shippingMethodForm} input[type="radio"]`).first();
    await shippingRadio.click();
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});

    await this.page.locator(this.shippingMethodSaveBtn).click();
    await this.page.locator(this.paymentMethodForm).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async selectPaymentMethod() {
    const paymentRadio = this.page.locator(`${this.paymentMethodForm} input[type="radio"]`).first();
    await paymentRadio.click();
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  async proceedToPaymentInfo() {
    await this.page.locator(this.paymentMethodSaveBtn).click();
    await this.page.locator(this.paymentInfoForm).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async proceedToConfirmOrder() {
    await this.page.locator(this.paymentInfoSaveBtn).click();
    await this.page.locator(this.confirmOrderBtn).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async clickConfirmOrderButton() {
    await this.page.locator(this.confirmOrderBtn).click();
    await this.page.waitForURL(/.*completed/, { timeout: 10000 });
  }
}

module.exports = CheckoutPage;
