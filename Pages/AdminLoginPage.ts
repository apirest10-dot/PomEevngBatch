    import { expect, Locator, Page } from "@playwright/test";

    export class AdminLoginPage{
    //define Properties and locator for Login
    Page:Page
    readonly Username :Locator
    readonly password :Locator
    readonly LoginBtn : Locator
    HomePageIdentifier :Locator
    //write constructor for login
    constructor(page:Page) 
    {
    this.Page=page
    this.Username = page.getByRole('textbox',{name:'User Name'})
    this.password = page.getByRole('textbox',{name:'Password'})
    this.LoginBtn = page.locator('#btnsubmit')
    this.HomePageIdentifier = page.locator('#ewPageCaption')

    }
    //write function for Luanch Url and Login
    public  async LaunchUrl(Url:string)
    {
    await this.Page.goto(Url)

    }
    //function for login
    public async LoginIntoApplication(user:string,pass:string)
    {
    await this.Username.waitFor()
    await this.Username.clear()
    await this.Username.fill(user)
    await this.password.clear()
    await this.password.fill(pass)
    await this.LoginBtn.click()
    await this.HomePageIdentifier.waitFor()
    await expect(this.HomePageIdentifier).toBeVisible()

    }
    }