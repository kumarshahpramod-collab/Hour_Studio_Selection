import { useState } from 'react';
import { ArrowLeft, Headphones, Plus, X } from 'lucide-react';
import { formatINR, WATCH_CATALOGUE, Watch } from '../data/watches';
import { WatchImage } from './WatchImage';

interface ComparisonViewProps {
  compareIds: string[];
  onAddWatch: (watchId: string) => { added: boolean; limitReached: boolean };
  onRemoveWatch: (watchId: string) => void;
  onViewWatch: (watchId: string) => void;
  onBackToRecommendations: () => void;
  onRequestAssistance: () => void;
}

export function ComparisonView({
  compareIds,
  onAddWatch,
  onRemoveWatch,
  onViewWatch,
  onBackToRecommendations,
  onRequestAssistance,
}: ComparisonViewProps) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const items: Watch[] = compareIds
    .map((id) => WATCH_CATALOGUE.find((w) => w.id === id))
    .filter((w): w is Watch => Boolean(w));

  const availableToAdd = WATCH_CATALOGUE.filter(
    (w) => !compareIds.includes(w.id) && w.availability === 'Available at Ethos'
  );

  const rows: { label: string; getValue: (w: Watch) => string }[] = [
    { label: 'Brand', getValue: (w) => w.brand },
    { label: 'Model', getValue: (w) => w.model },
    { label: 'Price', getValue: (w) => formatINR(w.price) },
    { label: 'Style', getValue: (w) => w.style },
    { label: 'Movement', getValue: (w) => w.movement },
    { label: 'Case Material', getValue: (w) => w.caseMaterial },
    { label: 'Case Size', getValue: (w) => w.caseDiameter },
    { label: 'Crystal', getValue: (w) => w.crystal },
    { label: 'Dial Colour', getValue: (w) => w.dialColour },
    { label: 'Strap', getValue: (w) => w.strapType },
    { label: 'Water Resistance', getValue: (w) => w.waterResistance },
    { label: 'Warranty', getValue: (w) => w.shortWarranty },
    { label: 'Availability', getValue: (w) => w.availability },
  ];

  return (
    <div className="view-enter mx-auto max-w-6xl px-4 py-8 pb-28 sm:px-6 lg:px-8 lg:py-10">
      {/* Header Row */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={onBackToRecommendations}
            className="mb-1 inline-flex self-start items-center gap-1.5 text-sm font-medium text-on-surface-variant cursor-pointer hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Recommendations</span>
          </button>
          <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
            Side-by-Side Comparison
          </h1>
          <p className="text-sm text-on-surface-variant">
            Differences between selected timepieces are highlighted in warm
            bronze.
          </p>
        </div>

        {items.length < 3 && (
          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            className="inline-flex min-h-[42px] self-start items-center gap-1.5 rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-xs font-semibold text-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-surface-container-low sm:self-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{pickerOpen ? 'Close Picker' : 'Add Watch'}</span>
          </button>
        )}
      </div>

      {/* Add Watch Picker Panel */}
      {pickerOpen && items.length < 3 && (
        <section className="mb-6 rounded-md border border-outline-variant bg-surface-container-low p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-on-surface">
              Choose a timepiece to compare ({3 - items.length} slot
              {3 - items.length === 1 ? '' : 's'} left)
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="text-xs font-semibold text-secondary underline underline-offset-2 cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {availableToAdd.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  onAddWatch(w.id);
                  if (items.length + 1 >= 3) setPickerOpen(false);
                }}
                className="flex items-center justify-between gap-3 rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-left cursor-pointer transition-colors hover:border-primary"
              >
                <span className="text-sm font-medium text-on-surface truncate">
                  {w.brand} {w.model}
                </span>
                <span className="shrink-0 text-xs font-semibold text-primary tabular-nums">
                  {formatINR(w.price)}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Comparison Table */}
      {items.length === 0 ? (
        <section className="flex flex-col items-center gap-4 rounded-md border border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
          <h2 className="font-headline text-2xl font-semibold text-on-surface">
            No watches selected yet
          </h2>
          <p className="max-w-sm text-sm text-on-surface-variant">
            Add up to 3 timepieces to inspect movements, case dimensions, water
            resistance, and pricing side by side.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary cursor-pointer hover:bg-primary-container"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Watch</span>
            </button>
            <button
              type="button"
              onClick={onBackToRecommendations}
              className="inline-flex min-h-[44px] items-center rounded border border-outline-variant bg-surface-container-lowest px-5 py-2.5 text-sm font-semibold text-on-surface cursor-pointer hover:bg-surface-container-low"
            >
              Browse Recommendations
            </button>
          </div>
        </section>
      ) : (
        <section className="overflow-x-auto rounded-md border border-outline-variant bg-surface-container-lowest">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low">
                <th className="w-40 p-4 align-bottom text-xs font-semibold text-on-surface-variant">
                  Specification
                </th>
                {items.map((w) => (
                  <th key={w.id} className="min-w-[200px] p-4 align-top">
                    <div className="flex flex-col gap-3">
                      <div className="relative">
                        <WatchImage
                          src={w.image}
                          alt={`${w.brand} ${w.model}`}
                          className="w-full rounded border border-surface-container-highest aspect-[4/3]"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveWatch(w.id)}
                          aria-label={`Remove ${w.model}`}
                          className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface cursor-pointer transition-colors hover:bg-error-container hover:text-on-error-container"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onViewWatch(w.id)}
                        className="self-start text-xs font-semibold text-primary underline underline-offset-4 cursor-pointer hover:text-secondary"
                      >
                        View Product
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const values = items.map(row.getValue);
                const hasDiff = items.length > 1 && new Set(values).size > 1;
                return (
                  <tr
                    key={row.label}
                    className={`border-b border-surface-container last:border-b-0 ${
                      hasDiff ? 'bg-secondary-container/45' : ''
                    }`}
                  >
                    <td className="p-4 text-xs font-semibold text-on-surface-variant">
                      {row.label}
                    </td>
                    {values.map((val, idx) => (
                      <td
                        key={`${items[idx].id}-${row.label}`}
                        className="p-4 text-sm font-medium text-on-surface tabular-nums"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}

      {/* Footer Actions */}
      <section className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBackToRecommendations}
          className="inline-flex min-h-[48px] items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-on-surface whitespace-nowrap cursor-pointer transition-colors hover:bg-surface-container-low"
        >
          Return to Recommendations
        </button>
        <button
          type="button"
          onClick={onRequestAssistance}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container"
        >
          <Headphones className="h-4 w-4" aria-hidden="true" />
          <span>Get Buying Assistance</span>
        </button>
      </section>
    </div>
  );
}
