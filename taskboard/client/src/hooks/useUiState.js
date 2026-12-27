import { useCallback, useEffect, useState } from 'react';
import { load, save, UI_KEY } from '../lib/storage.js';
import { defaultFilters } from '../lib/filters.js';

function fallback() {
  return {
    activeContext: 'business',
    view: 'list',
    filters: { business: defaultFilters(), personal: defaultFilters() },
  };
}

function isValid(ui) {
  return (
    ui &&
    (ui.activeContext === 'business' || ui.activeContext === 'personal') &&
    ui.filters?.business &&
    ui.filters?.personal
  );
}

export function useUiState() {
  const [ui, setUi] = useState(() => {
    const { value } = load(UI_KEY, fallback(), isValid);
    // Merge with defaults so missing fields from older data don't break the filters.
    return {
      ...value,
      view: value.view === 'board' ? 'board' : 'list',
      filters: {
        business: { ...defaultFilters(), ...value.filters.business },
        personal: { ...defaultFilters(), ...value.filters.personal },
      },
    };
  });

  useEffect(() => {
    save(UI_KEY, ui);
  }, [ui]);

  const setActiveContext = useCallback((ctx) => setUi((u) => ({ ...u, activeContext: ctx })), []);

  const setView = useCallback((view) => setUi((u) => ({ ...u, view })), []);

  const setFilters = useCallback(
    (patch) =>
      setUi((u) => ({
        ...u,
        filters: { ...u.filters, [u.activeContext]: { ...u.filters[u.activeContext], ...patch } },
      })),
    []
  );

  const resetFilters = useCallback(
    () => setUi((u) => ({ ...u, filters: { ...u.filters, [u.activeContext]: defaultFilters() } })),
    []
  );

  return {
    activeContext: ui.activeContext,
    filters: ui.filters[ui.activeContext],
    view: ui.view,
    setActiveContext,
    setView,
    setFilters,
    resetFilters,
  };
}
