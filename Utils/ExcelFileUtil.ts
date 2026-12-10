import xlsx from 'xlsx'
export class ExcelFileUtil
{
    //write method for excel 
    public static getExcelData(ExcelPath:string,sheetName:string)
    {
        try {
         //get workbook from file
        const workbook = xlsx.readFile(ExcelPath)
        //get sheets from workbook
        const sheet = workbook.Sheets[sheetName]
        //convert all sheet data into json format
        const jsonData = xlsx.utils.sheet_to_json(sheet)
        return jsonData
        } catch (error) {
            console.log('Unable to find Excel path')
        }
        

    }
}
