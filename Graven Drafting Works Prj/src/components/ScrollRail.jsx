import { getRailLabel } from '../data';

export default function ScrollRail({ progress }) {
  const label = getRailLabel(progress);

  return (
    <div className="hidden lg:flex flex-col items-center gap-3 fixed right-6 top-1/2 -translate-y-1/2 z-40">
      <div className="relative w-[2px] h-40 bg-white/10 rounded-full overflow-hidden">
        <div
          className="absolute bottom-0 left-0 w-full bg-[#9aa4ae]"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <span className="font-mono-label text-[10px] tracking-[0.25em] uppercase text-white/45 max-w-[90px] text-center">
        {label}
      </span>
    </div>
  );
}
