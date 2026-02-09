const {test, expect}=require('@playwright/test')
test.describe.configure({mode: 'serial'})
// import test from '@playwright/test'
// import { expect } from '@playwright/test'
test('Browser without ',async ({browser})=>
{  
     const context= await browser.newContext()
     const page=await context.newPage()
   page.goto("https://www.flipkart.com/")
     //console.log(await page.title())
     //expect(page).toHaveTitle("Online Shopping India Mobile, Cameras, Lifestyle & more Online @ Flipkart.com")
  await page.waitForLoadState('networkidle')
  const links =await page.locator(".x3q9HG a").allTextContents();
  //console.log(links)
   for (let i = 0; i < links.length-1; i++) {
      let element = links[i];
      console.log(element);
      let expectedresult=await page.locator("//a[text()='Cleartrip']").textContent();
      let Actualresult=await page.locator("//a[text()='Cleartrip']").textContent();
      //(element===expectedresult) ? await page.locator("//a[text()='Cleartrip']").click() : "false";
      await expect(expectedresult).toBe(Actualresult)

      
   }
await page.pause()
})


test('CreateUser', async ({page})=>
{
await page.locator("(//a[normalize-space()='Create new tasks'])[1]").click();

})

