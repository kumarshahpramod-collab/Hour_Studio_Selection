import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Heart,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react';
import {
  formatINR,
  getBudgetOption,
  scoreWatches,
  ScoredWatch,
  STYLE_OPTIONS,
  UserPreferences,
  WATCH_CATALOGUE,
  WatchStyle,
} from '../data/watches';
import { WatchImage } from './WatchImage';

export type CatalogueMode = 'recommended' | 'all' | 'saved';

type SortOption = 'match' | 'price-asc' | 'price-desc';

interface CatalogueViewProps {
  mode: CatalogueMode;
  preferences: UserPreferences;
  compareIds: string[];
  wishlistIds: string[];
  initialStyleFilter?: WatchStyle | 'All';
  onModeChange: (mode: CatalogueMode) => void;
  onEditPreferences: () => void;
  onViewWatch: (watchId: string) => void;
  onToggleCompare: (watchId: string) => { added: boolean; limitReached: boolean };
  onToggleWishlist: (watchId: string) => void;
  onOpenCompare: () => void;
  onRequestAssistance: () => void;
}

export function CatalogueView({
  mode,
  preferences,
  compareIds,
  wishlistIds,
  initialStyleFilter = 'All',
  onModeChange,
  onEditPreferences,
  onViewWatch,
  onToggleCompare,
  onToggleWishlist,
  onOpenCompare,
  onRequestAssistance,
}: CatalogueViewProps) {
  const [sortBy, setSortBy] = useState<SortOption>('match');
  const [styleFilter, setStyleFilter] = useState<WatchStyle | 'All'>(
    initialStyleFilter
  );
  const [compareLimitNotice, setCompareLimitNotice] = useState(false);

  const budgetOpt = getBudgetOption(preferences.budget);

  const scoredAll = useMemo(
    () => scoreWatches(WATCH_CATALOGUE, preferences, true),
    [preferences]
  );

  const exactMatchesCount = useMemo(
    () =>
      scoredAll.filter(
        (w) => w.isExact && w.availability === 'Available at Ethos'
      ).length,
    [scoredAll]
  );

  const displayedWatches = useMemo<ScoredWatch[]>(() => {
    let list: ScoredWatch[];

    if (mode === 'recommended') {
      list = scoredAll.filter((w) => w.availability === 'Available at Ethos');
      if (exactMatchesCount > 0) {
        list = list.slice(0, 6);
      } else {
        list = list.slice(0, 3);
      }
    } else if (mode === 'saved') {
      list = scoredAll.filter((w) => wishlistIds.includes(w.id));
    } else {
      list =
        styleFilter === 'All'
          ? scoredAll
          : scoredAll.filter((w) => w.style === styleFilter);
    }

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => b.score - a.score || a.price - b.price);
  }, [mode, scoredAll, exactMatchesCount, wishlistIds, styleFilter, sortBy]);

  const handleCompareClick = (watchId: string) => {
    const res = onToggleCompare(watchId);
    if (res.limitReached) {
      setCompareLimitNotice(true);
      window.setTimeout(() => setCompareLimitNotice(false), 3200);
    } else {
      setCompareLimitNotice(false);
    }
  };

  const title =
    mode === 'recommended'
      ? 'Recommended Watches'
      : mode === 'saved'
      ? 'Saved Timepieces'
      : 'All Timepieces';

  const subtitle =
    mode === 'recommended'
      ? 'Selected based on your budget, preferred style, and occasion.'
      : mode === 'saved'
      ? 'Your shortlisted watches from the Hour Studio collection.'
      : 'Explore all 12 curated watches under ₹1,00,000 available via Ethos.';

  return (
    <div className="view-enter mx-auto max-w-6xl px-4 py-8 pb-28 sm:px-6 lg:px-8 lg:py-10">
      {/* Page Header & Controls */}
      <section className="flex flex-col gap-6 border-b border-surface-container-highest pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-xl text-sm text-on-surface-variant sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Interactive segmented control */}
          <div
            role="tablist"
            aria-label="Catalogue view"
            className="inline-flex self-start rounded-md bg-surface-container p-1 sm:self-auto"
          >
            {(
              [
                { id: 'recommended', label: 'Recommended' },
                { id: 'all', label: 'All Watches' },
                { id: 'saved', label: `Saved (${wishlistIds.length})` },
              ] as { id: CatalogueMode; label: string }[]
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onModeChange(tab.id)}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preferences Summary Strip (Recommended Mode) */}
        {mode === 'recommended' && (
          <div className="flex flex-col justify-between gap-3 rounded-md border border-surface-container-highest bg-surface-container-low px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-on-surface-variant">
                Your preferences
              </span>
              <p className="text-sm font-medium text-on-surface">
                <span className="tabular-nums">{budgetOpt.label}</span>
                <span className="mx-2 text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span>{preferences.styles.join(', ')}</span>
                <span className="mx-2 text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span>{preferences.occasions.join(', ')}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onEditPreferences}
              className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-1.5 text-xs font-semibold text-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-surface-container sm:self-auto"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Preferences</span>
            </button>
          </div>
        )}

        {/* Style Filters (All Watches Mode) & Sort */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          {mode === 'all' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', ...STYLE_OPTIONS.map((s) => s.id)] as (WatchStyle | 'All')[]).map(
                (style) => {
                  const active = styleFilter === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setStyleFilter(style)}
                      className={`min-h-[34px] rounded border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                      }`}
                    >
                      {style}
                    </button>
                  );
                }
              )}
            </div>
          ) : (
            <p className="text-xs font-medium text-on-surface-variant tabular-nums">
              {displayedWatches.length}{' '}
              {displayedWatches.length === 1 ? 'timepiece' : 'timepieces'} shown
              {mode === 'recommended' && exactMatchesCount > 0 && (
                <span>
                  {' '}
                  · {exactMatchesCount} exact{' '}
                  {exactMatchesCount === 1 ? 'match' : 'matches'}
                </span>
              )}
            </p>
          )}

          {displayedWatches.length > 1 && (
            <label className="inline-flex items-center gap-2 self-start text-xs font-medium text-on-surface-variant sm:self-auto">
              <span className="whitespace-nowrap">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[36px] rounded border border-outline-variant bg-surface-container-lowest px-3 py-1 text-xs font-semibold text-on-surface cursor-pointer focus:border-primary focus:outline-none"
              >
                <option value="match">Best Match</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          )}
        </div>
      </section>

      {/* Inline Compare Limit Notice */}
      {compareLimitNotice && (
        <div
          role="status"
          className="mt-4 rounded-md border border-warning/40 bg-warning-container px-4 py-2.5 text-sm font-medium text-on-warning-container"
        >
          You can compare up to 3 watches at a time. Remove one to add another.
        </div>
      )}

      {/* No exact match notice in Recommended mode */}
      {mode === 'recommended' && exactMatchesCount === 0 && (
        <section className="mt-6 flex flex-col gap-3 rounded-md border border-outline-variant bg-surface-container-lowest p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <SearchX
              className="mt-0.5 h-6 w-6 shrink-0 text-secondary"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold text-on-surface">
                We could not find an exact match.
              </h2>
              <p className="text-sm text-on-surface-variant">
                Showing closest available alternatives below. Broaden your
                budget or style, or ask an Ethos specialist for bespoke options.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={onEditPreferences}
              className="inline-flex min-h-[40px] items-center rounded bg-primary px-4 py-2 text-xs font-semibold text-on-primary whitespace-nowrap cursor-pointer hover:bg-primary-container"
            >
              Broaden Preferences
            </button>
            <button
              type="button"
              onClick={onRequestAssistance}
              className="inline-flex min-h-[40px] items-center rounded border border-outline-variant px-4 py-2 text-xs font-semibold text-on-surface whitespace-nowrap cursor-pointer hover:bg-surface-container-low"
            >
              Ask Specialist
            </button>
          </div>
        </section>
      )}

      {/* Empty Saved State */}
      {mode === 'saved' && displayedWatches.length === 0 ? (
        <section className="mt-10 flex flex-col items-center gap-4 rounded-md border border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
          <Heart className="h-8 w-8 text-secondary/70 stroke-[1.5]" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              No saved watches yet
            </h2>
            <p className="max-w-sm text-sm text-on-surface-variant">
              Tap the heart icon on any timepiece detail page or card to save it
              for later comparison.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onModeChange('all')}
            className="mt-1 inline-flex min-h-[44px] items-center rounded bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary cursor-pointer hover:bg-primary-container"
          >
            Explore All Watches
          </button>
        </section>
      ) : (
        <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedWatches.map((w) => {
            const isChecked = compareIds.includes(w.id);
            const isWishlisted = wishlistIds.includes(w.id);
            const isAvailable = w.availability === 'Available at Ethos';

            return (
              <article
                key={w.id}
                className="group flex flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest transition-transform duration-150 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onViewWatch(w.id)}
                  className="relative w-full text-left cursor-pointer"
                >
                  <WatchImage
                    src={w.image}
                    alt={`${w.brand} ${w.model}`}
                    className="w-full aspect-[4/3]"
                    imgClassName={`transition-transform duration-300 group-hover:scale-[1.03] ${
                      !isAvailable ? 'opacity-60' : ''
                    }`}
                  />
                </button>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-secondary truncate">
                      {w.brand} · {w.style}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(w.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${w.model} from saved`
                          : `Save ${w.model}`
                      }
                      aria-pressed={isWishlisted}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-on-surface-variant cursor-pointer transition-colors hover:bg-surface-container-low hover:text-primary"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isWishlisted
                            ? 'fill-secondary text-secondary'
                            : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Model + Price baseline */}
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onViewWatch(w.id)}
                      className="text-left text-lg font-semibold leading-snug text-on-surface cursor-pointer hover:text-primary"
                    >
                      {w.model}
                    </button>
                    <span className="shrink-0 text-base font-semibold text-primary tabular-nums">
                      {formatINR(w.price)}
                    </span>
                  </div>

                  {/* Specs metadata */}
                  <p className="text-sm text-on-surface-variant">
                    {w.movement} · {w.caseMaterial} · {w.waterResistance}
                  </p>

                  {/* Availability + Match status as clean unboxed text */}
                  <p className="mt-auto text-xs font-medium">
                    {w.isExact && isAvailable && (
                      <>
                        <span className="text-secondary">Exact match</span>
                        <span
                          className="mx-1.5 text-outline-variant"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      </>
                    )}
                    <span
                      className={
                        isAvailable ? 'text-success' : 'text-error'
                      }
                    >
                      {w.availability}
                    </span>
                  </p>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between gap-2 border-t border-surface-container pt-3">
                    <button
                      type="button"
                      onClick={() => onViewWatch(w.id)}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded bg-primary px-4 py-2 text-xs font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container"
                    >
                      View Details
                    </button>
                    <label
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded border border-outline-variant px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        !isAvailable
                          ? 'cursor-not-allowed opacity-50 text-on-surface-variant'
                          : 'cursor-pointer text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={!isAvailable}
                        onChange={() => handleCompareClick(w.id)}
                        className="h-4 w-4 rounded border-outline accent-primary"
                      />
                      <span>Compare</span>
                    </label>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Floating Compare Dock */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-30 mx-auto max-w-lg rounded-md bg-primary px-4 py-3 text-on-primary shadow-lg">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium tabular-nums">
              {compareIds.length} of 3 selected to compare
            </p>
            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-surface-container-lowest px-4 py-2 text-xs font-semibold text-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-secondary-container"
            >
              <span>Compare</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
