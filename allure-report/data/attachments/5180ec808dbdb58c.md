# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleData.spec.ts >> Erp Modules Inventory >> Validate Supplier
- Location: tests\SingleData.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "supplierpage".
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#mi_a_suppliers') to be visible

```

# Page snapshot

```yaml
- generic [ref=f2e2]:
  - generic [ref=f2e3]:
    - link "Stock Accounting" [ref=f2e6] [cursor=pointer]:
      - /url: .
    - strong [ref=f2e9]: Stock Accounting
  - text:       
  - generic [ref=f2e13]:
    - list [ref=f2e14]:
      - listitem [ref=f2e15]:
        - link " Help (Categories)" [ref=f2e16] [cursor=pointer]:
          - /url: help_categorieslist.php
          - generic [ref=f2e17]: 
          - text: Help (Categories)
        - text:   
      - listitem [ref=f2e19]:
        - link " Login" [ref=f2e20] [cursor=pointer]:
          - /url: login.php
          - generic [ref=f2e21]: 
          - text: Login
    - list
  - generic [ref=f2e24]:
    - generic [ref=f2e27]:
      - generic [ref=f2e28] [cursor=pointer]:
        - radio "en" [checked]
        - text: en
      - generic [ref=f2e29] [cursor=pointer]:
        - radio "id"
        - text: id
    - generic [ref=f2e33]:
      - generic [ref=f2e34]:
        - button "x" [ref=f2e35] [cursor=pointer]: ×
        - heading [level=4] [ref=f2e37]:
          - text: Login
          - link "" [ref=f2e38] [cursor=pointer]:
            - /url: javascript:void(0);
      - generic [ref=f2e40]:
        - generic [ref=f2e41]:
          - generic [ref=f2e42]: User Name
          - textbox "User Name" [active] [ref=f2e44]: admin
        - generic [ref=f2e45]:
          - generic [ref=f2e46]: Password
          - textbox "Password" [ref=f2e48]: master
        - generic [ref=f2e51] [cursor=pointer]:
          - text: Options
          - generic [ref=f2e52]: 
        - generic [ref=f2e54]:
          - button "Login" [ref=f2e55] [cursor=pointer]
          - button "Reset" [ref=f2e56] [cursor=pointer]
      - generic [ref=f2e58]:
        - link "Forgot Password" [ref=f2e59] [cursor=pointer]:
          - /url: forgotpwd.php
        - link "Register" [ref=f2e60] [cursor=pointer]:
          - /url: register.php
  - generic [ref=f2e62]:
    - text: ©2015
    - link "Masino Sinaga" [ref=f2e63] [cursor=pointer]:
      - /url: http://www.ilovephpmaker.com
    - text: . All rights reserved. |
    - link "Terms and Conditions" [ref=f2e64] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "About Us" [ref=f2e65] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: "|"
    - link "Back to Top" [ref=f2e66] [cursor=pointer]:
      - /url: javascript:void(0);
