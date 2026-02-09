const {test, expect}=require('@playwright/test')
// import test from '@playwright/test'
// import { expect } from '@playwright/test'
test.only('browser without ',async ({browser})=>
{
     
     const context= await browser.newContext()
     const page=await context.newPage()
     const username = await page.locator(".textField").first()
     await page.goto("http://127.0.0.1/login.do;jsessionid=8g9mg28r06ej")
     console.log(await page.title())
     expect(page).toHaveTitle("actiTIME - Login")
     await username.fill("admin")
     await username.clear()
     await username.fill("admin")
     await page.locator(".textField").last().fill("manager")
     await page.locator("#loginButton").click()
     await expect(page).toHaveTitle("actiTIME - Enter Time-Track")
     const value=await page.locator("//td[.='Enter Time-Track']").textContent()
     console.log(value)
     await expect(page.locator("//td[.='Enter Time-Track']")).toContainText(value)

})

test('browser with pages', async ({page})=>
{
   const url=await page.goto("https://www.google.com/")
   await expect(page).toHaveURL("https://www.google.com/")
   console.log(await page.title())
   await expect(page).toHaveTitle("Google")
})