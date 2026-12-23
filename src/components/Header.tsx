import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { href: '#gallery', label: 'Галерея' },
  { href: '#process', label: 'О съёмке' },
  { href: '#gear', label: 'Сетап' },
  { href: '#stats', label: 'Статистика' },
];

export function Header({ onOpenContact }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0A0A0B]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0A0A0B]/80 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-[#F4F3EF] transition-colors hover:text-[#E5A93B] whitespace-nowrap shrink-0"
        >
          {PROFILE.handle}
        </a>

        <nav aria-label="Основная навигация" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F3EF] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-lg bg-[#E5A93B] px-4 py-2 text-xs font-semibold text-[#0A0A0B] transition-colors hover:bg-[#f0b94f] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Связаться
        </button>
      </div>
    </header>
  );
}
