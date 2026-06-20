// const {Given, When, Then } = require('@cucumber/cucumber')
// const {POManager} = require('../../pageobjects/POManager');
// const {expect} = require('@playwright/test');
// const playwright = require('@playwright/test');


// Given('login to Ecommerce application with {string} and {string}', {timeout:100*1000}, async function (username, password) {
   
//     const products = this.page.locator(".card-body");
//     const loginPage = this.poManager.getLoginPage();
//     await loginPage.goTo();
//     await loginPage.validLogin(username,password); 
//   });


//   When('add {string} to cart', {timeout:100*1000}, async function (productName) {
//     this.dashboardPage = this.poManager.getDashboardPage();
//     await this.dashboardPage.searchProductAddCart(productName);
//     await this.dashboardPage.navigateToCart();
//   });


//   Then('verify {string} is displayed in the cart', async function (productName) {
//     const cartPage = this.poManager.getCartPage();
//     await cartPage.VerifyProductIsDisplayed(productName);
//     await cartPage.Checkout();
//   });

//   When('Enter valid details to place the order', async function () {
//     const ordersReviewPage = this.poManager.getOrdersReviewPage();
//    await ordersReviewPage.searchCountryAndSelect("ind","India");
//    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
//   console.log(this.orderId);
//   });


//   Then('Verify order is present in order history',async function () {
//     await this.dashboardPage.navigateToOrders();
//   const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
//   await ordersHistoryPage.searchOrderAndSelect(this.orderId);
//   expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
//   });



// //  to run this step definition :- npx cucumber-js --require features/support/hooks.js --require features/step_definitions/steps_for_hook.js --exit