const {test,expect, defineConfig}=require('@playwright/test')
 test('ActitimeLogin', async ({browser})=>{
   
    const context=await browser.newContext();
    const page = await context.newPage();
   const date = new Date();
   const currentday=date.toLocaleDateString().split('/')
   console.log(currentday[0])
    await page.goto('/')
    await page.locator(".textField").first().fill("admin")
    await page.locator(".textField").last().fill("manager")
    const checkbox=await page.locator("#keepLoggedInCheckBox").isChecked()
    console.log(checkbox)
     await page.locator("#keepLoggedInCheckBox").click()
  expect(await page.locator("#keepLoggedInCheckBox")).toBeTruthy()
   console.log(checkbox)
    //await page.pause()
    const textvalue = await page.locator("#keepLoggedInLabel").textContent();
    console.log(textvalue)
   
    await page.locator('#loginButton').click()

    const dropdown = await page.locator("//select[@name='usersSelector.selectedUser']")
   // await dropdown.selectOption("4")
   await page.waitForLoadState('networkidle')
   await console.log((await dropdown.allInnerTexts()));
    //before clicking new page to be opened multiplee window handling
    const[newPage]=await Promise.all([
        context.waitForEvent('page'),
        await page.locator("//a[normalize-space()='Create new tasks']").click(),])
        for (let index = 0; index <= 4; index++) 
         {
         await newPage.locator("input[name='task["+index+"].name']").fill("Automation")
          }
    
    //await page.pause()  

   await newPage.locator("//img[@id='ext-gen7']").click();
   await newPage.waitForLoadState('domcontentloaded')
   const rows =await newPage.locator("//table[@class='x-date-inner']//tr").count()

   for (let i = 2; i <=rows; i++) {
      const rowvale= newPage.locator("//table[@class='x-date-inner']//tr["+i+"]")
      //const rowvale= await newPage.locator("//table[@class='x-date-inner']//tr").nth(i)
      for (let j = 1; j <=7; j++) {
       //const day = await rowvale.locator("td").nth(j).locator("a").textContent()
      const day=await newPage.locator("//table[@class='x-date-inner']//tr["+i+"]/td["+j+"]/a//span").textContent()
         if(day.includes(currentday[0]))
         {
            await newPage.locator("//table[@class='x-date-inner']//tr["+i+"]/td["+j+"]/a").click();
            break;
         }
         
      }
      break;
      
   }
   await newPage.on('dialog',async dialog =>
      await dialog.dismiss()
   )
      await newPage.locator("//input[@onclick='cancelTasksCreation();']").click();
     await newPage.pause()
   
 })
