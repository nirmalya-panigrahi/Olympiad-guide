import {
  OlympiadTrack,
  type OlympiadModule,
  type TrackFilter,
} from '../types/atlas';

export const MAX_SEARCH_LENGTH = 120;

export function normalizeSearchQuery(rawQuery: string): string {
  if (typeof rawQuery !== 'string') {
    return '';
  }

  return rawQuery
    .slice(0, MAX_SEARCH_LENGTH)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function moduleMatchesQuery(
  module: OlympiadModule,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const haystack = [
    module.plateNumber,
    module.title,
    module.track,
    module.summary,
    module.exams,
    module.focusNotation,
    ...module.keywords,
  ]
    .join(' ')
    .toLowerCase();

  return normalizedQuery
    .split(' ')
    .every((token) => haystack.includes(token));
}

export function filterModules(
  modules: readonly OlympiadModule[],
  activeTrack: TrackFilter,
  rawQuery: string,
): OlympiadModule[] {
  const normalizedQuery = normalizeSearchQuery(rawQuery);

  return modules.filter((module) => {
    const matchesTrack =
      activeTrack === 'all' || module.track === activeTrack;
    return matchesTrack && moduleMatchesQuery(module, normalizedQuery);
  });
}

export function countModulesByTrack(
  modules: readonly OlympiadModule[],
): Record<TrackFilter, number> {
  const counts: Record<TrackFilter, number> = {
    all: modules.length,
    [OlympiadTrack.Physics]: 0,
    [OlympiadTrack.Mathematics]: 0,
    [OlympiadTrack.Chemistry]: 0,
  };

  for (const module of modules) {
    if (module.track in counts) {
      counts[module.track] += 1;
    }
  }

  return counts;
}

export function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatModuleCount(count: number): string {
  return count === 1 ? '1 module' : `${count} modules`;
}
