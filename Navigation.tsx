import { useState, useEffect } from 'react';
import { getLenis } from '@/hooks/useLenis';

const navLinks = [
  { label: 'Главная', target: '#hero' },
  { label: 'Гео', target: '#geo' },
  { label: 'Персонажи', target: '#characters' },
  { label: 'Ли Юэ', target: '#gallery' },
  { label: 'Галерея', target: '#gallery' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target: string) => {
    setMobileOpen(false);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(26,24,20,0.95)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
        style={{ padding: '0 var(--page-padding-x)' }}
      >
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#hero')}
          className="flex items-center gap-2 text-caption"
          style={{ color: 'var(--color-primary)' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L22 12L12 22L2 12L12 2Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M12 6L18 12L12 18L6 12L12 6Z"
              fill="currentColor"
            />
            <path
              d="M12 9L15 12L12 15L9 12L12 9Z"
              fill="var(--color-bg)"
            />
          </svg>
          <span>GEO | LIYUE</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.target)}
              className="text-sm font-medium transition-colors duration-300 hover:text-[var(--color-text)]"
              style={{ color: 'var(--color-text-secondary)', letterSpacing: '0.02em' }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="https://genshin.hoyoverse.com/ru"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex btn-primary"
        >
          Скачать игру
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Открыть меню"
        >
          <span className="block w-6 h-0.5 bg-[var(--color-primary)]" />
          <span className="block w-6 h-0.5 bg-[var(--color-primary)]" />
          <span className="block w-6 h-0.5 bg-[var(--color-primary)]" />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-4 right-4 p-2"
            aria-label="Закрыть меню"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>

          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.target)}
              className="font-display text-2xl transition-colors duration-300 hover:text-[var(--color-primary)]"
              style={{ color: 'var(--color-text)' }}
            >
              {link.label}
            </button>
          ))}

          <a
            href="https://genshin.hoyoverse.com/ru"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4"
          >
            Скачать игру
          </a>
        </div>
      )}
    </>
  );
}
