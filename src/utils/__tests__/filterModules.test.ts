import {describe, expect, it} from 'vitest';
import {OLYMPIAD_MODULES} from '../../data/modules';
import {OlympiadTrack} from '../../types/atlas';
import {
  countModulesByTrack,
  filterModules,
  formatModuleCount,
  isValidExternalUrl,
  MAX_SEARCH_LENGTH,
  normalizeSearchQuery,
} from '../filterModules';

describe('filterModules utilities', () => {
  describe('normalizeSearchQuery', () => {
    it('trims, lowercases, and collapses repeated whitespace (Blue Pill)', () => {
      expect(normalizeSearchQuery('  Wave   Optics  ')).toBe('wave optics');
      expect(normalizeSearchQuery('IOAA\tSphere\nMap')).toBe('ioaa sphere map');
    });

    it('handles non-string, empty, and excessively long inputs safely (Red Pill)', () => {
      expect(normalizeSearchQuery('')).toBe('');
      expect(normalizeSearchQuery('     ')).toBe('');
      expect(normalizeSearchQuery(null as unknown as string)).toBe('');
      expect(normalizeSearchQuery(undefined as unknown as string)).toBe('');

      const oversized = 'a'.repeat(MAX_SEARCH_LENGTH + 50);
      expect(normalizeSearchQuery(oversized).length).toBe(MAX_SEARCH_LENGTH);
    });
  });

  describe('filterModules', () => {
    it('returns all nine verified modules when no filter or query is active (Blue Pill)', () => {
      const result = filterModules(OLYMPIAD_MODULES, 'all', '');
      expect(result).toHaveLength(9);
      expect(result.map((m) => m.id)).toEqual([
        'inverse-geometry',
        'conic-section',
        'lattice-topology',
        'wave-optics',
        'advanced-mechanics',
        'celestial-projection',
        'phase-chemistry',
        'spectroscopy',
        'coordination-chem',
      ]);
    });

    it('filters accurately by each Olympiad track including astronomy under Physics (Blue Pill)', () => {
      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Physics, '').map((m) => m.id),
      ).toEqual(['wave-optics', 'advanced-mechanics', 'celestial-projection']);

      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Mathematics, '').map((m) => m.id),
      ).toEqual(['inverse-geometry', 'conic-section', 'lattice-topology']);

      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Chemistry, '').map((m) => m.id),
      ).toEqual(['phase-chemistry', 'spectroscopy', 'coordination-chem']);
    });

    it('matches multi-token queries across title, exams, notation, and keywords (Blue Pill)', () => {
      expect(
        filterModules(OLYMPIAD_MODULES, 'all', 'diffraction ipho').map((m) => m.id),
      ).toEqual(['wave-optics']);

      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Mathematics, 'voronoi').map(
          (m) => m.id,
        ),
      ).toEqual(['lattice-topology']);

      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Chemistry, 'clapeyron').map(
          (m) => m.id,
        ),
      ).toEqual(['phase-chemistry']);

      expect(
        filterModules(OLYMPIAD_MODULES, OlympiadTrack.Chemistry, 'cfse octahedral').map(
          (m) => m.id,
        ),
      ).toEqual(['coordination-chem']);
    });

    it('treats regex metacharacters and script payloads as literal text without crashing (Red Pill)', () => {
      expect(() =>
        filterModules(OLYMPIAD_MODULES, 'all', '.*+?^${}()|[]\\'),
      ).not.toThrow();
      expect(filterModules(OLYMPIAD_MODULES, 'all', '.*+?^${}()|[]\\')).toEqual([]);
      expect(filterModules(OLYMPIAD_MODULES, 'all', '<script>alert(1)</script>')).toEqual(
        [],
      );
      expect(filterModules(OLYMPIAD_MODULES, OlympiadTrack.Physics, 'conic')).toEqual([]);
    });

    it('returns an empty array when given an empty module list (Red Pill)', () => {
      expect(filterModules([], 'all', 'optics')).toEqual([]);
    });
  });

  describe('countModulesByTrack', () => {
    it('computes accurate counts for every track (Blue Pill)', () => {
      expect(countModulesByTrack(OLYMPIAD_MODULES)).toEqual({
        all: 9,
        [OlympiadTrack.Physics]: 3,
        [OlympiadTrack.Mathematics]: 3,
        [OlympiadTrack.Chemistry]: 3,
      });
    });

    it('returns zero counts for empty collections (Red Pill)', () => {
      expect(countModulesByTrack([])).toEqual({
        all: 0,
        [OlympiadTrack.Physics]: 0,
        [OlympiadTrack.Mathematics]: 0,
        [OlympiadTrack.Chemistry]: 0,
      });
    });
  });

  describe('isValidExternalUrl', () => {
    it('accepts all five configured module URLs as valid https links (Blue Pill)', () => {
      for (const mod of OLYMPIAD_MODULES) {
        expect(isValidExternalUrl(mod.url)).toBe(true);
      }
    });

    it('rejects javascript, data, relative, and malformed URLs (Red Pill)', () => {
      expect(isValidExternalUrl('javascript:alert(1)')).toBe(false);
      expect(isValidExternalUrl('data:text/html,<p>hi</p>')).toBe(false);
      expect(isValidExternalUrl('/relative/path')).toBe(false);
      expect(isValidExternalUrl('not a url')).toBe(false);
      expect(isValidExternalUrl('')).toBe(false);
    });
  });

  describe('formatModuleCount', () => {
    it('uses correct singular and plural grammar', () => {
      expect(formatModuleCount(0)).toBe('0 modules');
      expect(formatModuleCount(1)).toBe('1 module');
      expect(formatModuleCount(5)).toBe('5 modules');
    });
  });
});
