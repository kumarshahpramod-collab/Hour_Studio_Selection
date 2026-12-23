import { ArrowRight, Check } from 'lucide-react';
import { STYLE_OPTIONS, WatchStyle } from '../data/watches';
import { WatchImage } from './WatchImage';

interface StyleStepProps {
  selectedStyles: WatchStyle[];
  onToggleStyle: (style: WatchStyle) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function StyleStep({
  selectedStyles,
  onToggleStyle,
  onBack,
  onContinue,
}: StyleStepProps) {
  const canContinue = selectedStyles.length > 0;

  return (
    <div className="view-enter flex min-h-[calc(100vh-68px)] flex-col">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:py-12">
        <section className="flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
            What style do you prefer?
          </h1>
          <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
            Select one or more styles that match your wrist aesthetic.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {STYLE_OPTIONS.map((opt, idx) => {
            const isSelected = selectedStyles.includes(opt.id);
            const isWideCard = idx === 4;

            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleStyle(opt.id)}
                className={`group flex flex-col overflow-hidden rounded-md border text-left cursor-pointer transition-colors duration-150 ${
                  isWideCard ? 'col-span-2 md:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-primary bg-secondary-container'
                    : 'border-outline-variant bg-surface-container-lowest hover:border-primary'
                }`}
              >
                <div className="relative w-full">
                  <WatchImage
                    src={opt.image}
                    alt={`${opt.label} watch style`}
                    className={`w-full ${
                      isWideCard
                        ? 'aspect-[16/9] md:aspect-[16/8]'
                        : 'aspect-[4/3]'
                    }`}
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant bg-surface-container-lowest/95'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />}
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 p-3.5 sm:p-4">
                  <span className="text-base font-semibold text-on-surface">
                    {opt.label}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {opt.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      <footer className="sticky bottom-0 border-t border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-5 py-3 text-sm font-semibold text-on-surface whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-surface-container-low"
          >
            Back
          </button>
          <button
            type="button"
            onClick={onContinue}
            disabled={!canContinue}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>
              {canContinue ? 'Continue' : 'Select at least 1 style'}
            </span>
            {canContinue && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </footer>
    </div>
  );
}
