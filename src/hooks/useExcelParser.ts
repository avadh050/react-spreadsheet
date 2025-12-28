import { useState, useCallback, useMemo } from 'react';
import { parseExcelFile, convertToGridData, SheetData } from '../utils/excelToGrid';

/**
 * Hook for parsing Excel files and managing sheet data
 * Optimized to parse outside render cycle and memoize results
 * Only uses the first sheet from the Excel file
 */
export function useExcelParser() {
  const [sheetData, setSheetData] = useState<SheetData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Parse uploaded Excel file
   * Runs outside React render cycle for performance
   * Only uses the first sheet
   */
  const parseFile = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate file type
      const validTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
        'application/vnd.ms-excel', // .xls
      ];

      if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls)$/i)) {
        throw new Error('Invalid file type. Please upload a .xlsx or .xls file.');
      }

      // Parse Excel file (runs outside render)
      const parsedSheets = await parseExcelFile(file);

      if (parsedSheets.length === 0) {
        throw new Error('No sheets found in the Excel file.');
      }

      // Only use the first sheet
      setSheetData(parsedSheets[0]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to parse Excel file';
      setError(errorMessage);
      setSheetData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Get grid configuration for the sheet
   * Memoized to prevent unnecessary recalculations
   */
  const gridConfig = useMemo(() => {
    if (!sheetData) {
      return {
        columnDefs: [],
        rowData: [],
      };
    }

    return convertToGridData(sheetData);
  }, [sheetData]);

  /**
   * Clear all data (cleanup on new file upload)
   */
  const clearData = useCallback(() => {
    setSheetData(null);
    setError(null);
  }, []);

  return {
    gridConfig,
    isLoading,
    error,
    parseFile,
    clearData,
    hasData: sheetData !== null && gridConfig.rowData.length > 0,
  };
}

