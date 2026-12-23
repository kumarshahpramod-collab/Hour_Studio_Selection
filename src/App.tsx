import { useState } from 'react';
import { AppView, MainHeader, StepHeader } from './components/Header';
import { EntryView } from './components/EntryView';
import { BudgetStep } from './components/BudgetStep';
import { StyleStep } from './components/StyleStep';
import { OccasionStep } from './components/OccasionStep';
import { CatalogueMode, CatalogueView } from './components/CatalogueView';
import { ProductDetailsView } from './components/ProductDetailsView';
import { ComparisonView } from './components/ComparisonView';
import { AssistedSaleView } from './components/AssistedSaleView';
import { ConfirmationView } from './components/ConfirmationView';
import {
  AssistanceRequest,
  WATCH_CATALOGUE,
  WatchStyle,
} from './data/watches';
import { useWatchFinderStore } from './hooks/useWatchFinderStore';

export default function App() {
  const {
    preferences,
    setBudget,
    toggleStyle,
    toggleOccasion,
    compareIds,
    toggleCompare,
    removeCompare,
    wishlistIds,
    toggleWishlist,
    selectedWatchId,
    setSelectedWatchId,
    lastRequest,
    saveAssistanceRequest,
  } = useWatchFinderStore();

  const [view, setView] = useState<AppView>('entry');
  const [returnView, setReturnView] = useState<AppView>('recommended');
  const [catalogueStyleFilter, setCatalogueStyleFilter] = useState<
    WatchStyle | 'All'
  >('All');

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWatch = (watchId: string) => {
    if (view === 'recommended' || view === 'all' || view === 'saved' || view === 'compare') {
      setReturnView(view);
    }
    setSelectedWatchId(watchId);
    navigate('details');
  };

  const handleOpenAssistance = (watchId?: string) => {
    if (view !== 'assist' && view !== 'confirmation') {
      setReturnView(view);
    }
    if (watchId) {
      setSelectedWatchId(watchId);
    }
    navigate('assist');
  };

  const handleRequestSubmitted = (req: AssistanceRequest) => {
    saveAssistanceRequest(req);
    navigate('confirmation');
  };

  const handleCatalogueModeChange = (mode: CatalogueMode) => {
    if (mode === 'all') {
      setCatalogueStyleFilter('All');
    }
    navigate(mode);
  };

  const selectedWatch =
    WATCH_CATALOGUE.find((w) => w.id === selectedWatchId) ?? WATCH_CATALOGUE[1];

  const isStepView = view === 'budget' || view === 'style' || view === 'occasion';

  const carriedWatchIds =
    compareIds.length > 0 ? compareIds : [selectedWatchId];

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      {isStepView ? (
        <StepHeader
          step={view === 'budget' ? 1 : view === 'style' ? 2 : 3}
          onBack={() =>
            navigate(
              view === 'budget'
                ? 'entry'
                : view === 'style'
                ? 'budget'
                : 'style'
            )
          }
          onHome={() => navigate('entry')}
          backLabel={
            view === 'budget'
              ? 'Back to Watch Finder Entry'
              : view === 'style'
              ? 'Back to Budget Selection'
              : 'Back to Style Selection'
          }
        />
      ) : (
        <MainHeader
          currentView={view}
          compareCount={compareIds.length}
          wishlistCount={wishlistIds.length}
          onNavigate={(target) => {
            if (target === 'all') setCatalogueStyleFilter('All');
            navigate(target);
          }}
        />
      )}

      <div className="flex-1">
        {view === 'entry' && (
          <EntryView
            onStartFinder={() => navigate('budget')}
            onExploreAll={() => {
              setCatalogueStyleFilter('All');
              navigate('all');
            }}
            onSelectStylePreview={(style) => {
              setCatalogueStyleFilter(style);
              navigate('all');
            }}
          />
        )}

        {view === 'budget' && (
          <BudgetStep
            selectedBudget={preferences.budget}
            onSelectBudget={setBudget}
            onBack={() => navigate('entry')}
            onContinue={() => navigate('style')}
          />
        )}

        {view === 'style' && (
          <StyleStep
            selectedStyles={preferences.styles}
            onToggleStyle={toggleStyle}
            onBack={() => navigate('budget')}
            onContinue={() => navigate('occasion')}
          />
        )}

        {view === 'occasion' && (
          <OccasionStep
            selectedOccasions={preferences.occasions}
            onToggleOccasion={toggleOccasion}
            onBack={() => navigate('style')}
            onShowRecommendations={() => navigate('recommended')}
          />
        )}

        {(view === 'recommended' || view === 'all' || view === 'saved') && (
          <CatalogueView
            key={view === 'all' ? `all-${catalogueStyleFilter}` : view}
            mode={view}
            preferences={preferences}
            compareIds={compareIds}
            wishlistIds={wishlistIds}
            initialStyleFilter={catalogueStyleFilter}
            onModeChange={handleCatalogueModeChange}
            onEditPreferences={() => navigate('budget')}
            onViewWatch={handleOpenWatch}
            onToggleCompare={toggleCompare}
            onToggleWishlist={toggleWishlist}
            onOpenCompare={() => navigate('compare')}
            onRequestAssistance={() => handleOpenAssistance()}
          />
        )}

        {view === 'details' && (
          <ProductDetailsView
            watch={selectedWatch}
            isWishlisted={wishlistIds.includes(selectedWatch.id)}
            isCompared={compareIds.includes(selectedWatch.id)}
            onBack={() => navigate(returnView)}
            onToggleWishlist={toggleWishlist}
            onToggleCompare={toggleCompare}
            onBuyNow={(id) => handleOpenAssistance(id)}
            onGetAssistance={(id) => handleOpenAssistance(id)}
            onSelectWatch={handleOpenWatch}
            onViewSimilar={() => navigate('recommended')}
          />
        )}

        {view === 'compare' && (
          <ComparisonView
            compareIds={compareIds}
            onAddWatch={toggleCompare}
            onRemoveWatch={removeCompare}
            onViewWatch={handleOpenWatch}
            onBackToRecommendations={() => navigate('recommended')}
            onRequestAssistance={() => handleOpenAssistance()}
          />
        )}

        {view === 'assist' && (
          <AssistedSaleView
            carriedWatchIds={carriedWatchIds}
            preferences={preferences}
            onBack={() => navigate(returnView)}
            onSubmitSuccess={handleRequestSubmitted}
          />
        )}

        {view === 'confirmation' && lastRequest && (
          <ConfirmationView
            request={lastRequest}
            onReturnToRecommendations={() => navigate('recommended')}
            onContinueShopping={() => navigate('entry')}
          />
        )}
      </div>

      {!isStepView && (
        <footer className="mt-auto border-t border-surface-container-highest bg-surface-container-lowest">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
              <span className="font-headline text-sm font-semibold text-primary">
                Hour Studio
              </span>
              <span className="hidden sm:inline text-outline-variant" aria-hidden="true">
                ·
              </span>
              <span>Curated by Ethos Watch Boutiques</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('budget')}
                className="cursor-pointer transition-colors hover:text-primary"
              >
                Watch Finder
              </button>
              <button
                type="button"
                onClick={() => {
                  setCatalogueStyleFilter('All');
                  navigate('all');
                }}
                className="cursor-pointer transition-colors hover:text-primary"
              >
                All Watches
              </button>
              <button
                type="button"
                onClick={() => handleOpenAssistance()}
                className="cursor-pointer transition-colors hover:text-primary"
              >
                Concierge
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
