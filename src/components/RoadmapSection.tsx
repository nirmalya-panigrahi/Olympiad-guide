import {ArrowRight} from 'lucide-react';
import {OLYMPIAD_MODULES} from '../data/modules';
import {ROADMAP_TRACKS} from '../data/roadmap';
import type {OlympiadModule} from '../types/atlas';

function getModuleById(id: string): OlympiadModule | undefined {
  return OLYMPIAD_MODULES.find((item) => item.id === id);
}

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="border-t border-[#DCE2EC] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#9A7B3E]">Preparation sequence</p>
          <h2
            id="roadmap-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#0F2342] [text-wrap:balance] sm:text-4xl"
          >
            Curated Olympiad exam roadmap
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5B73]">
            Follow how the five visual labs fit together across national
            qualifiers and international competitions. Select any module below
            to launch it directly in this tab.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {ROADMAP_TRACKS.map((pathway) => (
            <article
              key={pathway.track}
              className="flex flex-col border-t border-[#0F2342] pt-5"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#0F2342]">
                  {pathway.competition}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#4B5B73] tabular-nums">
                  {pathway.sequence}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5B73]">
                  {pathway.summary}
                </p>
              </div>

              <ol className="mt-6 flex flex-1 flex-col divide-y divide-[#EFF3F8] border-t border-[#EFF3F8]">
                {pathway.stages.map((stage) => (
                  <li key={`${pathway.track}-${stage.order}`} className="py-5">
                    <p className="font-mono text-xs text-[#4B5B73] tabular-nums">
                      <span className="text-[#9A7B3E]">Stage {stage.order}</span>
                      <span className="mx-2 text-[#C3CEDE]" aria-hidden="true">·</span>
                      <span>{stage.level}</span>
                    </p>
                    <h4 className="mt-1.5 text-base font-semibold text-[#0F2342]">
                      {stage.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5B73]">
                      {stage.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                      {stage.moduleIds.map((moduleId) => {
                        const mod = getModuleById(moduleId);
                        if (!mod) {
                          return null;
                        }
                        return (
                          <a
                            key={mod.id}
                            href={mod.url}
                            className="inline-flex min-h-[36px] items-center gap-1 text-sm font-medium text-[#1B3B6F] underline decoration-[#C3CEDE] underline-offset-4 transition-colors duration-150 hover:text-[#0F2342] hover:decoration-[#1B3B6F]"
                          >
                            <span>{mod.title}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
