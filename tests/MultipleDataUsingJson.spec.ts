import{test} from '../fixtures/ErpFixtures'
import testdata from '../TestData/ErpData.json'
//console.log(testdata.suppliers)
//console.log(testdata.Customers)

test.describe('Using Json File Data',()=>{
    for (const sup of testdata.suppliers) {
        test(`Validate Supplier Module ${sup.SupplierName}`,async({supplierpage})=>{
            await supplierpage.addSupplier(
                sup.SupplierName,
                sup.Address,
                sup.city,
                sup.Country,
                sup.cperson,
                sup.Pnumber,
                sup.Email,
                sup.mnumber,
                sup.Notes

            )
            await supplierpage.supplierTable()


        })
    }
    for (const cus of testdata.Customers) {
        test(`Validate Customer ${cus.customerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                cus.customerName,
                cus.Address,
                cus.city,
                cus.Country,
                cus.cperson,
                cus.Pnumber,
                cus.Email,
                cus.mnumber,
                cus.Notes
            )
            await customerpage.customerTable()

        })
    }
})