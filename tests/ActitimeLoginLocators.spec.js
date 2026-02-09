const {test,expect, defineConfig}=require('@playwright/test')
 test('ActitimeLogin', async ({page})=>{   
   await page.goto('/')
   await page.locator("//input[@name='username']").fill("admin")
   await page.locator("//input[@name='pwd']").fill("manager")
   await page.getByLabel("Keep me logged in unless I log out").check();
   await page.getByRole("button",{name:'Login'}).isVisible()
   await page.getByRole("button",{name:'Login'}).click();
 })
