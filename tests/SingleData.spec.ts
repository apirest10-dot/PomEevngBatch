import {test} from '../fixtures/ErpFixtures'
test.describe('Erp Modules Inventory',()=>{
    //test supplier module
    test('Validate Supplier',async({supplierpage})=>{
        await supplierpage.addSupplier(
            'Ranga',
            'Hyd21',
            'Ameerpet2',
            'India3457',
            'Qedge',
            '987654875654',
            'Test@gmail.com',
            '8765343',
            'Iam new Supplier'
        )
        await supplierpage.supplierTable()
    })
    test('Customer Module',async({customerpage})=>{
        await customerpage.addCustomer(
            'CustomerNew',
            'Hyd',
            'SrNagar',
            'India',
            'Qedge',
            '86754323',
            'test@gmail.com',
            '78675665',
            'New Customer'
        )
         await customerpage.customerTable()
    })
})

