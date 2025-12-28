# Setup Instructions

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## Project Structure Explanation

### Components

1. **FileUploader.tsx**
   - Handles file upload with drag-and-drop support
   - Shows loading state during parsing
   - Displays error messages for invalid files
   - Clean, minimal UI inspired by Google Sheets

2. **ExcelGrid.tsx**
   - Main grid component using AG Grid
   - Configured with virtualization for performance
   - Includes row numbers column (pinned left)
   - Styled to match Google Sheets appearance

3. **SheetTabs.tsx**
   - Bottom navigation tabs for sheet switching
   - Similar to Google Sheets sheet tabs
   - Highlights active sheet

### Hooks

**useExcelParser.ts**
- Custom hook for Excel file parsing
- Manages sheet data and current sheet index
- Memoizes grid configuration to prevent unnecessary recalculations
- Handles loading and error states

### Utils

**excelToGrid.ts**
- `parseExcelFile()`: Parses Excel file using xlsx library
  - Runs outside React render cycle (async)
  - Returns array of sheet data
- `convertToGridData()`: Converts Excel sheet data to AG Grid format
  - Generates column definitions (with headers or column letters)
  - Converts rows to AG Grid row objects
  - Handles empty cells gracefully

## AG Grid Configuration

The grid is configured with the following performance optimizations:

1. **Virtualization**
   - Row virtualization: Only renders visible rows + buffer
   - Column virtualization: Only renders visible columns
   - Handles 100k+ rows efficiently

2. **Memoization**
   - Column definitions memoized with `useMemo`
   - Row data memoized to prevent unnecessary re-renders
   - Grid options memoized

3. **Performance Settings**
   - `rowBuffer: 10` - Renders 10 extra rows above/below viewport
   - `suppressScrollOnNewData: true` - Prevents scroll jump on data updates
   - `animateRows: false` - Disables animations for better performance

4. **Row Numbers Column**
   - Pinned left column showing row numbers (1, 2, 3...)
   - Fixed width (50px), non-resizable
   - Styled to match Google Sheets

## Performance Techniques Used

### 1. Excel Parsing Outside Render Cycle
- File reading happens asynchronously
- Parsing uses FileReader API (non-blocking)
- Data conversion happens once per file upload

### 2. Memoization Strategy
- `useMemo` for column definitions (only recalculates when sheet changes)
- `useMemo` for row data (prevents re-renders on unrelated state changes)
- `useCallback` for event handlers (stable references)

### 3. State Management
- Minimal state updates
- Sheet switching only updates index (not full data)
- Grid re-renders only when necessary

### 4. Memory Management
- `clearData()` function cleans up previous file data
- No global state for large datasets
- Data stored in component state (cleaned up on unmount)

## Styling Approach

The app uses Google Sheets-inspired styling:

- **Colors**: Google's Material Design palette
  - Primary: `#1a73e8` (Google Blue)
  - Background: `#ffffff` (White)
  - Borders: `#dadce0` (Light Gray)
  - Text: `#202124` (Dark Gray)

- **Typography**: Google Sans font family
- **Spacing**: Consistent 8px grid system
- **Components**: Clean, minimal design with subtle shadows

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires ES2020 support
- FileReader API for file parsing
- AG Grid supports all modern browsers

## Known Limitations

1. **File Size**: Very large files (>100MB) may take time to parse
   - Consider Web Worker implementation for better UX
   
2. **Memory**: Large files consume browser memory
   - Current implementation handles up to ~100k rows efficiently
   
3. **Features**: Read-only viewer (no editing)
   - Can be extended with AG Grid's editing features

## Future Enhancements

1. **Web Worker**: Move Excel parsing to Web Worker
   - Prevents UI blocking on large files
   - Better user experience

2. **Cell Editing**: Enable inline cell editing
   - Use AG Grid's cell editing features
   - Save changes back to Excel format

3. **Keyboard Navigation**: Excel-like keyboard shortcuts
   - Arrow keys, Tab, Enter navigation
   - Copy/paste support

4. **Dark Mode**: Theme switching
   - Toggle between light and dark themes

5. **Export**: Export modified data back to Excel
   - Use xlsx library's write functions

