import {OLYMPIAD_MODULES} from '../data/modules';
import {useModuleFilter} from '../hooks/useModuleFilter';
import {EmptyModuleState} from './EmptyModuleState';
import {ModuleCard} from './ModuleCard';
import {ModuleToolbar} from './ModuleToolbar';

export function ModulesSection() {
  const {
    activeTrack,
    searchQuery,
    filteredModules,
    trackCounts,
    hasActiveFilters,
    setActiveTrack,
    setSearchQuery,
    clearSearch,
    resetFilters,
  } = useModuleFilter(OLYMPIAD_MODULES);

  const showFeaturedLayout = !hasActiveFilters && filteredModules.length === 5;

  return (
    <section
      id="modules"
      aria-labelledby="modules-heading"
      className="bg-[#F8F9FC]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#9A7B3E]">Interactive catalog</p>
            <h2
              id="modules-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F2342] [text-wrap:balance] sm:text-4xl"
            >
              Atlas modules
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#4B5B73]">
            Select any plate to open the module directly in this tab. Use the
            browser Back button to return here anytime.
          </p>
        </div>

        <ModuleToolbar
          activeTrack={activeTrack}
          searchQuery={searchQuery}
          resultCount={filteredModules.length}
          trackCounts={trackCounts}
          onSelectTrack={setActiveTrack}
          onSearchChange={setSearchQuery}
          onClearSearch={clearSearch}
        />

        {filteredModules.length === 0 ? (
          <EmptyModuleState
            activeTrack={activeTrack}
            searchQuery={searchQuery}
            onReset={resetFilters}
          />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredModules.map((module, index) => (
              <ModuleCard
                key={module.id}
                module={module}
                featured={showFeaturedLayout && index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
