import { ArrowLeft, Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppView =
  | 'entry'
  | 'budget'
  | 'style'
  | 'occasion'
  | 'recommended'
  | 'all'
  | 'saved'
  | 'details'
  | 'compare'
  | 'assist'
  | 'confirmation';

interface MainHeaderProps {
  currentView: AppView;
  compareCount: number;
  wishlistCount: number;
  onNavigate: (view: AppView) => void;
}

export function MainHeader({
  currentView,
  compareCount,
  wishlistCount,
  onNavigate,
}: MainHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { label: string; view: AppView; active: boolean }[] = [
    {
      label: 'Watch Finder',
      view: 'entry',
      active: currentView === 'entry' || currentView === 'recommended',
    },
    {
      label: 'All Watches',
      view: 'all',
      active: currentView === 'all',
    },
    {
      label: compareCount > 0 ? `Compare (${compareCount})` : 'Compare',
      view: 'compare',
      active: currentView === 'compare',
    },
    {
      label: wishlistCount > 0 ? `Saved (${wishlistCount})` : 'Saved',
      view: 'saved',
      active: currentView === 'saved',
    },
  ];

  const handleGo = (view: AppView) => {
    setMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-surface-container bg-surface-container-lowest/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleGo('entry')}
          className="font-headline text-xl font-semibold tracking-tight text-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Hour Studio
        </button>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => handleGo(item.view)}
              className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                item.active
                  ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-secondary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleGo('assist')}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] rounded bg-primary px-4 py-2 text-xs font-semibold tracking-wide text-on-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-primary-container"
          >
            Ask Specialist
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline-variant text-on-surface md:hidden cursor-pointer hover:bg-surface-container-low"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {menuOpen && (
        <div className="border-t border-surface-container bg-surface-container-lowest px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => handleGo(item.view)}
                className={`flex min-h-[44px] items-center rounded px-3 text-left text-sm font-medium ${
                  item.active
                    ? 'bg-secondary-container/60 text-primary'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleGo('assist')}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded bg-primary px-4 text-sm font-semibold text-on-primary"
            >
              Ask Specialist
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

interface StepHeaderProps {
  step: 1 | 2 | 3;
  onBack: () => void;
  onHome: () => void;
  backLabel: string;
}

export function StepHeader({ step, onBack, onHome, backLabel }: StepHeaderProps) {
  const widthMap: Record<1 | 2 | 3, string> = {
    1: 'w-1/3',
    2: 'w-2/3',
    3: 'w-full',
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface cursor-pointer transition-colors duration-150 hover:bg-surface-container-low"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-xs font-medium text-on-surface-variant tabular-nums">
            Step {step} of 3
          </span>
          <button
            type="button"
            onClick={onHome}
            className="font-headline text-sm font-semibold text-primary cursor-pointer"
          >
            Hour Studio
          </button>
        </div>

        <button
          type="button"
          onClick={onHome}
          className="inline-flex min-h-[40px] items-center px-2 text-xs font-medium text-on-surface-variant whitespace-nowrap shrink-0 cursor-pointer hover:text-primary"
        >
          Exit
        </button>
      </div>

      {/* Hairline progress bar */}
      <div className="h-1 w-full bg-surface-container">
        <div
          className={`h-1 bg-secondary transition-all duration-300 ${widthMap[step]}`}
        />
      </div>
    </header>
  );
}
