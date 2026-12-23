import {
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  Gift,
  Gem,
  Sun,
} from 'lucide-react';
import { OCCASION_OPTIONS, OccasionId } from '../data/watches';
import { ComponentType } from 'react';

interface OccasionStepProps {
  selectedOccasions: OccasionId[];
  onToggleOccasion: (occasion: OccasionId) => void;
  onBack: () => void;
  onShowRecommendations: () => void;
}

const OCCASION_ICONS: Record<OccasionId, ComponentType<{ className?: string }>> = {
  'Everyday wear': Sun,
  'Office and business': Briefcase,
  'Special occasions': Gem,
  'Sports and outdoor': Compass,
  Gifting: Gift,
};

export function OccasionStep({
  selectedOccasions,
  onToggleOccasion,
  onBack,
  onShowRecommendations,
}: OccasionStepProps) {
  const canContinue = selectedOccasions.length > 0;

  return (
    <div className="view-enter flex min-h-[calc(100vh-68px)] flex-col">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:py-12">
        <section className="flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
            When will you wear your watch?
          </h1>
          <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
            Pick one or more occasions so we can prioritise the right strap,
            water resistance, and dial.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          {OCCASION_OPTIONS.map((opt) => {
            const isSelected = selectedOccasions.includes(opt.id);
            const Icon = OCCASION_ICONS[opt.id];

            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleOccasion(opt.id)}
                className={`flex w-full items-center justify-between gap-4 rounded-md border p-4 text-left cursor-pointer transition-colors duration-150 sm:p-5 ${
                  isSelected
                    ? 'border-primary bg-secondary-container'
                    : 'border-outline-variant bg-surface-container-lowest hover:border-primary'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-base font-semibold text-on-surface">
                      {opt.label}
                    </span>
                    <span className="text-sm text-on-surface-variant">
                      {opt.desc}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline-variant bg-surface-container-lowest'
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
                </span>
              </button>
            );
          })}
        </section>
      </main>

      <footer className="sticky bottom-0 border-t border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-5 py-3 text-sm font-semibold text-on-surface whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-surface-container-low"
          >
            Back
          </button>
          <button
            type="button"
            onClick={onShowRecommendations}
            disabled={!canContinue}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>
              {canContinue ? 'Show Recommendations' : 'Select at least 1 occasion'}
            </span>
            {canContinue && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </footer>
    </div>
  );
}
