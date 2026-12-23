import {
  ArrowLeft,
  Headphones,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import { formatINR, WATCH_CATALOGUE, Watch } from '../data/watches';
import { WatchImage } from './WatchImage';

interface ProductDetailsViewProps {
  watch: Watch;
  isWishlisted: boolean;
  isCompared: boolean;
  onBack: () => void;
  onToggleWishlist: (watchId: string) => void;
  onToggleCompare: (watchId: string) => { added: boolean; limitReached: boolean };
  onBuyNow: (watchId: string) => void;
  onGetAssistance: (watchId: string) => void;
  onSelectWatch: (watchId: string) => void;
  onViewSimilar: () => void;
}

export function ProductDetailsView({
  watch,
  isWishlisted,
  isCompared,
  onBack,
  onToggleWishlist,
  onToggleCompare,
  onBuyNow,
  onGetAssistance,
  onSelectWatch,
  onViewSimilar,
}: ProductDetailsViewProps) {
  const isAvailable = watch.availability === 'Available at Ethos';

  const specs: [string, string][] = [
    ['Reference', watch.reference],
    ['Movement', watch.movement],
    ['Calibre', watch.calibre],
    ['Case Material', watch.caseMaterial],
    ['Case Diameter', watch.caseDiameter],
    ['Crystal', watch.crystal],
    ['Dial Colour', watch.dialColour],
    ['Strap Type', watch.strapType],
    ['Water Resistance', watch.waterResistance],
  ];

  const related = WATCH_CATALOGUE.filter(
    (w) =>
      w.id !== watch.id &&
      w.availability === 'Available at Ethos' &&
      (w.style === watch.style || Math.abs(w.price - watch.price) <= 25000)
  ).slice(0, 3);

  return (
    <div className="view-enter mx-auto max-w-6xl px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10 lg:pb-16">
      {/* Contextual Back Row */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-on-surface-variant cursor-pointer transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Watches</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(watch.id)}
          aria-pressed={isWishlisted}
          className="inline-flex min-h-[40px] items-center gap-2 rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2 text-xs font-semibold text-on-surface whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-surface-container-low"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? 'fill-secondary text-secondary' : ''
            }`}
            aria-hidden="true"
          />
          <span>{isWishlisted ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      {/* Main 2-column PDP Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Image Gallery */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <WatchImage
              src={watch.image}
              alt={`${watch.brand} ${watch.model}`}
              className="w-full rounded-lg border border-outline-variant aspect-[4/3]"
              imgClassName={!isAvailable ? 'opacity-65' : ''}
            />
          </div>
        </div>

        {/* Right Purchase & Specs Column */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <section className="flex flex-col gap-2">
            <p className="text-xs font-medium text-secondary">
              {watch.brand} · {watch.style} ·{' '}
              <span
                className={isAvailable ? 'text-success' : 'text-error'}
              >
                {watch.availability}
              </span>
            </p>
            <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
              {watch.model}
            </h1>
            <p className="flex flex-wrap items-baseline gap-2 pt-1 text-2xl font-semibold text-primary tabular-nums">
              <span>{formatINR(watch.price)}</span>
              <span className="text-xs font-normal text-on-surface-variant">
                Incl. of all taxes
              </span>
            </p>
          </section>

          {!isAvailable && (
            <section className="flex flex-col gap-3 rounded-md border border-error bg-error-container p-4">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-on-error-container">
                  This timepiece is currently unavailable.
                </p>
                <p className="text-sm text-on-error-container">
                  Purchase is paused for this model. Explore a similar available
                  watch or ask an Ethos specialist about restock timing.
                </p>
              </div>
              <button
                type="button"
                onClick={onViewSimilar}
                className="self-start inline-flex min-h-[40px] items-center rounded bg-primary px-4 py-2 text-xs font-semibold text-on-primary cursor-pointer hover:bg-primary-container"
              >
                View Similar Watches
              </button>
            </section>
          )}

          <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
            {watch.description}
          </p>

          {/* Desktop Action Buttons */}
          <section className="hidden sm:flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!isAvailable}
              onClick={() => onBuyNow(watch.id)}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-45"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => onGetAssistance(watch.id)}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container-lowest px-5 py-3 text-sm font-semibold text-on-surface whitespace-nowrap cursor-pointer transition-colors hover:bg-surface-container-low"
            >
              <Headphones className="h-4 w-4" aria-hidden="true" />
              <span>Get Assistance</span>
            </button>
          </section>

          {/* Compare inline toggle */}
          {isAvailable && (
            <label className="inline-flex self-start items-center gap-2.5 text-sm font-medium text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(watch.id)}
                className="h-4 w-4 rounded border-outline accent-primary"
              />
              <span>Include in side-by-side comparison</span>
            </label>
          )}

          {/* Key Highlights */}
          <section className="flex flex-col gap-2 border-t border-surface-container-highest pt-5">
            <h2 className="text-sm font-semibold text-on-surface">
              Notable details
            </h2>
            <ul className="flex flex-col gap-1.5 text-sm text-on-surface-variant">
              {watch.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Specifications Table */}
          <section className="rounded-md border border-outline-variant bg-surface-container-lowest p-5">
            <h2 className="mb-3 text-base font-semibold text-on-surface">
              Key Specifications
            </h2>
            <dl className="divide-y divide-surface-container">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-2.5"
                >
                  <dt className="text-sm text-on-surface-variant">{label}</dt>
                  <dd className="text-right text-sm font-medium text-on-surface tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Warranty & Authenticity */}
          <section className="flex items-start gap-3 rounded-md border border-surface-container-highest bg-surface-container-low p-4">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-on-surface">
                Official Ethos Guarantee
              </span>
              <span className="text-sm text-on-surface-variant">
                {watch.warranty}. Includes authentic manufacturer box, papers,
                and insured delivery.
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Similar Timepieces */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-surface-container-highest pt-10">
          <h2 className="mb-6 font-headline text-2xl font-semibold text-on-surface">
            You may also consider
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWatch(item.id)}
                className="group flex flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest text-left cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
              >
                <WatchImage
                  src={item.image}
                  alt={`${item.brand} ${item.model}`}
                  className="w-full aspect-[4/3]"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="flex flex-col gap-1 p-4">
                  <span className="text-xs font-medium text-secondary">
                    {item.brand} · {item.style}
                  </span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base font-semibold text-on-surface truncate">
                      {item.model}
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-primary tabular-nums">
                      {formatINR(item.price)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Purchase Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 flex items-center gap-3 border-t border-outline-variant bg-surface-container-lowest px-4 py-3 sm:hidden">
        <button
          type="button"
          onClick={() => onGetAssistance(watch.id)}
          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-xs font-semibold text-on-surface whitespace-nowrap"
        >
          <Headphones className="h-4 w-4" aria-hidden="true" />
          <span>Get Assistance</span>
        </button>
        <button
          type="button"
          disabled={!isAvailable}
          onClick={() => onBuyNow(watch.id)}
          className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary whitespace-nowrap disabled:opacity-45"
        >
          Buy Now
        </button>
      </footer>
    </div>
  );
}
