import type {TrackFilter} from '../types/atlas';

interface EmptyModuleStateProps {
  activeTrack: TrackFilter;
  searchQuery: string;
  onReset: () => void;
}

export function EmptyModuleState({
  activeTrack,
  searchQuery,
  onReset,
}: EmptyModuleStateProps) {
  const trimmedQuery = searchQuery.trim();
  const trackLabel = activeTrack === 'all' ? 'all tracks' : activeTrack;

  return (
    <div
      role="status"
      className="mt-10 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#C3CEDE] bg-white px-6 py-14 text-center"
    >
      <p className="font-mono text-xs text-[#9A7B3E]">No matching plates</p>
      <h3 className="mt-2 font-serif text-2xl font-medium text-[#0F2342]">
        No modules match your current filter
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4B5B73]">
        {trimmedQuery
          ? `Nothing was found for “${trimmedQuery}” in ${trackLabel}. Try a broader topic such as optics, mechanics, sphere, or conic.`
          : `There are currently no modules assigned to ${trackLabel}.`}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1B3B6F] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#132C54] whitespace-nowrap"
      >
        Reset filters
      </button>
    </div>
  );
}
