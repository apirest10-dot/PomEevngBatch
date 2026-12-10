import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

export class ExcelFileUtil {

    // ==========================================
    // 1. READ ALL DATA FROM EXCEL
    // ==========================================

    static async getExcelData(
        filePath: string,
        sheetName: string
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) {
            throw new Error(`Sheet ${sheetName} not found`);
        }

        const headers: string[] = [];

        sheet.getRow(1).eachCell((cell, colNumber) => {
            headers[colNumber] = String(cell.value ?? '');
        });

        const jsonData: Record<string, any>[] = [];

        sheet.eachRow((row, rowNumber) => {

            if (rowNumber === 1) return;

            const data: Record<string, any> = {};

            row.eachCell((cell, colNumber) => {
                const header = headers[colNumber];

                if (header) {
                    data[header] = cell.value;
                }
            });

            jsonData.push(data);
        });

        return jsonData;
    }

    // ==========================================
    // 2. GET TOTAL ROW COUNT
    // ==========================================

    static async getExcelRowCount(
        filePath: string,
        sheetName: string
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        return Math.max(0, sheet.actualRowCount - 1);
    }

    // ==========================================
    // 3. GET TOTAL COLUMN COUNT
    // ==========================================

    static async getExcelColumnCount(
        filePath: string,
        sheetName: string
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        return sheet.columnCount;
    }

    // ==========================================
    // 4. GET PARTICULAR CELL DATA
    // ==========================================

    static async getExcelCellData(
        filePath: string,
        sheetName: string,
        cellAddress: string
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        return sheet.getCell(cellAddress).value;
    }

    // ==========================================
    // 5. GET ALL WORKSHEET NAMES
    // ==========================================

    static async getExcelSheetNames(filePath: string) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        return workbook.worksheets.map(sheet => sheet.name);
    }

    // ==========================================
    // 6. WRITE DATA INTO A CELL
    // ==========================================

    static async setExcelCellData(
        filePath: string,
        sheetName: string,
        cellAddress: string,
        value: string | number
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        sheet.getCell(cellAddress).value = value;

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 7. ADD NEW ROW
    // ==========================================

    static async addExcelRow(
        filePath: string,
        sheetName: string,
        rowData: any[]
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        sheet.addRow(rowData);

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 8. UPDATE EXISTING ROW
    // ==========================================

    static async updateExcelRow(
        filePath: string,
        sheetName: string,
        rowNumber: number,
        rowData: any[]
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        if (rowNumber < 2 || rowNumber > sheet.rowCount) {
            throw new Error('Invalid row number');
        }

        sheet.getRow(rowNumber).values = rowData;

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 9. DELETE EXISTING ROW
    // ==========================================

    static async deleteExcelRow(
        filePath: string,
        sheetName: string,
        rowNumber: number
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        if (rowNumber < 2 || rowNumber > sheet.rowCount) {
            throw new Error('Invalid row number');
        }

        sheet.spliceRows(rowNumber, 1);

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 10. CREATE NEW EXCEL FILE
    // ==========================================

    static async createExcelFile(
        filePath: string,
        sheetName: string,
        headers: string[],
        data: any[][]
    ) {
        const workbook = new ExcelJS.Workbook();

        const sheet = workbook.addWorksheet(sheetName);

        sheet.addRow(headers);

        data.forEach(row => sheet.addRow(row));

        const directory = path.dirname(filePath);

        fs.mkdirSync(directory, { recursive: true });

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 11. SEARCH DATA BY COLUMN VALUE
    // ==========================================

    static async searchExcelData(
        filePath: string,
        sheetName: string,
        columnName: string,
        searchValue: any
    ) {
        const data = await this.getExcelData(filePath, sheetName);

        return data.filter(
            row => String(row[columnName]) === String(searchValue)
        );
    }

    // ==========================================
    // 12. WRITE TEST RESULT WITH COLOUR
    // ==========================================

    static async writeTestResult(
        filePath: string,
        sheetName: string,
        testName: string,
        status: string
    ) {
        const workbook = new ExcelJS.Workbook();

        if (fs.existsSync(filePath)) {
            await workbook.xlsx.readFile(filePath);
        }

        let sheet = workbook.getWorksheet(sheetName);

        if (!sheet) {
            sheet = workbook.addWorksheet(sheetName);

            sheet.columns = [
                { header: 'Test Name', key: 'testName', width: 35 },
                { header: 'Status', key: 'status', width: 20 }
            ];
        }

        const result = status.toUpperCase();

        if (!['PASS', 'FAIL'].includes(result)) {
            throw new Error('Status must be PASS or FAIL');
        }

        const row = sheet.addRow({
            testName,
            status: result
        });

        const statusCell = row.getCell(2);

        statusCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: {
                argb: result === 'PASS' ? 'FF00B050' : 'FFFF0000'
            }
        };

        statusCell.font = {
            bold: true,
            color: { argb: 'FFFFFFFF' }
        };

        await fs.promises.mkdir(path.dirname(filePath), {
            recursive: true
        });

        await workbook.xlsx.writeFile(filePath);
    }

    // ==========================================
    // 13. FIND ROW NUMBER BY COLUMN VALUE
    // ==========================================

    static async findExcelRow(
        filePath: string,
        sheetName: string,
        columnNumber: number,
        searchValue: any
    ) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);

        const sheet = workbook.getWorksheet(sheetName);

        if (!sheet) throw new Error('Sheet not found');

        let foundRow = -1;

        sheet.eachRow((row, rowNumber) => {
            if (rowNumber > 1 &&
                String(row.getCell(columnNumber).value) === String(searchValue)) {
                foundRow = rowNumber;
            }
        });

        return foundRow;
    }
}
