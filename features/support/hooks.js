const playwright = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager');
const {Before, After} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');




Before(async function () {
    const browser = await playwright.chromium.launch({headless:false});  // if we not pass "headless:false" then it will excute in headless mode
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
  });

  After(async function () {
    console.log("at the last page of execution")
  });