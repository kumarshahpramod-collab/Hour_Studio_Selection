import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import {
  AssistanceRequest,
  formatINR,
  getBudgetOption,
  WATCH_CATALOGUE,
  Watch,
} from '../data/watches';

interface ConfirmationViewProps {
  request: AssistanceRequest;
  onReturnToRecommendations: () => void;
  onContinueShopping: () => void;
}

export function ConfirmationView({
  request,
  onReturnToRecommendations,
  onContinueShopping,
}: ConfirmationViewProps) {
  const [copied, setCopied] = useState(false);

  const watches: Watch[] = request.watchIds
    .map((id) => WATCH_CATALOGUE.find((w) => w.id === id))
    .filter((w): w is Watch => Boolean(w));

  const budgetOpt = getBudgetOption(request.preferences.budget);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(request.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="view-enter mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="flex flex-col gap-8">
        {/* Confirmation Header */}
        <section className="flex flex-col items-start gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success-container text-on-success-container">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </span>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-success">Submitted</p>
            <h1 className="font-headline text-3xl font-semibold text-on-surface sm:text-4xl">
              Your request has been submitted.
            </h1>
            <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
              Thank you, {request.name}. An Ethos watch specialist will reach
              out via {request.contact} shortly.
            </p>
          </div>
        </section>

        {/* Reference & Summary Card */}
        <section className="flex flex-col gap-5 rounded-md border border-outline-variant bg-surface-container-lowest p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 border-b border-surface-container pb-4">
            <span className="text-sm text-on-surface-variant">
              Reference Number
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-medium text-primary tabular-nums">
                {request.id}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy reference number"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-outline-variant text-on-surface-variant cursor-pointer transition-colors hover:bg-surface-container-low hover:text-primary"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-success" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-on-surface-variant">
              Selected watches
            </span>
            <div className="flex flex-col gap-2">
              {watches.map((w) => (
                <div
                  key={w.id}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="font-medium text-on-surface">
                    {w.brand} {w.model}
                  </span>
                  <span className="font-semibold text-primary tabular-nums">
                    {formatINR(w.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1 border-t border-surface-container pt-4">
            <span className="text-xs font-semibold text-on-surface-variant">
              Your preferences
            </span>
            <p className="text-sm text-on-surface">
              <span className="tabular-nums">{budgetOpt.label}</span>
              <span className="mx-1.5 text-outline-variant" aria-hidden="true">
                ·
              </span>
              <span>{request.preferences.styles.join(', ')}</span>
              <span className="mx-1.5 text-outline-variant" aria-hidden="true">
                ·
              </span>
              <span>{request.preferences.occasions.join(', ')}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-surface-container pt-4 sm:grid-cols-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-on-surface-variant">
                Contact Method
              </span>
              <span className="text-sm font-semibold text-on-surface">
                {request.contact}
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-on-surface-variant">
                Assistance Option
              </span>
              <span className="text-sm font-semibold text-on-surface">
                {request.store}
              </span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onReturnToRecommendations}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded bg-primary px-6 py-3 text-sm font-semibold text-on-primary whitespace-nowrap cursor-pointer transition-colors hover:bg-primary-container"
          >
            Return to Recommendations
          </button>
          <button
            type="button"
            onClick={onContinueShopping}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-semibold text-on-surface whitespace-nowrap cursor-pointer transition-colors hover:bg-surface-container-low"
          >
            Continue Shopping
          </button>
        </section>
      </div>
    </div>
  );
}
