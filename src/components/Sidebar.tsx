interface SidebarProps {
  children: React.ReactNode;
}

export function Sidebar({ children }: SidebarProps) {
  return (
    <div className="flex flex-col gap-6 bg-[var(--sidebar)] border-r border-[var(--sidebar-border)] h-screen min-h-[640px] w-[280px]">
      <SidebarHeader />
      <div className="flex flex-col flex-1 px-4">
        {children}
      </div>
      <SidebarFooter />
    </div>
  );
}

function SidebarHeader() {
  return (
    <div className="flex flex-col justify-center gap-2 h-[88px] px-8 py-6 border-b border-[var(--sidebar-border)]">
      <div className="flex items-center gap-2">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0zm0 28C9.373 28 4 22.627 4 16S9.373 4 16 4s12 5.373 12 12-5.373 12-12 12z" fill="var(--primary)"/>
        </svg>
        <span className="font-[family-name:var(--font-primary)] text-[18px] font-bold leading-none text-[var(--primary)]">
          ROVER HQ
        </span>
      </div>
    </div>
  );
}

function SidebarFooter() {
  return (
    <div className="flex items-center gap-2 px-8 py-6">
      <div className="flex flex-col gap-1 flex-1">
        <span className="font-[family-name:var(--font-secondary)] text-base leading-[1.5] text-[var(--sidebar-accent-foreground)]">
          Joe Doe
        </span>
        <span className="font-[family-name:var(--font-secondary)] text-base leading-[1.5] text-[var(--sidebar-foreground)]">
          joe@acmecorp.com
        </span>
      </div>
      <span className="material-symbols-sharp text-[var(--sidebar-foreground)] text-2xl font-light">
        keyboard_arrow_down
      </span>
    </div>
  );
}

interface SidebarSectionTitleProps {
  children: React.ReactNode;
}

export function SidebarSectionTitle({ children }: SidebarSectionTitleProps) {
  return (
    <div className="flex items-center px-4 py-4 w-[248px]">
      <span className="font-[family-name:var(--font-primary)] text-sm leading-[1.143] text-[var(--sidebar-foreground)] flex-1">
        {children}
      </span>
    </div>
  );
}

interface SidebarItemProps {
  icon: string;
  children: React.ReactNode;
  active?: boolean;
}

export function SidebarItem({ icon, children, active = false }: SidebarItemProps) {
  const bgClass = active ? "bg-[var(--sidebar-accent)]" : "";
  const textColorClass = active ? "text-[var(--sidebar-accent-foreground)]" : "text-[var(--sidebar-foreground)]";

  return (
    <div className={`flex items-center gap-4 rounded-full px-4 py-3 w-full ${bgClass}`}>
      <span className={`material-symbols-sharp ${textColorClass} text-2xl font-light`}>
        {icon}
      </span>
      <span className={`font-[family-name:var(--font-secondary)] text-base leading-[1.5] flex-1 ${textColorClass}`}>
        {children}
      </span>
    </div>
  );
}
