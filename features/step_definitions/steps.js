const {Given, When, Then } = require('@cucumber/cucumber')
const {POManager} = require('../../pageobjects/POManager');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');
const { time } = require('node:console');
const { TIMEOUT } = require('node:dns');


Given('login to Ecommerce application with {string} and {string}', {timeout:100*1000}, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    const browser = await playwright.chromium.launch({headless:false});  // if we not pass "headless:false" then it will excute in headless mode
    const context = await browser.newContext();
    const page = await context.newPage();
    this.poManager = new POManager(page);
   //js file- Login js, DashboardPage
    const products = page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password); 
  });


  When('add {string} to cart', {timeout:100*1000}, async function (productName) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
  });


  Then('verify {string} is displayed in the cart', async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
  });

  When('Enter valid details to place the order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
   await ordersReviewPage.searchCountryAndSelect("ind","India");
   this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log(this.orderId);
  });


  Then('Verify order is present in order history',async function () {
    await this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  });


  

// these steps for ErrorValidation.feature file : using tags for run the particular sennario
// run command - npx cucumber-js --tags "@validation" --exit 
  Given('login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    const userName = this.page.locator('#username');
    const Password = this.page.locator("[type='password']");
    const signin = this.page.locator("#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await this.page.title());
    await userName.fill(username);
    await Password.fill(password);
    await signin.click();
  });

  Then('verify the error message displayed',async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
  });