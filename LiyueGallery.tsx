import { useScrollReveal } from '@/hooks/useScrollReveal';

const galleryItems = [
  {
    image: '/images/liyue-jade.jpg',
    title: 'Нефритовая камера',
    description: 'Летающий дворец, символ власти и процветания Ли Юэ.',
  },
  {
    image: '/images/liyue-valley.png',
    title: 'Долина Бифэн',
    description: 'Живописные рисовые террасы у подножия гор.',
  },
  {
    image: '/images/liyue-harbor.png',
    title: 'Гавань Ли Юэ',
    description: 'Оживлённый порт, где пересекаются пути торговцев со всего света.',
  },
  {
    image: '/images/liyue-mountains.png',
    title: 'Горы Аоцзан',
    description: 'Величественные пики, где обитают Адепты.',
  },
];

function GalleryItem({
  item,
}: {
  item: (typeof galleryItems)[0];
}) {
  return (
    <div
      data-reveal-child
      className="group relative overflow-hidden cursor-pointer"
      style={{ borderRadius: '12px', aspectRatio: '16/10' }}
    >
      <img
        src={item.image}
        alt={`${item.title} — ${item.description}`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background:
            'linear-gradient(to top, rgba(26,24,20,0.8) 0%, rgba(26,24,20,0) 50%)',
        }}
      />

      {/* Text */}
      <div className="absolute bottom-0 left-0 p-6 z-10">
        <h3
          className="font-display font-semibold"
          style={{
            fontSize: 'clamp(20px, 2vw, 28px)',
            lineHeight: 1.2,
            color: 'var(--color-text)',
          }}
        >
          {item.title}
        </h3>
        <p
          className="font-body mt-1"
          style={{
            fontSize: '14px',
            lineHeight: 1.5,
            color: 'var(--color-text-secondary)',
          }}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function LiyueGallery() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>({
    y: 0,
    scale: 0.95,
    stagger: 0.12,
    start: 'top 80%',
  });

  return (
    <section
      id="gallery"
      style={{
        padding: 'var(--section-padding-y) 0',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="text-center"
        style={{ padding: '0 var(--page-padding-x)' }}
      >
        <span
          data-reveal-child
          className="text-caption block"
          style={{ color: 'var(--color-primary)', marginBottom: '12px' }}
        >
          РЕГИОН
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
          Ли Юэ — золотая гавань
        </h2>

        <p
          data-reveal-child
          className="font-body mt-3 mx-auto"
          style={{
            fontSize: '18px',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            maxWidth: '550px',
          }}
        >
          Портовый город у подножия небесных гор, где торговля и традиции идут
          рука об руку.
        </p>
      </div>

      {/* Gallery Grid */}
      <div
        ref={gridRef}
        className="container-custom"
        style={{ marginTop: '48px' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
          {galleryItems.map((item) => (
            <GalleryItem key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
