import { useEffect, useState } from 'react';
import { NAV_DOTS, SCENES } from '../data/portfolio';
import { scrollState, subscribeActiveScene } from '../state/scrollStore';

interface NavigationDotsProps {
  onNavigate: (sectionId: string) => void;
}

const PROJECT_IDS = new Set(['payanam', 'blackai', 'chatviq', 'emr']);

export function NavigationDots({ onNavigate }: NavigationDotsProps) {
  const [activeId, setActiveId] = useState(scrollState.activeSceneId);

  useEffect(() => {
    return subscribeActiveScene(setActiveId);
  }, []);

  const isProjectActive = PROJECT_IDS.has(activeId);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-2.5"
    >
      {NAV_DOTS.map((dot) => {
        const active =
          dot.id === 'payanam' ? isProjectActive : activeId === dot.id;

        return (
          <div key={dot.id} className="flex flex-col items-end gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate(dot.id)}
              aria-label={`Jump to ${dot.label}`}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
            >
              <span
                className={`hidden sm:inline-block font-mono text-[11px] tracking-wider uppercase transition-all duration-200 ${
                  active
                    ? 'opacity-100 text-[#FFB800] translate-x-0'
                    : 'opacity-0 group-hover:opacity-90 text-orange-200 translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {dot.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-3 w-3 bg-[#FF6B00] shadow-[0_0_12px_#FF6B00] ring-2 ring-[#FFB800]/45'
                    : 'h-2 w-2 bg-orange-200/35 group-hover:bg-[#FFB800] group-hover:scale-125'
                }`}
              />
            </button>

            {dot.id === 'payanam' && isProjectActive && (
              <div className="flex flex-col items-end gap-1 pr-0.5 my-0.5 border-r border-[#FF6B00]/35">
                {SCENES.filter((s) => s.group === 'projects').map((proj) => {
                  const subActive = activeId === proj.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onNavigate(proj.id)}
                      aria-label={`Jump to ${proj.label}`}
                      className="flex items-center gap-2 pr-2 py-0.5 text-right focus:outline-none"
                    >
                      <span
                        className={`hidden sm:inline-block font-mono text-[10px] transition-colors ${
                          subActive ? 'text-white' : 'text-orange-200/50 hover:text-orange-100'
                        }`}
                      >
                        {proj.label}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          subActive ? 'bg-[#FFB800] scale-125 shadow-[0_0_8px_#FFB800]' : 'bg-orange-200/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
