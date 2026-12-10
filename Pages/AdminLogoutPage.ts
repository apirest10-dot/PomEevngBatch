import { Locator, Page } from "@playwright/test";

export class AdminLogoutPage{
    page:Page
    readonly clicklogout:Locator
    constructor(page:Page)
    {
        this.page=page
        this.clicklogout = page.locator('#mi_logout')
    }

    //method for logout
    public async logout()
    {
        await this.clicklogout.waitFor()
        await this.clicklogout.click()
    }
    }
    