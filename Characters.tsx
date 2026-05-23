import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Star, Sword, Shield } from 'lucide-react';

const characters = [
  {
    image: '/images/zhongli.jpg',
    name: 'Чжун Ли',
    title: 'Неподвижный Щит',
    description:
      'Бывший Архонт Гео, правивший Ли Юэ более 6000 лет. Ныне живёт среди смертных, наблюдая за миром.',
    rarity: 5,
    weapon: 'Копьё',
    role: 'Щит / Контроль',
  },
  {
    image: '/images/ningguang.jpg',
    name: 'Нин Гуан',
    title: 'Тень Нефритового Камня',
    description:
      'Верховная дева Ли Юэ и глава Цисин. Обладает острым умом и неограниченной амбицией.',
    rarity: 4,
    weapon: 'Катализатор',
    role: 'Урон / Поддержка',
  },
  {
    image: '/images/albedo.png',
    name: 'Альбедо',
    title: 'Крейцкамнфюрст',
    description:
      'Главный алхимик Ордо Фавониус и капитан исследовательского отряда. Гений, изучающий природу мира.',
    rarity: 5,
    weapon: 'Меч',
    role: 'Урон / Поддержка',
  },
];

function CharacterCard({
  character,
}: {
  character: (typeof characters)[0];
}) {
  return (
    <div
      data-reveal-child
      className="group relative overflow-hidden transition-all duration-500"
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Image Area */}
      <div className="relative overflow-hidden" style={{ height: '320px' }}>
        <img
          src={character.image}
          alt={`${character.name} — ${character.title}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, var(--color-surface) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Content Area */}
      <div style={{ padding: 'var(--card-padding)' }}>
        {/* Element Badge */}
        <span
          className="inline-block text-caption"
          style={{
            backgroundColor: 'rgba(250, 182, 50, 0.15)',
            color: 'var(--color-geo)',
            padding: '4px 12px',
            borderRadius: '100px',
          }}
        >
          ГЕО
        </span>

        <h3
          className="font-display font-semibold mt-3"
          style={{
            fontSize: 'clamp(24px, 2.5vw, 32px)',
            lineHeight: 1.2,
            color: 'var(--color-text)',
          }}
        >
          {character.name}
        </h3>

        <span
          className="text-caption block mt-1"
          style={{ color: 'var(--color-text-tertiary)' }}
        >
          {character.title}
        </span>

        <p
          className="font-body mt-3"
          style={{
            fontSize: '14px',
            lineHeight: 1.6,
            color: 'var(--color-text-secondary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {character.description}
        </p>

        {/* Stats Row */}
        <div
          className="flex flex-wrap gap-4 mt-4 pt-4"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <div className="flex items-center gap-1.5">
            <Star
              size={14}
              style={{ color: 'var(--color-primary)', fill: 'var(--color-primary)' }}
            />
            <span
              className="font-body text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {'⭐'.repeat(character.rarity)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Sword size={14} style={{ color: 'var(--color-primary)' }} />
            <span
              className="font-body text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {character.weapon}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Shield size={14} style={{ color: 'var(--color-primary)' }} />
            <span
              className="font-body text-sm"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {character.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Characters() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>({
    y: 40,
    stagger: 0.15,
    start: 'top 75%',
  });

  return (
    <section
      id="characters"
      style={{
        padding: 'var(--section-padding-y) var(--page-padding-x)',
        backgroundColor: 'var(--color-bg-light)',
      }}
    >
      <div className="container-custom">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <span
            data-reveal-child
            className="text-caption block"
            style={{ color: 'var(--color-primary)', marginBottom: '12px' }}
          >
            ПЕРСОНАЖИ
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
            Властители Гео
          </h2>

          <p
            data-reveal-child
            className="font-body mt-3"
            style={{
              fontSize: '18px',
              lineHeight: 1.7,
              color: 'var(--color-text-secondary)',
              maxWidth: '600px',
            }}
          >
            Встретьте персонажей, наделённых силой Гео элемента. Каждый из них
            уникален и обладает особыми способностями.
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          style={{ gap: 'var(--grid-gap)' }}
        >
          {characters.map((character) => (
            <CharacterCard key={character.name} character={character} />
          ))}
        </div>
      </div>
    </section>
  );
}
