const {test, expect} = require("@playwright/test");



test('UI actions in playwright test', async ({page})=>
    {
      // stroring the locator in variable
      const username = page.locator('#username');
      const password = page.locator("[type='password']");
      const signin = page.locator("#signInBtn");
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
      await page.locator('select.form-control').selectOption('consult');
        await page.locator('.radiotextsty').nth(1).click();
        await page.locator('#okayBtn').click();
        console.log(await page.locator('.radiotextsty').nth(1).isChecked());
        await expect(page.locator('.radiotextsty').nth(1)).toBeChecked(); // assertion
        await page.locator('#terms').click();
        console.log(await page.locator('#terms').isChecked());
        await page.locator('#terms').uncheck();
        console.log(await page.locator('#terms').isChecked());
        expect(await page.locator('#terms').isChecked()).toBeFalsy(); // assertion

    //  await username.fill("rahulshettyacademy");
    //  await password.fill("Learning@830$3mK2");
    //  await signin.click();
    });