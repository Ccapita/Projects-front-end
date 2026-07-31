import { Ruler, PencilRuler, Sparkles, ChevronsDown } from 'lucide-react';
import { useBeatActive } from '../hooks/useBeatActive';

export default function Hero({ progress }) {
  const { active, playKey } = useBeatActive(progress, 0, 0.06);

  return (
    <div
      className={`absolute inset-0 z-10 flex flex-col justify-end items-start text-left pb-20 md:pb-28 px-4 sm:px-6 md:px-12 pointer-events-none transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div key={playKey} className="max-w-3xl w-full">
        <div
          className="flex flex-wrap gap-x-6 gap-y-2 mb-6 font-mono-label text-[11px] tracking-[0.24em] uppercase text-white/50 animate-blur-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          <span className="flex items-center gap-2">
            <Ruler size={14} /> SCALE 1:1
          </span>
          <span className="flex items-center gap-2">
            <PencilRuler size={14} /> SHEET 01 OF 06
          </span>
          <span className="flex items-center gap-2">
            <Sparkles size={14} /> REV. A
          </span>
        </div>

        <div className="rule w-[120px] mb-6 animate-draw-line" style={{ animationDelay: '350ms' }} />

        <p
          className="font-mono-label text-[11px] tracking-[0.32em] uppercase text-[#9aa4ae] mb-4 animate-blur-fade-up"
          style={{ animationDelay: '380ms' }}
        >
          GRAVEN / DRAFTING WORKS
        </p>

        <h1
          className="font-light tracking-[-0.03em] leading-[0.95] text-5xl sm:text-6xl md:text-7xl lg:text-8xl animate-blur-fade-up"
          style={{ animationDelay: '450ms' }}
        >
          <span className="text-[#9aa4ae]">Drawn</span> before it&apos;s built.
        </h1>

        <p
          className="text-base sm:text-lg text-white/60 max-w-lg mt-5 animate-blur-fade-up"
          style={{ animationDelay: '560ms' }}
        >
          Every object begins as a line. Scroll to watch the draft take shape.
        </p>

        <div
          className="flex items-center gap-2 mt-8 font-mono-label text-[11px] tracking-[0.3em] text-white/40 animate-blur-fade-up"
          style={{ animationDelay: '680ms' }}
        >
          SCROLL TO TRACE
          <ChevronsDown size={16} className="animate-chevron-bounce" />
        </div>
      </div>
    </div>
  );
}
