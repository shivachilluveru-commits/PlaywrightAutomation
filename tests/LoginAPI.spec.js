export class LoginAPI
{

    constructor(apicontext,loginCred){

    this.apicontext=apicontext;
    this.loginCred= loginCred;

    }

    async Login() {
        const responseapi =await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                
                {
                    data : this.loginCred
                    
                })
                await expect((responseapi).ok()).toBeTruthy()
                await expect((responseapi).status()).toBe(200)
                
                const jsonresponse=await responseapi.json()
               console.log(jsonresponse.token)
        
    }

}