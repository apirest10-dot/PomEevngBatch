# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleData.spec.ts >> ERP All Modules >> Single data
- Location: tests\SingleData.spec.ts:13:1

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  |     import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  |     export class AdminLoginPage{
  4  |     //define Properties and locator for Login
  5  |     Page:Page
  6  |     readonly Username :Locator
  7  |     readonly password :Locator
  8  |     readonly LoginBtn : Locator
  9  |     HomePageIdentifier :Locator
  10 |     //write constructor for login
  11 |     constructor(page:Page) 
  12 |     {
  13 |     this.Page=page
  14 |     this.Username = page.getByRole('textbox',{name:'User Name'})
  15 |     this.password = page.getByRole('textbox',{name:'Password'})
  16 |     this.LoginBtn = page.locator('#btnsubmit')
  17 |     this.HomePageIdentifier = page.locator('#ewPageCaption')
  18 | 
  19 |     }
  20 |     //write function for Luanch Url and Login
  21 |     public  async LaunchUrl(Url:string)
  22 |     {
> 23 |     await this.Page.goto(Url)
     |                     ^ Error: page.goto: url: expected string, got undefined
  24 | 
  25 |     }
  26 |     //function for login
  27 |     public async LoginIntoApplication(user:string,pass:string)
  28 |     {
  29 |     await this.Username.waitFor()
  30 |     await this.Username.clear()
  31 |     await this.Username.fill(user)
  32 |     await this.password.clear()
  33 |     await this.password.fill(pass)
  34 |     await this.LoginBtn.click()
  35 |     await this.HomePageIdentifier.waitFor()
  36 |     await expect(this.HomePageIdentifier).toBeVisible()
  37 | 
  38 |     }
  39 |     }
```