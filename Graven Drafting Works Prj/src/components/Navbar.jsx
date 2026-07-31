import { useState } from 'react';
import { Menu, X, PenLine } from 'lucide-react';
import { NAV_LINKS } from '../data';

const toHref = (link) => `#${link.toLowerCase().replace(/\s+/g, '-')}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
        <div className="flex items-baseline gap-3 animate-blur-fade-up" style={{ animationDelay: '0ms' }}>
          <span className="text-lg md:text-xl tracking-[0.12em] font-light">GRAVEN</span>
          <span className="hidden sm:inline font-mono-label text-[10px] tracking-[0.3em] text-[#9aa4ae]">
            / DRAFTING WORKS
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href={toHref(link)}
              className="text-sm text-white/70 hover:text-white transition-colors animate-blur-fade-up"
              style={{ animationDelay: `${100 + i * 50}ms` }}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden lg:inline-flex liquid-glass items-center gap-2 rounded-full px-5 py-2 text-sm text-white animate-blur-fade-up"
            style={{ animationDelay: '300ms' }}
          >
            <PenLine size={16} />
            Start a drawing
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="lg:hidden liquid-glass w-10 h-10 rounded-full flex items-center justify-center animate-blur-fade-up"
            style={{ animationDelay: '300ms' }}
          >
            <span className="relative w-4 h-4 block">
              <Menu
                size={16}
                className={`absolute inset-0 transition-all duration-500 ${
                  open ? 'opacity-0 rotate-180 scale-50' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                size={16}
                className={`absolute inset-0 transition-all duration-500 ${
                  open ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-50'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? 'max-h-80' : 'max-h-0'
        }`}
      >
        <div className="bg-[#0c0f13]/95 backdrop-blur px-4 sm:px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={toHref(link)}
              onClick={() => setOpen(false)}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
