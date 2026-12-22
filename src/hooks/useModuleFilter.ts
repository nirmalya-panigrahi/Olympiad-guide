import {useCallback, useMemo, useState} from 'react';
import type {OlympiadModule, TrackFilter} from '../types/atlas';
import {
  countModulesByTrack,
  filterModules,
  MAX_SEARCH_LENGTH,
  normalizeSearchQuery,
} from '../utils/filterModules';

export interface UseModuleFilterResult {
  activeTrack: TrackFilter;
  searchQuery: string;
  filteredModules: OlympiadModule[];
  trackCounts: Record<TrackFilter, number>;
  hasActiveFilters: boolean;
  setActiveTrack: (track: TrackFilter) => void;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
  resetFilters: () => void;
}

export function useModuleFilter(
  modules: readonly OlympiadModule[],
): UseModuleFilterResult {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('all');
  const [searchQuery, setSearchQueryState] = useState<string>('');

  const setSearchQuery = useCallback((nextQuery: string) => {
    setSearchQueryState(nextQuery.slice(0, MAX_SEARCH_LENGTH));
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQueryState('');
  }, []);

  const resetFilters = useCallback(() => {
    setActiveTrack('all');
    setSearchQueryState('');
  }, []);

  const trackCounts = useMemo(
    () => countModulesByTrack(modules),
    [modules],
  );

  const filteredModules = useMemo(
    () => filterModules(modules, activeTrack, searchQuery),
    [modules, activeTrack, searchQuery],
  );

  const hasActiveFilters =
    activeTrack !== 'all' || normalizeSearchQuery(searchQuery).length > 0;

  return {
    activeTrack,
    searchQuery,
    filteredModules,
    trackCounts,
    hasActiveFilters,
    setActiveTrack,
    setSearchQuery,
    clearSearch,
    resetFilters,
  };
}
