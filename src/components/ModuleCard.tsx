import {ArrowRight} from 'lucide-react';
import type {OlympiadModule} from '../types/atlas';
import {PlateArtwork} from './PlateArtwork';

interface ModuleCardProps {
  module: OlympiadModule;
  featured?: boolean;
}

export function ModuleCard({module, featured = false}: ModuleCardProps) {
  return (
    <a
      href={module.url}
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-[#DCE2EC] bg-white transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#1B3B6F]/60 ${
        featured ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`border-b border-[#EFF3F8] bg-[#F4F6FA] p-3 ${
          featured ? 'lg:col-span-6 lg:border-b-0 lg:border-r lg:p-4' : ''
        }`}
      >
        <PlateArtwork
          src={module.imageSrc}
          alt={module.imageAlt}
          fallbackKey={module.fallbackKey}
          imageClassName={module.imageClassName}
          aspectClassName={featured ? 'aspect-[16/9] lg:h-full' : 'aspect-[16/9]'}
          className="rounded-sm"
        />
      </div>

      <div
        className={`flex flex-1 flex-col p-5 sm:p-6 ${
          featured ? 'lg:col-span-6 lg:justify-between lg:p-8' : ''
        }`}
      >
        <div>
          <p className="font-mono text-xs text-[#4B5B73] tabular-nums">
            <span className="text-[#9A7B3E]">Plate {module.plateNumber}</span>
            <span className="mx-2 text-[#C3CEDE]" aria-hidden="true">·</span>
            <span>{module.track}</span>
          </p>

          <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#0F2342] [text-wrap:balance]">
            {module.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#4B5B73]">
            {module.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-[#EFF3F8] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5B73]">
            <span>{module.exams}</span>
            <span className="font-mono text-[11px] text-[#0F2342]/80 tabular-nums">
              {module.focusNotation}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B6F] transition-colors duration-150 group-hover:text-[#0F2342]">
            <span>Open module</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
