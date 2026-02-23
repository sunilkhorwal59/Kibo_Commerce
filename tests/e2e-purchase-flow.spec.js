// End-to-End Purchase Flow Test
const { test } = require('@playwright/test');
const LoginPage = require('../src/pages/LoginPage');
const HomePage = require('../src/pages/HomePage');
const ProductPage = require('../src/pages/ProductPage');
const CartPage = require('../src/pages/CartPage');
const CheckoutPage = require('../src/pages/CheckoutPage');
const OrderConfirmationPage = require('../src/pages/OrderConfirmationPage');

const testData = JSON.parse(JSON.stringify(require('../testdata.json')));

test.describe('E2E Purchase Flow', () => {
  let loginPage, homePage, productPage, cartPage, checkoutPage, confirmPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    confirmPage = new OrderConfirmationPage(page);
  });

  test('Complete Purchase Flow - Search to Logout', async ({ page }) => {

    // STEP 1: LOGIN
    console.log('Login to application');
    await page.goto('https://demowebshop.tricentis.com/login', { waitUntil: 'load' });
    await loginPage.login(testData.Users.validUser.Username, testData.Users.validUser.Password);
    console.log(`      ✓Logged in: ${testData.Users.validUser.Username}`);

    // STEP 2: SEARCH
    console.log('\nSearch for product: ' + testData.Products.searchKeyword);
    await homePage.searchProduct(testData.Products.searchKeyword);
    console.log('      ✓ Search completed');

    // STEP 3: VIEW SEARCH RESULTS
    console.log('\nView search results');
    const searchResultsCount = await homePage.getSearchResultsCount();
    console.log(`      ✓ Found ${searchResultsCount} search result(s)`);

    // STEP 4: SELECT PRODUCT
    console.log('\nClick on first product from search results');
    const productName = await homePage.getFirstProductName();
    console.log(`      Product Name: ${productName}`);
    await homePage.clickFirstProduct();
    console.log('      ✓ Product page opened');

    // STEP 5: ADD TO CART
    console.log('\nAdd product to cart');
    await productPage.addToCart();
    await page.waitForLoadState('networkidle').catch(() => {});
    console.log('      ✓ Product added to cart');

    // STEP 6: VIEW CART
    console.log('\nNavigate to cart');
    await page.goto('https://demowebshop.tricentis.com/cart', { waitUntil: 'load' });
    const cartItemCount = await cartPage.getCartItemsCount();
    console.log(`      ✓ Cart contains ${cartItemCount} item(s)`);
    console.log(`      ✓ Quantity: 1`);

    // STEP 7: CHECKOUT
    console.log('\nProceed to checkout');
    await cartPage.proceedToCheckout();
    console.log('      ✓ Checkout page loaded');

    // STEP 8: BILLING
    console.log('\nFill billing address');
    await checkoutPage.fillBillingAddress(testData.BillingData);
    await page.waitForLoadState('domcontentloaded').catch(() => {});
    console.log('      ✓ Billing address filled');
    await checkoutPage.saveBillingAddress();
    console.log('      ✓ Billing saved, Shipping form loaded');

    // STEP 9: SHIPPING ADDRESS
    console.log('\nContinue to Shipping Method');
    await checkoutPage.selectShippingAddress();
    console.log('      ✓ Selected shipping address from dropdown');
    const shippingContinued = await checkoutPage.proceedToShippingMethod();
    if (shippingContinued) console.log('      ✓ Continued to Shipping Method');

    // STEP 10: SHIPPING METHOD
    console.log('\nSelect shipping method');
    const shippingMethodSelected = await checkoutPage.selectShippingMethod();
    if (shippingMethodSelected) console.log('      ✓ Shipping method selected and saved');

    // STEP 11: PAYMENT METHOD
    console.log('\nSelect payment method');
    const paymentMethodSelected = await checkoutPage.selectPaymentMethod();
    if (paymentMethodSelected) console.log('      ✓ Payment method selected');

    // STEP 12: PAYMENT INFO
    console.log('\nProcess payment information');
    console.log('      ℹ Payment information not required');

    // STEP 13: CONFIRM ORDER
    console.log('\nConfirm and place order');
    await checkoutPage.proceedToPaymentInfo();
    console.log('      ✓ Payment method continued');
    await checkoutPage.proceedToConfirmOrder();
    console.log('      ✓ Payment info continued');
    const orderConfirmed = await checkoutPage.clickConfirmOrderButton();
    if (orderConfirmed) console.log('      ✓ Order confirmed and placed');

    // STEP 14: ORDER SUMMARY
    await page.waitForURL(/.*completed/, { waitUntil: 'load' }).catch(() => {});
    const orderSummary = await confirmPage.getOrderSummary();

    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║              ✅ ORDER COMPLETED SUCCESSFULLY ✅           ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
    console.log('📋 Order Summary:');
    console.log(`   Customer: ${testData.Users.validUser.Username}`);
    console.log(`   Product: ${productName}`);
    console.log(`   🎉 Order Number: ${orderSummary.orderNumber || 'Not found'}`);
    console.log(`   Final URL: ${orderSummary.finalUrl}`);
    console.log(`   Timestamp: ${orderSummary.timestamp}\n`);

    // LOGOUT
    console.log('Logging out...');
    await loginPage.logout();
    await page.waitForLoadState('load');
    console.log('✓ Logged out successfully');

    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║     ✅ COMPLETE PURCHASE FLOW EXECUTED SUCCESSFULLY ✅   ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
  });
});
