import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {ModulesSection} from './components/ModulesSection';
import {RoadmapSection} from './components/RoadmapSection';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FC] text-[#0F2342]">
      <a
        href="#modules"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#1B3B6F] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to modules
      </a>
      <main className="flex-1">
        <Hero />
        <ModulesSection />
        <RoadmapSection />
      </main>
      <Footer />
    </div>
  );
}
