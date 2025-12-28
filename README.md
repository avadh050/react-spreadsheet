# Excel Viewer - Google Sheets Style

A high-performance Excel viewer web application built with React, TypeScript, and AG Grid. This app provides a Google Sheets-like experience for viewing Excel files in the browser.

## 🚀 Features

- **Excel File Upload**: Support for `.xlsx` and `.xls` files
- **Multiple Sheet Support**: Navigate between sheets using tabs (like Google Sheets)
- **Spreadsheet-like UI**:
  - Row numbers (1, 2, 3...)
  - Column letters (A, B, C...)
  - Resizable columns
  - Frozen header row
  - Smooth scrolling
- **High Performance**:
  - Row and column virtualization (only renders visible cells)
  - Efficient Excel parsing outside React render cycle
  - Memoized column definitions and row data
  - Optimized for large files (10k-100k rows)

## 🛠️ Tech Stack

- **React 18**: Latest React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **AG Grid Community**: High-performance grid with virtualization
- **xlsx**: Excel file parsing library
- **pnpm**: Fast, disk space efficient package manager

## 📦 Installation

```bash
# Install dependencies
pnpm install
```

## 🏃 Development

```bash
# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

```bash
# Build for production
pnpm build
```

## 📁 Project Structure

```
src/
 ├─ components/
 │   ├─ FileUploader.tsx      # File upload with drag-and-drop
 │   ├─ FileUploader.css
 │   ├─ SheetTabs.tsx         # Sheet navigation tabs
 │   ├─ SheetTabs.css
 │   ├─ ExcelGrid.tsx         # AG Grid component
 │   └─ ExcelGrid.css
 ├─ hooks/
 │   └─ useExcelParser.ts     # Excel parsing hook with memoization
 ├─ utils/
 │   └─ excelToGrid.ts        # Excel to AG Grid conversion utilities
 ├─ App.tsx                   # Main app component
 ├─ App.css
 ├─ main.tsx                  # Entry point
 └─ index.css
```

## ⚡ Performance Optimizations

### 1. **Virtualization**
- AG Grid automatically virtualizes rows and columns
- Only visible cells are rendered in the DOM
- Handles large datasets (100k+ rows) efficiently

### 2. **Memoization**
- `useMemo` for column definitions (prevents recalculation on every render)
- `useMemo` for row data (prevents unnecessary re-renders)
- `useCallback` for event handlers

### 3. **Excel Parsing**
- Parsing happens outside React render cycle (async)
- File reading uses FileReader API
- Data conversion happens once per file upload
- Memory cleanup on new file upload

### 4. **State Management**
- Minimal state updates
- Sheet switching only updates current index (not full data)
- Grid re-renders only when sheet changes

## 🎨 AG Grid Configuration

The grid is configured with:

- **Row Virtualization**: Enabled by default (renders ~10 rows above/below viewport)
- **Column Virtualization**: Enabled for horizontal scrolling
- **Row Numbers**: Pinned left column showing row numbers
- **Resizable Columns**: All columns can be resized
- **Frozen Headers**: Header row stays visible while scrolling
- **Smooth Scrolling**: Optimized scroll performance

## 🧪 Usage

1. **Upload Excel File**:
   - Click the upload area or drag and drop a `.xlsx` or `.xls` file
   - The file will be parsed automatically

2. **Navigate Sheets**:
   - Use the sheet tabs at the bottom to switch between sheets
   - Active sheet is highlighted in blue

3. **Interact with Grid**:
   - Scroll vertically and horizontally
   - Resize columns by dragging column borders
   - Sort columns by clicking headers
   - Filter data using header filters

## 🔧 Customization

### Styling
The app uses Google Sheets-inspired styling. Modify CSS files in:
- `src/App.css` - Main app layout
- `src/components/ExcelGrid.css` - Grid styling
- `src/components/FileUploader.css` - Upload area styling
- `src/components/SheetTabs.css` - Tab styling

### Grid Configuration
Modify `gridOptions` in `src/components/ExcelGrid.tsx` to customize:
- Row height
- Header height
- Column defaults
- Selection behavior
- And more...

## 📝 Notes

- The app uses AG Grid Community Edition (free)
- Excel parsing supports both `.xlsx` and `.xls` formats
- Large files may take a few seconds to parse (progress indicator shown)
- All data is processed in the browser (no server required)

## 🚧 Future Enhancements

Potential features to add:
- Cell editing
- Copy/paste functionality
- Keyboard navigation
- Web Worker for Excel parsing (for even better performance)
- Dark mode
- Export to Excel
- Formula support

## 📄 License

MIT

