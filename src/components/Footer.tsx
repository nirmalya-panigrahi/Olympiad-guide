import {GITHUB_PROFILE_URL, OLYMPIAD_MODULES} from '../data/modules';

export function Footer() {
  return (
    <footer className="border-t border-[#DCE2EC] bg-[#F8F9FC]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <p className="font-serif text-lg font-semibold text-[#0F2342]">
            Olympiad Atlas
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4B5B73]">
            An open visual index of interactive Physics, Astronomy, and
            Mathematics learning modules curated by Nirmalya Panigrahi.
          </p>
        </div>

        <nav aria-label="Footer module links" className="flex flex-col gap-2">
          <p className="font-mono text-xs text-[#9A7B3E]">Interactive modules</p>
          <ul className="grid gap-x-8 gap-y-2 text-sm text-[#4B5B73] sm:grid-cols-2">
            {OLYMPIAD_MODULES.map((mod) => (
              <li key={mod.id}>
                <a
                  href={mod.url}
                  className="inline-flex min-h-[32px] items-center transition-colors duration-150 hover:text-[#0F2342]"
                >
                  {mod.plateNumber}. {mod.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href={GITHUB_PROFILE_URL}
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center transition-colors duration-150 hover:text-[#0F2342]"
              >
                GitHub Profile
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-[#DCE2EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-[#4B5B73] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Olympiad Atlas · Nirmalya Panigrahi</p>
          <p>Static open-access edition</p>
        </div>
      </div>
    </footer>
  );
}
