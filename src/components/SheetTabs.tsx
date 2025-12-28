import { SheetData } from '../utils/excelToGrid';
import './SheetTabs.css';

interface SheetTabsProps {
  sheets: SheetData[];
  currentSheetIndex: number;
  onSheetChange: (index: number) => void;
}

/**
 * Sheet tabs component (bottom navigation like Google Sheets)
 * Shows all available sheets and allows switching between them
 */
export function SheetTabs({ sheets, currentSheetIndex, onSheetChange }: SheetTabsProps) {
  if (sheets.length === 0) {
    return null;
  }

  return (
    <div className="sheet-tabs-container">
      <div className="sheet-tabs">
        {sheets.map((sheet, index) => (
          <button
            key={sheet.name}
            className={`sheet-tab ${index === currentSheetIndex ? 'active' : ''}`}
            onClick={() => onSheetChange(index)}
            type="button"
          >
            {sheet.name}
          </button>
        ))}
      </div>
    </div>
  );
}

