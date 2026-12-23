import {ArrowDown} from 'lucide-react';
import {HERO_PLATE} from '../data/modules';
import {PlateArtwork} from './PlateArtwork';

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#DCE2EC] bg-[#F8F9FC]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="font-mono text-xs tracking-wide text-[#9A7B3E]">
            Mathematics · Physics · Chemistry
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#0F2342] [text-wrap:balance]"
          >
            Visual intuition for Olympiad problem solving
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#4B5B73] sm:text-lg">
            Nine interactive laboratory notebooks spanning circle inversion,
            conics, lattice topology, optics, mechanics, celestial projections,
            phase chemistry, spectroscopy, and coordination complexes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#modules"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1B3B6F] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#132C54] whitespace-nowrap shrink-0"
            >
              <span>Browse Nine Modules</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#roadmap"
              className="inline-flex min-h-[44px] items-center border-b border-[#C3CEDE] py-1 text-sm font-medium text-[#0F2342] transition-colors duration-150 hover:border-[#1B3B6F] whitespace-nowrap shrink-0"
            >
              View Exam Roadmap
            </a>
          </div>

          <p className="mt-8 text-xs text-[#4B5B73] tabular-nums">
            <span>9 interactive modules</span>
            <span className="mx-2 text-[#C3CEDE]" aria-hidden="true">·</span>
            <span>IMO, IPhO, IOAA &amp; IChO tracks</span>
            <span className="mx-2 text-[#C3CEDE]" aria-hidden="true">·</span>
            <span>Open-access on GitHub Pages</span>
          </p>
        </div>

        <figure className="flex flex-col justify-center lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#DCE2EC] bg-white p-3 sm:p-4">
            <PlateArtwork
              src={HERO_PLATE.src}
              alt={HERO_PLATE.alt}
              fallbackKey="hero"
              aspectClassName="aspect-[4/3]"
              className="rounded-sm border border-[#EFF3F8]"
              priority
            />
          </div>
          <figcaption className="mt-3 font-mono text-[11px] text-[#4B5B73]">
            {HERO_PLATE.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
