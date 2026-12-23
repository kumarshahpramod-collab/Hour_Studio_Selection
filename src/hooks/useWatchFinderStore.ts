import { useEffect, useState } from 'react';
import {
  AssistanceRequest,
  BudgetId,
  DEFAULT_PREFERENCES,
  OccasionId,
  UserPreferences,
  WATCH_CATALOGUE,
  WatchStyle,
} from '../data/watches';

const STORAGE_KEYS = {
  budget: 'hs_budget',
  styles: 'hs_styles',
  occasions: 'hs_occasions',
  compare: 'hs_compare',
  wishlist: 'hs_wishlist',
  selectedWatch: 'hs_selected_watch',
  lastRequest: 'hs_last_request',
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useWatchFinderStore() {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const budget = (window.localStorage.getItem(STORAGE_KEYS.budget) as BudgetId) || DEFAULT_PREFERENCES.budget;
      const styles = readJSON<WatchStyle[]>(STORAGE_KEYS.styles, DEFAULT_PREFERENCES.styles);
      const occasions = readJSON<OccasionId[]>(STORAGE_KEYS.occasions, DEFAULT_PREFERENCES.occasions);
      return {
        budget,
        styles: Array.isArray(styles) && styles.length > 0 ? styles : DEFAULT_PREFERENCES.styles,
        occasions: Array.isArray(occasions) && occasions.length > 0 ? occasions : DEFAULT_PREFERENCES.occasions,
      };
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    const saved = readJSON<string[]>(STORAGE_KEYS.compare, []);
    const validIds = new Set(WATCH_CATALOGUE.map((w) => w.id));
    return Array.isArray(saved) ? saved.filter((id) => validIds.has(id)).slice(0, 3) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = readJSON<string[]>(STORAGE_KEYS.wishlist, []);
    const validIds = new Set(WATCH_CATALOGUE.map((w) => w.id));
    return Array.isArray(saved) ? saved.filter((id) => validIds.has(id)) : [];
  });

  const [selectedWatchId, setSelectedWatchId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.selectedWatch);
      if (saved && WATCH_CATALOGUE.some((w) => w.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'tissot-prx-p80';
  });

  const [lastRequest, setLastRequest] = useState<AssistanceRequest | null>(() =>
    readJSON<AssistanceRequest | null>(STORAGE_KEYS.lastRequest, null)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.budget, preferences.budget);
      window.localStorage.setItem(STORAGE_KEYS.styles, JSON.stringify(preferences.styles));
      window.localStorage.setItem(STORAGE_KEYS.occasions, JSON.stringify(preferences.occasions));
    } catch {
      // ignore quota/private mode errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.selectedWatch, selectedWatchId);
    } catch {
      // ignore
    }
  }, [selectedWatchId]);

  useEffect(() => {
    if (!lastRequest) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lastRequest, JSON.stringify(lastRequest));
    } catch {
      // ignore
    }
  }, [lastRequest]);

  const setBudget = (budget: BudgetId) => {
    setPreferences((prev) => ({ ...prev, budget }));
  };

  const toggleStyle = (style: WatchStyle) => {
    setPreferences((prev) => {
      const exists = prev.styles.includes(style);
      return {
        ...prev,
        styles: exists ? prev.styles.filter((s) => s !== style) : [...prev.styles, style],
      };
    });
  };

  const toggleOccasion = (occasion: OccasionId) => {
    setPreferences((prev) => {
      const exists = prev.occasions.includes(occasion);
      return {
        ...prev,
        occasions: exists ? prev.occasions.filter((o) => o !== occasion) : [...prev.occasions, occasion],
      };
    });
  };

  const toggleCompare = (watchId: string): { added: boolean; limitReached: boolean } => {
    if (compareIds.includes(watchId)) {
      setCompareIds((prev) => prev.filter((id) => id !== watchId));
      return { added: false, limitReached: false };
    }
    if (compareIds.length >= 3) {
      return { added: false, limitReached: true };
    }
    setCompareIds((prev) => [...prev, watchId]);
    return { added: true, limitReached: false };
  };

  const removeCompare = (watchId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== watchId));
  };

  const clearCompare = () => {
    setCompareIds([]);
  };

  const toggleWishlist = (watchId: string) => {
    setWishlistIds((prev) =>
      prev.includes(watchId) ? prev.filter((id) => id !== watchId) : [...prev, watchId]
    );
  };

  const saveAssistanceRequest = (req: AssistanceRequest) => {
    setLastRequest(req);
  };

  return {
    preferences,
    setBudget,
    toggleStyle,
    toggleOccasion,
    compareIds,
    toggleCompare,
    removeCompare,
    clearCompare,
    wishlistIds,
    toggleWishlist,
    selectedWatchId,
    setSelectedWatchId,
    lastRequest,
    saveAssistanceRequest,
  };
}
