import {test} from '../fixtures/ErpFixtures'
test.describe('Erp Modules Inventory',()=>{
    //test supplier module
    test('Validate Supplier',async({supplierpage})=>{
        await supplierpage.addSupplier(
            'Rahul',
            'Hyd1',
            'Ameerpet',
            'India',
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

