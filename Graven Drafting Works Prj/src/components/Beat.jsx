import { ArrowRight, BookOpen } from 'lucide-react';
import { useBeatActive } from '../hooks/useBeatActive';

const SIDE_STYLES = {
  left: { col: 'items-start text-left', row: 'justify-start', block: 'mr-auto' },
  right: { col: 'items-end text-right', row: 'justify-end', block: 'ml-auto' },
  center: { col: 'items-center text-center', row: 'justify-center', block: 'mx-auto' },
};

export default function Beat({ beat, progress }) {
  const [start, end] = beat.progress;
  const { active, playKey } = useBeatActive(progress, start, end);
  const side = SIDE_STYLES[beat.side] ?? SIDE_STYLES.left;

  return (
    <div
      className={`absolute inset-0 z-10 flex flex-col justify-center px-4 sm:px-6 md:px-12 pointer-events-none transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div key={playKey} className={`flex flex-col max-w-xl w-full ${side.col} ${side.block}`}>
        <p
          className="font-mono-label text-[11px] tracking-[0.32em] uppercase text-[#9aa4ae] mb-4 animate-blur-fade-up"
          style={{ animationDelay: '0ms' }}
        >
          {beat.kicker}
        </p>

        <div className="rule w-28 mb-6 animate-draw-line" style={{ animationDelay: '120ms' }} />

        <h2
          className="font-light tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl md:text-6xl animate-blur-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          {beat.headingPre}
          {beat.headingHighlight && <span className="text-[#9aa4ae]">{beat.headingHighlight}</span>}
          {beat.headingPost}
        </h2>

        <p
          className="text-base sm:text-lg text-white/60 mt-4 animate-blur-fade-up"
          style={{ animationDelay: '320ms' }}
        >
          {beat.sub}
        </p>

        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center ${side.row} gap-3 sm:gap-0 mt-8 animate-blur-fade-up`}
          style={{ animationDelay: '440ms' }}
        >
          {beat.specs.map((spec, i) => (
            <div key={spec.label} className="flex items-center">
              {i > 0 && (
                <>
                  <div className="rule w-full sm:hidden my-3" />
                  <div className="rule-v hidden sm:block h-8 mx-6" />
                </>
              )}
              <span className="font-mono-label text-[11px] tracking-[0.2em] uppercase">
                <span className="dim-label">{spec.label}</span>
                <span className="text-white/80 ml-2">{spec.value}</span>
              </span>
            </div>
          ))}
        </div>

        {beat.cta && (
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#9aa4ae] text-[#0c0f13] px-7 py-3 font-medium pointer-events-auto animate-blur-fade-up"
              style={{ animationDelay: '560ms' }}
            >
              See the work
              <ArrowRight size={18} />
            </a>
            <a
              href="#method"
              className="liquid-glass inline-flex items-center gap-2 rounded-full text-white px-7 py-3 pointer-events-auto animate-blur-fade-up"
              style={{ animationDelay: '680ms' }}
            >
              Read the method
              <BookOpen size={18} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
