import { useCallback } from 'react';
import { FileUploader } from './components/FileUploader';
import { ExcelGrid } from './components/ExcelGrid';
import { useExcelParser } from './hooks/useExcelParser';
import './App.css';

/**
 * Main App component
 * Orchestrates file upload, Excel parsing, and grid rendering
 * Optimized for performance with memoization and efficient state management
 */
function App() {
  const {
    gridConfig,
    isLoading,
    error,
    parseFile,
    clearData,
    hasData,
  } = useExcelParser();

  // Handle file selection
  const handleFileSelect = useCallback(
    (file: File) => {
      // Clear previous data to free memory
      clearData();
      // Parse new file
      parseFile(file);
    },
    [parseFile, clearData]
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Excel Viewer</h1>
        <p className="subtitle">Google Sheets Style</p>
      </header>

      <main className="app-main">
        {!hasData ? (
          <FileUploader
            onFileSelect={handleFileSelect}
            isLoading={isLoading}
            error={error}
          />
        ) : (
          <>
            <div className="toolbar">
              <button
                className="upload-new-btn"
                onClick={() => {
                  clearData();
                }}
                type="button"
              >
                Upload New File
              </button>
            </div>
            <ExcelGrid
              columnDefs={gridConfig.columnDefs}
              rowData={gridConfig.rowData}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;

