import path from 'path'
import {test} from '../fixtures/ErpFixtures'
import { ExcelFileUtil } from '../Utils/ExcelFileUtil'
//read excel file path
let ExcelFileName =path.join(__dirname,"../TestData/StockERRpData.xlsx")
//declare two varibale for sheets
let supSheet:any
let cusSheet:any
try {
    //read supplier data
    supSheet =ExcelFileUtil.getExcelData(ExcelFileName,"Suppliers")
    //read customer data
    cusSheet = ExcelFileUtil.getExcelData(ExcelFileName,"Customers")
} catch (error) {
    console.log('Missing Excel Path')
}
//console.log(supSheet)
//console.log(cusSheet)
test.describe('ERP Modules Inventroy',()=>{
    //call supplier module
    for (const data of supSheet) {
        test(` Supplier Module ${data.SupplierName}`,async({supplierpage})=>{
            await supplierpage.addSupplier(
                data.SupplierName,
                data.Address,
                data.City,
                data.Country,
                data.Cperson,
                data.Pnumber,
                data.Email,
                data.Mnumber,
                data.Notes
            )
            await supplierpage.supplierTable()
        })
    }
    //test case for customer
    for (const testdata of cusSheet) {
        test(`Customer Module ${testdata.CustomerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                testdata.CustomerName,
                testdata.Address,
                testdata.City,
                testdata.Country,
                testdata.cperson,
                testdata.pnumber,
                testdata.email,
                testdata.mnumber,
                testdata.Notes
            )
             await customerpage.customerTable()
        })
       

    }
})
