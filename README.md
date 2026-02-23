# Kibo Commerce - E2E Automation Framework

End-to-end test automation framework built with **Playwright** and **JavaScript** using the **Page Object Model (POM)** design pattern.

---

## Framework Overview

- **Design Pattern:** Page Object Model (POM) — all page objects extend a shared `BasePage` class
- **Language:** JavaScript
- **Test Runner:** Playwright Test
- **Target Application:** [DemoWebShop](https://demowebshop.tricentis.com)
- **Wait Strategy:** Event-based (Playwright built-in waits) — no hard-coded timeouts

---

## Test Flow

Login → Search Product → Select Product → Add to Cart → Proceed to Checkout → Billing Address → Shipping Address → Shipping Method → Payment Method → Payment Info → Confirm Order → Verify Order → Logout

---

## Project Structure

```
Kibo_Commerce/
├── src/
│   └── pages/
│       ├── BasePage.js                 # Base class with shared navigateTo() method
│       ├── LoginPage.js                # Login and logout
│       ├── HomePage.js                 # Product search and selection
│       ├── ProductPage.js              # Add to cart
│       ├── CartPage.js                 # Cart verification and checkout
│       ├── CheckoutPage.js             # Billing, shipping, payment, order confirmation
│       └── OrderConfirmationPage.js    # Order number and summary extraction
├── tests/
│   └── e2e-purchase-flow.spec.js       # E2E purchase flow test
├── testdata.json                       # Test data (credentials, billing, product)
├── .env                                # Environment variables
├── playwright.config.js                # Playwright config (timeouts, browser, reporters)
└── package.json
```

---

## Setup

### Prerequisites

- Node.js (v16+)
- npm

### Installation

```bash
npm install
npx playwright install
```

### Configuration

- Update credentials and test data in `testdata.json`
- Playwright settings (timeouts, browser, reporters) are in `playwright.config.js`

---

## Running Tests

```bash
npm test                # Headless
npm run test:headed     # Headed (visible browser)
npm run test:debug      # Debug mode
npm run test:ui         # Playwright UI mode
```

### View Report

```bash
npx playwright show-report
```

---

## License

ISC
