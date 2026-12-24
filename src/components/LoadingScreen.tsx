import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';

interface LoadingScreenProps {
  onReady?: () => void;
}

export function LoadingScreen({ onReady }: LoadingScreenProps) {
  const { progress, active } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = active ? Math.max(progress, 15) : 100;
    const timer = window.setInterval(() => {
      setDisplayProgress((prev) => {
        const next = prev + (target - prev) * 0.22;
        if (target >= 100 && next > 99.2) {
          window.clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 30);
    return () => window.clearInterval(timer);
  }, [progress, active]);

  useEffect(() => {
    if (displayProgress >= 100) {
      const t = window.setTimeout(() => {
        setHidden(true);
        onReady?.();
      }, 320);
      return () => window.clearTimeout(t);
    }
  }, [displayProgress, onReady]);

  if (hidden) return null;

  const pct = Math.round(displayProgress);

  return (
    <div
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070302] transition-opacity duration-500 ${
        displayProgress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div className="h-14 w-14 rounded-2xl border border-[#FF6B00]/50 bg-[#FF6B00]/15 flex items-center justify-center shadow-[0_0_35px_rgba(255,107,0,0.35)]">
          <div className="h-5 w-5 rotate-45 rounded-sm bg-gradient-to-br from-[#FFB800] to-[#FF2E00] animate-pulse" />
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#FFB800]">
            Inside the App Universe
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            SUNDARESWARAN B
          </h2>
        </div>

        <div className="w-64 sm:w-72">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-orange-950/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF2E00] via-[#FF6B00] to-[#FFB800] transition-all duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
            <span>Building widget tree</span>
            <span>{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
