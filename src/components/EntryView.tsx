import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, STYLE_OPTIONS, WatchStyle } from '../data/watches';
import { WatchImage } from './WatchImage';

interface EntryViewProps {
  onStartFinder: () => void;
  onExploreAll: () => void;
  onSelectStylePreview: (style: WatchStyle) => void;
}

export function EntryView({
  onStartFinder,
  onExploreAll,
  onSelectStylePreview,
}: EntryViewProps) {
  const featuredStyles = STYLE_OPTIONS.slice(0, 3);

  return (
    <div className="view-enter mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="order-2 flex flex-col justify-center gap-6 lg:order-1 lg:col-span-5">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-wide text-secondary">
              By Ethos · Watch Finder · Under ₹1,00,000
            </p>
            <h1 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-on-surface sm:text-4xl lg:text-5xl text-balance">
              Find the watch that feels like you.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-on-surface-variant">
              Tell us a little about what you are looking for. We will help you
              choose the right timepiece from our curated Ethos collection.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onStartFinder}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-primary-container"
            >
              <span>Find My Watch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreAll}
              className="inline-flex min-h-[48px] items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-on-surface whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-surface-container-low"
            >
              Explore All Watches
            </button>
          </div>
        </div>

        {/* Right Hero Image Column */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <WatchImage
            src={HERO_IMAGE}
            alt="Curated stainless steel automatic wristwatch on warm travertine stone"
            className="h-full w-full rounded-lg border border-outline-variant aspect-[4/3] lg:min-h-[420px]"
          />
        </div>
      </section>

      {/* Ethos Trust Strip */}
      <section className="mt-10 grid grid-cols-3 gap-4 border-y border-surface-container-highest py-6 text-center sm:gap-8 lg:mt-14">
        <div className="flex flex-col gap-1">
          <span className="text-lg font-semibold text-primary tabular-nums sm:text-xl">
            100%
          </span>
          <span className="text-xs text-on-surface-variant sm:text-sm">
            Authentic
          </span>
        </div>
        <div className="flex flex-col gap-1 border-x border-surface-container-highest px-2">
          <span className="text-lg font-semibold text-primary tabular-nums sm:text-xl">
            14 Brands
          </span>
          <span className="text-xs text-on-surface-variant sm:text-sm">
            Official Warranty
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-lg font-semibold text-primary tabular-nums sm:text-xl">
            3 Steps
          </span>
          <span className="text-xs text-on-surface-variant sm:text-sm">
            Under 1 Min
          </span>
        </div>
      </section>

      {/* Curated Aesthetic Preview */}
      <section className="mt-12 lg:mt-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl font-semibold text-on-surface">
              Browse by aesthetic
            </h2>
            <p className="text-sm text-on-surface-variant">
              Explore signature watch styles available through Ethos boutiques.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreAll}
            className="text-sm font-medium text-primary underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer hover:text-secondary"
          >
            View all 12
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {featuredStyles.map((style) => (
            <button
              key={style.id}
              type="button"
              onClick={() => onSelectStylePreview(style.id)}
              className="group flex flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest text-left cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
            >
              <WatchImage
                src={style.image}
                alt={`${style.label} watch style`}
                className="w-full aspect-[4/3]"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="flex flex-col gap-0.5 p-4">
                <span className="text-base font-semibold text-on-surface">
                  {style.label}
                </span>
                <span className="text-xs text-on-surface-variant">
                  {style.sub}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