```

# Test source

```ts
  1   | import { expect, Locator, Page } from "@playwright/test";
  2   | //1.	page: Page declares a variable with the Page type.
  3   | //2.	constructor(page: Page) receives the browser page object.
  4   | //3.	this.page = page assigns the received page object to the class variable.
  5   | 
  6   | export class SuppliersPage{
  7   | readonly  page:Page
  8   | readonly clickSuppliers: Locator
  9   | readonly clickAddIcon :Locator
  10  | readonly SupplierNumber :Locator
  11  | readonly suppliername:Locator
  12  | readonly Address:Locator
  13  | readonly City:Locator
  14  | readonly Country:Locator
  15  | readonly contactPerson:Locator
  16  | readonly PhoneNumber:Locator
  17  | readonly Email:Locator
  18  | readonly MobileNumber:Locator
  19  | readonly Notes:Locator
  20  | readonly ClickAdd: Locator
  21  | readonly clickConfirmOk :Locator
  22  | readonly clickAlertOk: Locator
  23  | readonly clickSearchpanel:Locator
  24  | readonly SearchTextbox:Locator
  25  | readonly clickSearchBtn: Locator
  26  | private expNumber!: string
  27  | //write constructor to initilize for above varibales
  28  | constructor(page:Page)
  29  | {
  30  | this.page=page
  31  | this.clickSuppliers = page.locator('#mi_a_suppliers')
  32  | this.clickAddIcon = page.locator('a[data-caption="Add"]').first()
  33  | this.SupplierNumber = page.getByRole('textbox',{name:'Supplier Number *'})
  34  | this.suppliername = page.getByRole('textbox',{name:'Supplier Name *'})
  35  | this.Address = page.getByRole('textbox',{name:'Address *'})
  36  | this.City = page.getByRole('textbox',{name:'City *'})
  37  | this.Country = page.getByRole('textbox',{name:'Country *'})
  38  | this.contactPerson = page.getByRole('textbox',{name:'Contact Person *'})
  39  | this.PhoneNumber = page.getByRole('textbox',{name:'Phone Number *'})
  40  | this.Email = page.getByRole('textbox',{name:'Email *'})
  41  | this.MobileNumber = page.getByRole('textbox',{name:'Mobile Number *'})
  42  | this.Notes = page.getByRole('textbox',{name:'Notes *'})
  43  | this.ClickAdd = page.locator('#btnAction')
  44  | this.clickConfirmOk = page.getByText('OK!',{exact:true}).last()
  45  | this.clickAlertOk = page.locator('.ajs-button.btn.btn-primary')
  46  | this.clickSearchpanel = page.locator('span[data-caption="Search"]')
  47  | this.SearchTextbox = page.locator('#psearch')
  48  | this.clickSearchBtn = page.locator('#btnsubmit')
  49  | 
  50  | }
  51  | //functions foe supplier
  52  | //method to navigate to add sipplier page
  53  | public async navigateToAddSupplier()
  54  | {
> 55  | await this.clickSuppliers.waitFor()
      |                           ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  56  | await this.clickSuppliers.click()
  57  | await this.clickAddIcon.waitFor()
  58  | await this.clickAddIcon.click()
  59  | 
  60  | }
  61  | //method fro adding supplier
  62  | public async addSupplier(supplierName:string,Address:string,City:string,Country:string,
  63  | ContactPerson:string,PhoneNumber:string,Email:string,mobileNumber:string,Notes:string)
  64  | {
  65  | await this.SupplierNumber.waitFor()
  66  | this.expNumber= await this.SupplierNumber.inputValue()
  67  | await this.suppliername.fill(supplierName)
  68  | await this.Address.fill(Address)
  69  | await this.City.fill(City)
  70  | await this.Country.fill(Country)
  71  | await this.contactPerson.fill(ContactPerson)
  72  | await this.PhoneNumber.fill(PhoneNumber)
  73  | await this.Email.fill(Email)
  74  | await this.MobileNumber.fill(mobileNumber)
  75  | await this.Notes.fill(Notes)
  76  | await this.ClickAdd.click()
  77  | await this.clickConfirmOk.waitFor()
  78  | await this.clickConfirmOk.click()
  79  | await this.clickAlertOk.waitFor()
  80  | await this.clickAlertOk.click()
  81  | }
  82  | //verify supplier number in webtable
  83  | public async supplierTable()
  84  | {
  85  | //Step 1: Open Search Panel if it is not visible
  86  | if(!await this.SearchTextbox.isVisible())
  87  | {
  88  | await this.clickSearchpanel.waitFor({state:'visible'})
  89  | await this.clickSearchpanel.click()
  90  | }
  91  | // Step 2: Enter Supplier Number
  92  | await this.SearchTextbox.clear();
  93  | await this.SearchTextbox.fill(this.expNumber);
  94  | // Step 3: Click Search Button
  95  | await this.clickSearchBtn.click()
  96  | // Step 4: Identify Supplier Table
  97  | const webtable = this.page.locator('#tbl_a_supplierslist tbody')
  98  | // Step 5: Identify the Supplier Row
  99  | const supplierRow = webtable.locator('tr').filter({
  100 | hasText: this.expNumber
  101 | });
  102 | 
  103 | // Step 6: Verify Supplier Row Visibility
  104 | await expect(supplierRow).toBeVisible();
  105 | 
  106 | // Step 7: Verify Supplier Number
  107 | await expect(supplierRow).toContainText(this.expNumber);
  108 | 
  109 | // Step 8: Print Complete Row
  110 | console.log('Supplier Number Found in Table: ' + this.expNumber);
  111 | 
  112 | console.log('Complete Supplier Row:');
  113 | console.log(await supplierRow.innerText());
  114 | console.log('Complete Supplier Row:');
  115 | }
  116 | 
  117 | }   
```