import { getLenis } from '@/hooks/useLenis';

const navLinks = [
  { label: 'Главная', target: '#hero' },
  { label: 'О Гео', target: '#geo' },
  { label: 'Персонажи', target: '#characters' },
  { label: 'Ли Юэ', target: '#gallery' },
  { label: 'Галерея', target: '#gallery' },
];

const gameLinks = [
  { label: 'Официальный сайт', href: 'https://genshin.hoyoverse.com/ru' },
  { label: 'Скачать', href: 'https://genshin.hoyoverse.com/ru/download' },
  { label: 'HoYoLAB', href: 'https://www.hoyolab.com/' },
  { label: 'Коды', href: 'https://www.hoyolab.com/genshin/gift' },
];

const communityLinks = [
  { label: 'Reddit', href: 'https://www.reddit.com/r/Genshin_Impact/' },
  { label: 'Discord', href: 'https://discord.gg/genshinimpact' },
  { label: 'ВКонтакте', href: 'https://vk.com/genshinimpact' },
  { label: 'Twitter/X', href: 'https://x.com/GenshinImpact' },
];

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4
        className="text-caption mb-4"
        style={{ color: 'var(--color-text-tertiary)' }}
      >
        {title}
      </h4>
      {children}
    </div>
  );
}

export default function Footer() {
  const handleNavClick = (target: string) => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -64 });
    } else {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bg)',
        padding: '80px var(--page-padding-x) 40px',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1 — About */}
          <FooterColumn title="">
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L22 12L12 22L2 12L12 2Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <path d="M12 6L18 12L12 18L6 12L12 6Z" fill="currentColor" />
                <path
                  d="M12 9L15 12L12 15L9 12L12 9Z"
                  fill="var(--color-bg)"
                />
              </svg>
              <span
                className="font-display font-semibold"
                style={{ color: 'var(--color-primary)' }}
              >
                GEO | LIYUE
              </span>
            </div>
            <p
              className="font-body"
              style={{
                fontSize: '14px',
                lineHeight: 1.7,
                color: 'var(--color-text-secondary)',
              }}
            >
              Фан-сайт, посвящённый элементу Гео и региону Ли Юэ в мире Genshin
              Impact.
            </p>
          </FooterColumn>

          {/* Column 2 — Navigation */}
          <FooterColumn title="НАВИГАЦИЯ">
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.target)}
                    className="font-body text-sm transition-colors duration-300 hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </FooterColumn>

          {/* Column 3 — Game */}
          <FooterColumn title="ИГРА">
            <ul className="space-y-2.5">
              {gameLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm transition-colors duration-300 hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          {/* Column 4 — Community */}
          <FooterColumn title="СООБЩЕСТВО">
            <ul className="space-y-2.5">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm transition-colors duration-300 hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-6"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <span
            className="text-caption"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            © 2025 Genshin Impact Fan Site. Неофициальный сайт.
          </span>
          <span
            className="text-caption"
            style={{ color: 'var(--color-text-tertiary)' }}
          >
            Создано с любовью к Тейвату
          </span>
        </div>
      </div>
    </footer>
  );
}
