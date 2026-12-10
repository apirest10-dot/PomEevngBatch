import { AdminLoginPage } from "../Pages/AdminLoginPage"
import { AdminLogoutPage } from "../Pages/AdminLogoutPage"
import { CustomerPage } from "../Pages/CustomerPage"
import { SuppliersPage } from "../Pages/SuppliersPage"
import { test as base, expect } from '@playwright/test';
type stockFixture ={
loginpage:AdminLoginPage
supplierpage:SuppliersPage
customerpage:CustomerPage
logoutpage:AdminLogoutPage
}
export const test =base.extend<stockFixture>({
//create fixture for login
loginpage:async({page},use)=>{
const loginpage = new AdminLoginPage(page)
 await loginpage.LaunchUrl(process.env.BASE_URL!)
 await loginpage.LoginIntoApplication(
    process.env.BASE_USER!,process.env.BASE_PASS!)
    await use(loginpage)
},
//create fixture for supplier page
supplierpage: async({page,loginpage},use)=>{
    const supplierpage = new SuppliersPage(page)
    await supplierpage.navigateToAddSupplier()
    await use(supplierpage)

},
//create fixture for customer page
customerpage:async({page,loginpage},use)=>{
    const customerpage = new CustomerPage(page)
    await customerpage.navigateToAddcustomer()
    await use(customerpage)
},
//create adminlogout
logoutpage: async({page},use)=>{
    const logoutpage = new AdminLogoutPage(page)
    await logoutpage.logout()
    await use(logoutpage)
}
})


