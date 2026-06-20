const {test, expect} = require("@playwright/test");

test('Web Client App login', async ({page})=>
    {
        const email = "anshika@gmail.com";
        const password = "Iamking@000";
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator('#userEmail').fill(email);
        await page.locator('#userPassword').fill(password);
        await page.locator('#login').click();
      //  await page.waitForLoadState('networkidle');  // working fine - it will wait untill all Api log made 
        await page.locator('.card-body b').first().waitFor();  // this one also working fine.
        const titles = await page.locator('.card-body b').allTextContents();
        console.log(titles);

    });