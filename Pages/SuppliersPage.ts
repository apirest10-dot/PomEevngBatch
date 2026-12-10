import { expect, Locator, Page } from "@playwright/test";
//1.	page: Page declares a variable with the Page type.
//2.	constructor(page: Page) receives the browser page object.
//3.	this.page = page assigns the received page object to the class variable.

export class SuppliersPage{
readonly  page:Page
readonly clickSuppliers: Locator
readonly clickAddIcon :Locator
readonly SupplierNumber :Locator
readonly suppliername:Locator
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
this.clickSuppliers = page.locator('#mi_a_suppliers')
this.clickAddIcon = page.locator('a[data-caption="Add"]').first()
this.SupplierNumber = page.getByRole('textbox',{name:'Supplier Number *'})
this.suppliername = page.getByRole('textbox',{name:'Supplier Name *'})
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
public async navigateToAddSupplier()
{
await this.clickSuppliers.waitFor()
await this.clickSuppliers.click()
await this.clickAddIcon.waitFor()
await this.clickAddIcon.click()

}
//method fro adding supplier
public async addSupplier(supplierName:string,Address:string,City:string,Country:string,
ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
{
await this.SupplierNumber.waitFor()
this.expNumber= await this.SupplierNumber.inputValue()
await this.suppliername.fill(supplierName)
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
//verify supplier number in webtable
public async supplierTable()
{
//Step 1: Open Search Panel if it is not visible
if(!await this.SearchTextbox.isVisible())
{
await this.clickSearchpanel.waitFor({state:'visible'})
await this.clickSearchpanel.click()
}
// Step 2: Enter Supplier Number
await this.SearchTextbox.clear();
await this.SearchTextbox.fill(this.expNumber);
// Step 3: Click Search Button
await this.clickSearchBtn.click()
// Step 4: Identify Supplier Table
const webtable = this.page.locator('#tbl_a_supplierslist tbody')
// Step 5: Identify the Supplier Row
const supplierRow = webtable.locator('tr').filter({
hasText: this.expNumber
});

// Step 6: Verify Supplier Row Visibility
await expect(supplierRow).toBeVisible();

// Step 7: Verify Supplier Number
await expect(supplierRow).toContainText(this.expNumber);

// Step 8: Print Complete Row
console.log('Supplier Number Found in Table: ' + this.expNumber);

console.log('Complete Supplier Row:');
console.log(await supplierRow.innerText());
console.log('Complete Supplier Row:');
}

}   