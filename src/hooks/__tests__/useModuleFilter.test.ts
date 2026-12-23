import {act, renderHook} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {OLYMPIAD_MODULES} from '../../data/modules';
import {OlympiadTrack} from '../../types/atlas';
import {MAX_SEARCH_LENGTH} from '../../utils/filterModules';
import {useModuleFilter} from '../useModuleFilter';

describe('useModuleFilter hook', () => {
  it('initializes with all modules and inactive filters (Blue Pill)', () => {
    const {result} = renderHook(() => useModuleFilter(OLYMPIAD_MODULES));

    expect(result.current.activeTrack).toBe('all');
    expect(result.current.searchQuery).toBe('');
    expect(result.current.filteredModules).toHaveLength(9);
    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.trackCounts.all).toBe(9);
    expect(result.current.trackCounts[OlympiadTrack.Chemistry]).toBe(3);
  });

  it('filters by track and search query together, then clears cleanly (Blue Pill)', () => {
    const {result} = renderHook(() => useModuleFilter(OLYMPIAD_MODULES));

    act(() => {
      result.current.setActiveTrack(OlympiadTrack.Physics);
    });
    expect(result.current.filteredModules).toHaveLength(3);
    expect(result.current.hasActiveFilters).toBe(true);

    act(() => {
      result.current.setSearchQuery('lagrangian');
    });
    expect(result.current.filteredModules.map((m) => m.id)).toEqual([
      'advanced-mechanics',
    ]);

    act(() => {
      result.current.clearSearch();
    });
    expect(result.current.searchQuery).toBe('');
    expect(result.current.filteredModules).toHaveLength(3);

    act(() => {
      result.current.resetFilters();
    });
    expect(result.current.activeTrack).toBe('all');
    expect(result.current.filteredModules).toHaveLength(9);
    expect(result.current.hasActiveFilters).toBe(false);
  });

  it('caps search input length and treats whitespace-only search as inactive (Red Pill)', () => {
    const {result} = renderHook(() => useModuleFilter(OLYMPIAD_MODULES));

    act(() => {
      result.current.setSearchQuery('   ');
    });
    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.filteredModules).toHaveLength(9);

    act(() => {
      result.current.setSearchQuery('x'.repeat(MAX_SEARCH_LENGTH + 40));
    });
    expect(result.current.searchQuery.length).toBe(MAX_SEARCH_LENGTH);
    expect(result.current.filteredModules).toEqual([]);
  });
});
