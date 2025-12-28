import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, GridOptions } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './ExcelGrid.css';

interface ExcelGridProps {
  columnDefs: ColDef[];
  rowData: any[];
}

/**
 * Excel Grid component using AG Grid
 * Configured for high performance with virtualization
 * Styled to look like Google Sheets
 */
export function ExcelGrid({ columnDefs, rowData }: ExcelGridProps) {
  // Memoize grid options to prevent unnecessary re-renders
  const gridOptions = useMemo<GridOptions>(() => ({
    // Enable row virtualization (only renders visible rows)
    rowBuffer: 10,
    // Enable column virtualization
    suppressColumnVirtualisation: false,
    // Performance optimizations
    suppressRowClickSelection: true,
    suppressCellFocus: false,
    // Enable row numbers (like Excel/Google Sheets)
    rowSelection: 'multiple',
    // Smooth scrolling
    suppressScrollOnNewData: true,
    // Enable column resizing
    enableRangeSelection: true,
    // Header configuration
    headerHeight: 32,
    rowHeight: 24,
    // Default column properties
    defaultColDef: {
      resizable: true,
      sortable: true,
      filter: true,
      minWidth: 100,
      flex: 1,
    },
  }), []);

  // Memoize column definitions with row number column
  const finalColumnDefs = useMemo<ColDef[]>(() => {
    // Add row number column at the start (like Excel/Google Sheets)
    const rowNumberCol: ColDef = {
      field: 'rowNumber',
      headerName: '',
      width: 50,
      minWidth: 50,
      maxWidth: 50,
      resizable: false,
      sortable: false,
      filter: false,
      pinned: 'left',
      cellStyle: {
        backgroundColor: '#f8f9fa',
        textAlign: 'center',
        fontWeight: '500',
        color: '#5f6368',
        borderRight: '1px solid #dadce0',
      },
      headerClass: 'row-number-header',
    };

    return [rowNumberCol, ...columnDefs];
  }, [columnDefs]);

  // Memoize row data to prevent unnecessary re-renders
  const memoizedRowData = useMemo(() => rowData, [rowData]);

  return (
    <div className="excel-grid-container">
      <div className="ag-theme-alpine excel-grid">
        <AgGridReact
          columnDefs={finalColumnDefs}
          rowData={memoizedRowData}
          gridOptions={gridOptions}
          // Enable virtualization (default in AG Grid)
          // Suppress unnecessary features for performance
          suppressRowVirtualisation={false}
          // Smooth scrolling
          animateRows={false}
          // Header pinned (frozen)
          pinnedTopRowData={[]}
        />
      </div>
    </div>
  );
}

