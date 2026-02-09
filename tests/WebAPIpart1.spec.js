const { expect,test,request } = require("@playwright/test");
// const LoginAPI= require('../tests/LoginAPI.spec')
const loginCred = {userEmail: "shivachiliveri@gmail.com", userPassword: "Shiva@99"}
const Orderpayload={orders: [{country: "Canada", productOrderedId: "68a961459320a140fe1ca57a"}]}
let jsonresponse
let orderid
test.beforeAll (async()=>{
   // LoginAPI = new LoginAPI(apicontext,loginCred)

    const apicontext= await request.newContext()
    const responseapi =await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        
        {
            data : loginCred
            
        })
        await expect((responseapi).ok()).toBeTruthy()
        await expect((responseapi).status()).toBe(200)
        
        jsonresponse=await responseapi.json()
       console.log(jsonresponse.token)
       //order creation API
      const placeorderResponse=await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data:Orderpayload,
                headers:{
                    'authorization' : jsonresponse.token,
                    'content-type'  : 'application/json'
                },
        })
        console.log(await placeorderResponse.json())
       orderid =await placeorderResponse.json().orders
       console.log(orderid)
    })

    test('Place Order', async ({page})=>{

await page.addInitScript(value=>{
    window.localStorage.setItem('token',value)
},jsonresponse.token)


    })

