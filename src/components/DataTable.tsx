import { Button } from './Button';

interface DataTableProps {
  children: React.ReactNode;
  searchPlaceholder?: string;
  exportLabel?: string;
  footerText?: string;
}

export function DataTable({ children, searchPlaceholder = "Search…", exportLabel = "Export", footerText }: DataTableProps) {
  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1.5 w-[274px]">
          <div className="flex items-center gap-2 h-10 px-4 rounded-full bg-[var(--background)] border border-[var(--input)]">
            <span className="font-[family-name:var(--font-secondary)] text-sm leading-[1.429] text-[var(--muted-foreground)]">
              {searchPlaceholder}
            </span>
          </div>
        </div>
        <Button variant="outline">
          <span className="material-symbols-sharp text-xl font-light">add</span>
          {exportLabel}
        </Button>
      </div>
      <div className="flex flex-col flex-1 overflow-auto">
        {children}
      </div>
      {footerText && (
        <div className="flex items-center justify-between py-3">
          <span className="font-[family-name:var(--font-secondary)] text-sm leading-[1.429] text-[var(--muted-foreground)]">
            {footerText}
          </span>
        </div>
      )}
    </div>
  );
}

interface TableRowProps {
  children: React.ReactNode;
  isHeader?: boolean;
}

export function TableRow({ children, isHeader = false }: TableRowProps) {
  return (
    <div className="flex items-center border-b border-[var(--border)] min-h-[44px]">
      {children}
    </div>
  );
}

interface TableCellProps {
  children: React.ReactNode;
  width?: string | number;
  className?: string;
}

export function TableCell({ children, width, className = '' }: TableCellProps) {
  const widthClass = typeof width === 'number' ? `w-[${width}px]` : width === 'fill' ? 'flex-1' : '';

  return (
    <div className={`flex items-center gap-2 px-3 py-3 border-r border-[var(--border)] last:border-r-0 ${widthClass} ${className}`}>
      {children}
    </div>
  );
}

interface TableColumnHeaderProps {
  children: React.ReactNode;
  width?: string | number;
}

export function TableColumnHeader({ children, width }: TableColumnHeaderProps) {
  const widthClass = typeof width === 'number' ? `w-[${width}px]` : width === 'fill' ? 'flex-1' : '';

  return (
    <div className={`flex items-center gap-2 px-3 py-3 border-b border-[var(--border)] ${widthClass}`}>
      <span className="font-[family-name:var(--font-primary)] text-sm leading-[1.429] text-[var(--muted-foreground)] flex-1">
        {children}
      </span>
    </div>
  );
}
