import { expect, Locator, Page } from "@playwright/test"

export class CustomerPage
{
readonly  page:Page
readonly clickCustomers: Locator
readonly clickAddIcon :Locator
readonly CustomerNumber :Locator
readonly Customername:Locator
readonly Address:Locator
readonly City:Locator
readonly Country:Locator
readonly contactPerson:Locator
readonly PhoneNumber:Locator
readonly Email:Locator
readonly MobileNumber:Locator
readonly Notes:Locator
readonly ClickAdd: Locator
readonly clickConfirmOk :Locator
readonly clickAlertOk: Locator
readonly clickSearchpanel:Locator
readonly SearchTextbox:Locator
readonly clickSearchBtn: Locator
private expNumber!: string
//write constructor to initilize for above varibales
constructor(page:Page)
{
this.page=page
this.clickCustomers = page.locator('#mi_a_customers')
this.clickAddIcon = page.locator('a[data-caption="Add"]').first()
this.CustomerNumber = page.getByRole('textbox',{name:'Customer Number *'})
this.Customername = page.getByRole('textbox',{name:'Customer Name *'})
this.Address = page.getByRole('textbox',{name:'Address *'})
this.City = page.getByRole('textbox',{name:'City *'})
this.Country = page.getByRole('textbox',{name:'Country *'})
this.contactPerson = page.getByRole('textbox',{name:'Contact Person *'})
this.PhoneNumber = page.getByRole('textbox',{name:'Phone Number *'})
this.Email = page.getByRole('textbox',{name:'Email *'})
this.MobileNumber = page.getByRole('textbox',{name:'Mobile Number *'})
this.Notes = page.getByRole('textbox',{name:'Notes *'})
this.ClickAdd = page.locator('#btnAction')
this.clickConfirmOk = page.getByText('OK!',{exact:true}).last()
this.clickAlertOk = page.locator('.ajs-button.btn.btn-primary')
this.clickSearchpanel = page.locator('span[data-caption="Search"]')
this.SearchTextbox = page.locator('#psearch')
this.clickSearchBtn = page.locator('#btnsubmit')

}
//functions foe supplier
//method to navigate to add sipplier page
public async navigateToAddcustomer()
{
await this.clickCustomers.waitFor()
await this.clickCustomers.click()
await this.clickAddIcon.waitFor()
await this.clickAddIcon.click()

}
//method fro adding supplier
public async addCustomer(customerName:string,Address:string,City:string,Country:string,
ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
{
await this.CustomerNumber.waitFor()
this.expNumber= await this.CustomerNumber.inputValue()
await this.Customername.fill(customerName)
await this.Address.fill(Address)
await this.City.fill(City)
await this.Country.fill(Country)
await this.contactPerson.fill(ContactPerson)
await this.PhoneNumber.fill(PhoneNumber)
await this.Email.fill(Email)
await this.MobileNumber.fill(mobileNumber)
await this.Notes.fill(Notes)
await this.ClickAdd.click()
await this.clickConfirmOk.waitFor()
await this.clickConfirmOk.click()
await this.clickAlertOk.waitFor()
await this.clickAlertOk.click()
}
//verify customer number in webtable
public async customerTable()
{
//Step 1: Open Search Panel if it is not visible
if(!await this.SearchTextbox.isVisible())
{
await this.clickSearchpanel.waitFor({state:'visible'})
await this.clickSearchpanel.click()
}
// Step 2: Enter customer Number
await this.SearchTextbox.clear();
await this.SearchTextbox.fill(this.expNumber);
// Step 3: Click Search Button
await this.clickSearchBtn.click()
// Step 4: Identify customer Table
const webtable = this.page.locator('#tbl_a_customerslist tbody')
// Step 5: Identify the customer Row
const supplierRow = webtable.locator('tr').filter({
hasText: this.expNumber
});

// Step 6: Verify customer Row Visibility
await expect(supplierRow).toBeVisible();

// Step 7: Verify customer Number
await expect(supplierRow).toContainText(this.expNumber);

// Step 8: Print Complete Row
console.log('Customer Number Found in Table: ' + this.expNumber);

console.log('Complete Customer Row:');
console.log(await supplierRow.innerText());
console.log('Complete Customer Row:');
}

}