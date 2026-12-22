import {Search, X} from 'lucide-react';
import {TRACK_OPTIONS} from '../data/modules';
import type {TrackFilter} from '../types/atlas';
import {formatModuleCount, MAX_SEARCH_LENGTH} from '../utils/filterModules';

interface ModuleToolbarProps {
  activeTrack: TrackFilter;
  searchQuery: string;
  resultCount: number;
  trackCounts: Record<TrackFilter, number>;
  onSelectTrack: (track: TrackFilter) => void;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
}

export function ModuleToolbar({
  activeTrack,
  searchQuery,
  resultCount,
  trackCounts,
  onSelectTrack,
  onSearchChange,
  onClearSearch,
}: ModuleToolbarProps) {
  const filters: readonly {value: TrackFilter; label: string}[] = [
    {value: 'all', label: 'All Tracks'},
    ...TRACK_OPTIONS.map((track) => ({value: track, label: track})),
  ];

  return (
    <div className="flex flex-col gap-4 border-b border-[#DCE2EC] pb-6 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="group"
        aria-label="Filter modules by Olympiad track"
        className="flex flex-wrap items-center gap-1 rounded-lg border border-[#DCE2EC] bg-[#EFF3F8] p-1"
      >
        {filters.map((item) => {
          const isActive = activeTrack === item.value;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectTrack(item.value)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:min-h-[36px] ${
                isActive
                  ? 'bg-white text-[#0F2342] shadow-[0_1px_2px_rgba(15,35,66,0.08)]'
                  : 'text-[#4B5B73] hover:text-[#0F2342]'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#9A7B3E]' : 'text-[#6B7A90]'
                }`}
              >
                {trackCounts[item.value]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-4">
        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5B73]"
            aria-hidden="true"
          />
          <label htmlFor="module-search" className="sr-only">
            Search modules by title, topic, or exam
          </label>
          <input
            id="module-search"
            type="search"
            value={searchQuery}
            maxLength={MAX_SEARCH_LENGTH}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search optics, conics, IOAA..."
            className="min-h-[44px] w-full rounded-md border border-[#DCE2EC] bg-white pl-9 pr-9 text-sm text-[#0F2342] placeholder:text-[#6B7A90] transition-colors duration-150 focus:border-[#1B3B6F] focus:outline-none sm:min-h-[42px]"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              aria-label="Clear search query"
              onClick={onClearSearch}
              className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-[#4B5B73] transition-colors duration-150 hover:bg-[#EFF3F8] hover:text-[#0F2342]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <p
          aria-live="polite"
          className="font-mono text-xs text-[#4B5B73] tabular-nums whitespace-nowrap shrink-0"
        >
          Showing {formatModuleCount(resultCount)}
        </p>
      </div>
    </div>
  );
}
