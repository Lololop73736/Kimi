import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function AboutGeo() {
  const leftRef = useScrollReveal<HTMLDivElement>({ x: -30, y: 0 });
  const rightRef = useScrollReveal<HTMLDivElement>({ x: 30, y: 0 });

  return (
    <section
      id="geo"
      style={{
        padding: 'var(--section-padding-y) var(--page-padding-x)',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div ref={leftRef} className="relative">
            {/* Decorative watermark */}
            <img
              src="/images/geo-element-icon.png"
              alt=""
              className="absolute pointer-events-none select-none"
              style={{
                width: '200px',
                opacity: 0.08,
                top: '-40px',
                right: '-20px',
              }}
            />

            <span
              data-reveal-child
              className="text-caption block"
              style={{ color: 'var(--color-primary)', marginBottom: '16px' }}
            >
              ЭЛЕМЕНТ
            </span>

            <h2
              data-reveal-child
              className="font-display font-bold"
              style={{
                fontSize: 'clamp(32px, 4vw, 48px)',
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
                color: 'var(--color-text)',
              }}
            >
              Гео — сила земли
            </h2>

            <div className="mt-6 space-y-4">
              <p
                data-reveal-child
                className="font-body"
                style={{
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--color-text-secondary)',
                }}
              >
                Гео — один из семи элементов Тейвата, олицетворяющий силу
                камня, стабильность и непоколебимость.
              </p>

              <p
                data-reveal-child
                className="font-body"
                style={{
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--color-text-secondary)',
                }}
              >
                Персонажи с Гео глазом божества могут создавать геокристаллы,
                конструкции и щиты, защищающие от вражеских атак.
              </p>

              <p
                data-reveal-child
                className="font-body"
                style={{
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--color-text-secondary)',
                }}
              >
                Реакция Гео с другими элементами — Кристаллизация — создаёт
                кристаллы, подбирая которые персонаж получает элементальный
                щит.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="flex flex-col items-center">
            <div
              data-reveal-child
              className="w-full flex justify-center"
              style={{
                border: '2px solid var(--color-border)',
                borderRadius: '12px',
                padding: '24px',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <img
                src="/images/geo-element-icon.png"
                alt="Символ элемента Гео — золотой ромб с вложенными линиями"
                style={{ maxWidth: '280px', width: '100%' }}
              />
            </div>

            {/* Stats Row */}
            <div
              data-reveal-child
              className="grid grid-cols-3 w-full mt-8"
              style={{ borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}
            >
              <div className="text-center" style={{ borderRight: '1px solid var(--color-border)' }}>
                <span
                  className="font-display font-semibold block"
                  style={{ fontSize: 'clamp(24px, 2.5vw, 32px)', color: 'var(--color-text)' }}
                >
                  7
                </span>
                <span className="text-caption" style={{ color: 'var(--color-text-tertiary)' }}>
                  Элементов
                </span>
              </div>

              <div className="text-center" style={{ borderRight: '1px solid var(--color-border)' }}>
                <span
                  className="font-display font-semibold block"
                  style={{ fontSize: 'clamp(24px, 2.5vw, 32px)', color: 'var(--color-text)' }}
                >
                  11
                </span>
                <span className="text-caption" style={{ color: 'var(--color-text-tertiary)' }}>
                  Гео персонажей
                </span>
              </div>

              <div className="text-center">
                <span
                  className="font-display font-semibold block"
                  style={{ fontSize: 'clamp(18px, 2vw, 24px)', color: 'var(--color-text)' }}
                >
                  Кристаллизация
                </span>
                <span className="text-caption" style={{ color: 'var(--color-text-tertiary)' }}>
                  Реакция
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
