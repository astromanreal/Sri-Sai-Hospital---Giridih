import { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { PageRoute, HOSPITAL_INFO } from '../data/hospitalData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
];

export function Header({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenBooking,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/92 dark:bg-[#0B1218]/92 backdrop-blur-md theme-surface">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          aria-label="Sri Sai Hospital - Go to home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 7.5V16.5M7.5 12H16.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-serif text-[18px] font-medium tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-[#0F5C66] dark:group-hover:text-[#4AB3BF] transition-colors">
            {HOSPITAL_INFO.shortName}
          </span>
        </button>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0F5C66] dark:text-[#4AB3BF]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0F5C66] dark:bg-[#4AB3BF]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Book Visit action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121C26] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#0F5C66] px-4 text-xs sm:text-[13px] font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#121C26] text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1218] px-4 py-4">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F5C66]/10 text-[#0F5C66] dark:bg-[#4AB3BF]/15 dark:text-[#4AB3BF]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span>24-Hour Desk</span>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="font-mono font-medium tabular-nums text-[#0F5C66] dark:text-[#4AB3BF] underline"
            >
              {HOSPITAL_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
