import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function GeoBanner() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 20 });

  return (
    <section
      style={{
        padding: '64px var(--page-padding-x)',
        background:
          'linear-gradient(135deg, rgba(200, 164, 92, 0.1) 0%, rgba(250, 182, 50, 0.05) 100%)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div ref={ref} className="container-custom text-center" style={{ maxWidth: '900px' }}>
        <blockquote data-reveal-child>
          <p
            className="font-display italic font-semibold"
            style={{
              fontSize: 'clamp(22px, 3vw, 32px)',
              lineHeight: 1.3,
              color: 'var(--color-text)',
            }}
          >
            «Вино вкусно. Пейзаж прекрасен. Время — неподходящее. Но... как
            насчёт ещё одной чашки?»
          </p>
          <footer
            className="font-body mt-4"
            style={{ fontSize: '16px', color: 'var(--color-primary)' }}
          >
            — Чжун Ли
          </footer>
        </blockquote>

        <div
          data-reveal-child
          className="flex flex-wrap items-center justify-center gap-4 mt-8"
        >
          <a
            href="https://genshin.hoyoverse.com/ru"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Скачать Genshin Impact
          </a>

          <a
            href="https://genshin.hoyoverse.com/ru"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Официальный сайт
          </a>
        </div>
      </div>
    </section>
  );
}
