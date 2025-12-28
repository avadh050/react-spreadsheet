import * as XLSX from 'xlsx';

/**
 * Excel sheet data structure
 */
export interface SheetData {
  name: string;
  data: any[][];
}

/**
 * Parse Excel file and extract all sheets
 * This function runs outside React render cycle for performance
 */
export function parseExcelFile(file: File): Promise<SheetData[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        if (!data) {
          reject(new Error('Failed to read file'));
          return;
        }

        // Parse workbook - handle both ArrayBuffer and binary string
        let workbook: XLSX.WorkBook;
        if (data instanceof ArrayBuffer) {
          const binaryString = new Uint8Array(data).reduce(
            (acc, byte) => acc + String.fromCharCode(byte),
            ''
          );
          workbook = XLSX.read(binaryString, { type: 'binary' });
        } else {
          workbook = XLSX.read(data, { type: 'binary' });
        }

        // Extract all sheets
        const sheets: SheetData[] = workbook.SheetNames.map((sheetName) => {
          const worksheet = workbook.Sheets[sheetName];
          // Convert sheet to JSON array (2D array)
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            header: 1,
            defval: '', // Default value for empty cells
            raw: false, // Format values as strings
          }) as any[][];

          return {
            name: sheetName,
            data: jsonData,
          };
        });

        resolve(sheets);
      } catch (error) {
        reject(error instanceof Error ? error : new Error('Failed to parse Excel file'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    // Read as ArrayBuffer (more modern approach)
    // xlsx library can handle binary string conversion
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Convert Excel row data to AG Grid row format
 * First row is treated as headers
 */
export function convertToGridData(sheetData: SheetData): {
  columnDefs: any[];
  rowData: any[];
} {
  if (!sheetData.data || sheetData.data.length === 0) {
    return {
      columnDefs: [],
      rowData: [],
    };
  }

  // First row contains headers (or we generate column letters)
  const firstRow = sheetData.data[0] || [];
  const dataRows = sheetData.data.slice(1);

  // Generate column definitions
  // If first row looks like headers (non-empty), use them
  // Otherwise, generate column letters (A, B, C, ...)
  const hasHeaders = firstRow.some((cell) => cell !== '' && cell != null);

  let columnDefs: any[];

  if (hasHeaders) {
    // Use first row as headers
    columnDefs = firstRow.map((header, index) => {
      const columnLetter = getColumnLetter(index);
      return {
        field: `col${index}`,
        headerName: header?.toString() || columnLetter,
        resizable: true,
        sortable: true,
        filter: true,
        minWidth: 100,
        flex: 1,
      };
    });
  } else {
    // Generate column letters (A, B, C, ...)
    const maxColumns = Math.max(
      firstRow.length,
      ...dataRows.map((row) => row.length)
    );

    columnDefs = Array.from({ length: maxColumns }, (_, index) => {
      const columnLetter = getColumnLetter(index);
      return {
        field: `col${index}`,
        headerName: columnLetter,
        resizable: true,
        sortable: true,
        filter: true,
        minWidth: 100,
        flex: 1,
      };
    });

    // Include first row in data if no headers
    dataRows.unshift(firstRow);
  }

  // Convert data rows to AG Grid format
  const rowData = dataRows.map((row, rowIndex) => {
    const rowObj: any = {
      // Add row number (1-indexed for display)
      rowNumber: rowIndex + 1,
    };

    // Map each cell to column field
    columnDefs.forEach((colDef, colIndex) => {
      rowObj[colDef.field] = row[colIndex] ?? '';
    });

    return rowObj;
  });

  return {
    columnDefs,
    rowData,
  };
}

/**
 * Convert column index (0-based) to Excel column letter (A, B, C, ..., Z, AA, AB, ...)
 */
function getColumnLetter(index: number): string {
  let result = '';
  index += 1; // Convert to 1-based

  while (index > 0) {
    index -= 1;
    result = String.fromCharCode(65 + (index % 26)) + result;
    index = Math.floor(index / 26);
  }

  return result;
}

