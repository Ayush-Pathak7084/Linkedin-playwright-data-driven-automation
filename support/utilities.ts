import * as XLSX from 'xlsx';

export interface CandidateData {
    ImageLocation: string;
    CandidateName: string;
    Title: string;
    Text: string;
    HashtagsWithWritings: string;
    ResumeLocation: string;
}

export interface GroupData {
    GroupNames: string;
}

interface FilterData {
    jobTitle: string;
    State: string;
}


export class ExcelUtils {
    /**
     * Fetches candidate data from the second sheet of an Excel file.
     * @param excelFilePath Path to the Excel file.
     * @returns Array of candidate data objects.
     */
    static getCandidateData(excelFilePath: string): CandidateData[] {
        const workbook = XLSX.readFile(excelFilePath);
        const sheetName = workbook.SheetNames[1];
        const sheet = XLSX.utils.sheet_to_json<CandidateData>(workbook.Sheets[sheetName]);

        if (
            !sheet.every(
                row =>
                    row.CandidateName &&
                    row.Title &&
                    row.Text &&
                    row.HashtagsWithWritings &&
                    row.ResumeLocation &&
                    row.ImageLocation 
            )
        ) {
            throw new Error("Missing required fields in the candidates sheet of the Excel file.");
        }

        return sheet;
    }

    /**
     * Fetches group data from the first sheet of an Excel file.
     * @param excelFilePath Path to the Excel file.
     * @returns Array of group data objects.
     */
    static getGroupData(excelFilePath: string): GroupData[] {
        const workbook = XLSX.readFile(excelFilePath);
        const sheetName = workbook.SheetNames[0]; // First sheet for group data
        const sheet = XLSX.utils.sheet_to_json<GroupData>(workbook.Sheets[sheetName]);

        if (!sheet.every(row => row.GroupNames)) {
            throw new Error("Missing 'GroupName' in the groups sheet of the Excel file.");
        }

        return sheet;
    }

    static getFilterData(excelFilePath: string): FilterData[] {
        const workbook = XLSX.readFile(excelFilePath);
        const sheetName = workbook.SheetNames[2]; // Third sheet for filter data
        const sheet = XLSX.utils.sheet_to_json<FilterData>(workbook.Sheets[sheetName]);
    
        console.log(sheet);  // Log sheet data to inspect its structure
    
        if (!sheet.every(row => row.jobTitle && row.State)) {
            throw new Error("Missing 'jobTitle' or 'State' in the filter sheet of the Excel file.");
        }
    
        return sheet;
    }
    
}
