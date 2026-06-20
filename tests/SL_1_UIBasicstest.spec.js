const {test, expect} = require("@playwright/test");

// test.describe.configure({mode: 'parallel'})  // this line of code will execute the code all test parallelly
test.describe.configure({mode: 'serial'})     // this line of code will execute test one by one (line by line)
// test('First playwright test', function()
// {
//     // playwright code
//     // step-1  - open browser
//     // step-2 - enter u/P
//     // step-3 - click submit
// });


// test('First playwright test', async function()  // await we can use after adding "async" with function (ananomous function)
// {
//     // playwright code
//     //await
//     // step-1  - open browser
//     //await
//     // step-2 - enter u/P
//     // await
//     // step-3 - click submit
// });

// // we can write like that also for anonomous function/
// test('First playwright test', async ()=>  // await we can use after adding "async" with function (ananomous function)
// {
//     // playwright code
//     //await
//     // step-1  - open browser
//     //await
//     // step-2 - enter u/P
//     // await
//     // step-3 - click submit
// });



test('Browser contex  playwright test', async ({browser})=>
{
 //  chrome - Plugins/ cookies
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
  console.log(await page.title());
  // login with incorrect username & password and validating the error message.
  // css selectors
  await page.locator('#username').fill("rahulshetty");
  await page.locator("[type='password']").fill("learning");
  await page.locator("#signInBtn").click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
});




test('demo-1 : Browser contex  playwright test', async ({browser})=>
    {
     //  chrome - Plugins/ cookies
      const context = await browser.newContext();
      const page = await context.newPage();
      // stroring the locator in variable
      const username = page.locator('#username');
      const password = page.locator("[type='password']");
      const signin = page.locator("#signInBtn");
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
      console.log(await page.title());

      // login with incorrect username & password and validating the error message.
      // css selectors
      await username.fill("rahulshetty");
      await password.fill("Learning@830$3mK2");
      await signin.click();
      console.log(await page.locator("[style*='block']").textContent());
      await expect(page.locator("[style*='block']")).toContainText("Incorrect");

     // wiping out the incorrect username - filling correct one and signing-in
     await username.fill("");
     await username.fill("rahulshettyacademy");
     await signin.click();
     // printing the element name that is present on the page
     console.log (await page.locator(".card-body a").first().textContent());
     console.log (await page.locator(".card-body a").nth(1).textContent());
    });


test('page playwright test', async ({page})=>
    {
      await page.goto("https://google.com");
      console.log(await page.title());
      await expect(page).toHaveTitle("Google");

    });

