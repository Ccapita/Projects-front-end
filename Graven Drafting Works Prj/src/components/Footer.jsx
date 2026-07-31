import { NAV_LINKS } from '../data';

export default function Footer() {
  return (
    <footer className="relative bg-[#0c0f13]">
      <div className="rule w-full" />
      <div className="px-6 md:px-12 py-10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/40">
        <div className="flex items-center gap-3">
          <span className="tracking-[0.12em] font-light text-white/70">GRAVEN</span>
          <span>— DRAFTING WORKS · SHEET SET 0001</span>
        </div>
        <div className="font-mono-label tracking-[0.15em] uppercase">{NAV_LINKS.join(' · ')}</div>
      </div>
    </footer>
  );
}
