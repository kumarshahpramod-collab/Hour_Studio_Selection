import { FormEvent, useState } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import {
  AssistanceRequest,
  CONTACT_METHODS,
  ContactMethod,
  formatINR,
  generateRequestReference,
  getBudgetOption,
  STORE_OPTIONS,
  UserPreferences,
  WATCH_CATALOGUE,
  Watch,
} from '../data/watches';
import { WatchImage } from './WatchImage';

interface AssistedSaleViewProps {
  carriedWatchIds: string[];
  preferences: UserPreferences;
  onBack: () => void;
  onSubmitSuccess: (request: AssistanceRequest) => void;
}

export function AssistedSaleView({
  carriedWatchIds,
  preferences,
  onBack,
  onSubmitSuccess,
}: AssistedSaleViewProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [contact, setContact] = useState<ContactMethod>('WhatsApp');
  const [store, setStore] = useState(STORE_OPTIONS[0]);
  const [consent, setConsent] = useState(true);

  const [nameError, setNameError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [consentError, setConsentError] = useState('');

  const carriedWatches: Watch[] = carriedWatchIds
    .map((id) => WATCH_CATALOGUE.find((w) => w.id === id))
    .filter((w): w is Watch => Boolean(w));

  const displayWatches =
    carriedWatches.length > 0 ? carriedWatches : [WATCH_CATALOGUE[1]];

  const budgetOpt = getBudgetOption(preferences.budget);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const cleanedMobile = mobile.replace(/\s+/g, '');
    const isMobileValid = /^[6-9]\d{9}$/.test(cleanedMobile);

    setNameError(trimmedName ? '' : 'Please enter your full name.');
    setMobileError(
      isMobileValid
        ? ''
        : 'Please enter a valid 10-digit Indian mobile number.'
    );
    setConsentError(
      consent ? '' : 'Please confirm consent before submitting.'
    );

    if (!trimmedName || !isMobileValid || !consent) return;

    const request: AssistanceRequest = {
      id: generateRequestReference(),
      name: trimmedName,
      mobile: cleanedMobile,
      contact,
      store,
      watchIds: displayWatches.map((w) => w.id),
      preferences,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
    };

    onSubmitSuccess(request);
  };

  return (
    <div className="view-enter mx-auto max-w-5xl px-4 py-8 pb-16 sm:px-6 lg:px-8 lg:py-12">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-on-surface-variant cursor-pointer transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Form Column */}
        <section className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
              Need a little help choosing?
            </h1>
            <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Share your selected watches with our team. An Ethos watch
              specialist will help you make the right choice.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            {/* Full Name */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Full name *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError('');
                }}
                placeholder="e.g., Aarav Mehta"
                autoComplete="name"
                className="min-h-[46px] w-full rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {nameError && (
                <span role="alert" className="text-xs font-medium text-error">
                  {nameError}
                </span>
              )}
            </label>

            {/* Mobile Number */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Mobile number *
              </span>
              <div className="relative flex items-center">
                <Phone
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-on-surface-variant"
                  aria-hidden="true"
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setMobile(digits);
                    if (mobileError) setMobileError('');
                  }}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  className="min-h-[46px] w-full rounded border border-outline-variant bg-surface-container-lowest pl-10 pr-3.5 py-2.5 text-sm text-on-surface tabular-nums placeholder:text-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              {mobileError && (
                <span role="alert" className="text-xs font-medium text-error">
                  {mobileError}
                </span>
              )}
            </label>

            {/* Preferred Contact Method */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Preferred contact method
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CONTACT_METHODS.map((method) => {
                  const active = contact === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setContact(method)}
                      className={`min-h-[46px] rounded border px-2 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors sm:text-sm ${
                        active
                          ? 'border-primary bg-secondary-container text-on-surface'
                          : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Store / Assistance Option */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Preferred store or assistance option
              </span>
              <select
                value={store}
                onChange={(e) => setStore(e.target.value)}
                className="min-h-[46px] w-full rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface cursor-pointer focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {STORE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            {/* Consent */}
            <div className="flex flex-col gap-1 pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (consentError) setConsentError('');
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-outline accent-primary"
                />
                <span className="text-sm text-on-surface-variant">
                  I agree to be contacted by an Hour Studio / Ethos watch
                  specialist regarding my selected watches.
                </span>
              </label>
              {consentError && (
                <span role="alert" className="text-xs font-medium text-error">
                  {consentError}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary cursor-pointer transition-colors hover:bg-primary-container"
            >
              Request Assistance
            </button>
          </form>
        </section>

        {/* Handover Summary Card */}
        <aside className="lg:col-span-5">
          <div className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-5 lg:sticky lg:top-24">
            <h2 className="text-xs font-semibold text-secondary">
              Carried into handover
            </h2>

            <div className="flex flex-col gap-3">
              {displayWatches.map((w) => (
                <div
                  key={w.id}
                  className="flex items-center gap-3"
                >
                  <WatchImage
                    src={w.image}
                    alt={`${w.brand} ${w.model}`}
                    className="h-14 w-16 shrink-0 rounded border border-surface-container-highest"
                  />
                  <div className="flex flex-1 flex-col min-w-0">
                    <span className="text-xs text-on-surface-variant">
                      {w.brand}
                    </span>
                    <span className="truncate text-sm font-semibold text-on-surface">
                      {w.model}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-primary tabular-nums">
                    {formatINR(w.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1 border-t border-surface-container pt-4">
              <span className="text-xs font-medium text-on-surface-variant">
                Saved preferences
              </span>
              <p className="text-sm text-on-surface">
                <span className="tabular-nums">{budgetOpt.label}</span>
                <span className="mx-1.5 text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span>{preferences.styles.join(', ')}</span>
                <span className="mx-1.5 text-outline-variant" aria-hidden="true">
                  ·
                </span>
                <span>{preferences.occasions.join(', ')}</span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
