import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getLenis } from '@/hooks/useLenis';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    if (labelRef.current) {
      tl.to(labelRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }

    if (titleRef.current) {
      tl.to(
        titleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.5'
      );
    }

    if (subtitleRef.current) {
      tl.to(
        subtitleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.6'
      );
    }

    if (ctaRef.current) {
      tl.to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.5'
      );
    }

    if (chevronRef.current) {
      tl.to(
        chevronRef.current,
        {
          opacity: 0.6,
          duration: 0.6,
          ease: 'power2.out',
        },
        '-=0.3'
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  const handleScrollDown = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo('#geo', { offset: -64 });
    } else {
      const el = document.querySelector('#geo');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Video / Image Background */}
      {isMobile ? (
        <img
          src="/images/genshin-hero-poster.jpg"
          alt="Ли Юэ — золотая гавань"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/genshin-hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/genshin-hero-video.mp4" type="video/mp4" />
        </video>
      )}

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(26,24,20,0.3) 0%, rgba(26,24,20,0.6) 60%, rgba(26,24,20,1) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <span
          ref={labelRef}
          className="text-caption opacity-0 translate-y-4"
          style={{
            color: 'var(--color-primary-light)',
            letterSpacing: '0.2em',
            marginBottom: '16px',
          }}
        >
          GENSHIN IMPACT
        </span>

        <h1
          ref={titleRef}
          className="font-display font-bold opacity-0 translate-y-10"
          style={{
            fontSize: 'clamp(48px, 6vw, 80px)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            textShadow: '0 4px 24px rgba(0,0,0,0.5)',
          }}
        >
          Элемент Гео
        </h1>

        <p
          ref={subtitleRef}
          className="font-body opacity-0 translate-y-6"
          style={{
            fontSize: '18px',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            margin: '24px auto 0',
          }}
        >
          Сила камня, контрактов и вечности. Исследуй мир Гео вместе с нами.
        </p>

        <button
          ref={ctaRef}
          onClick={handleScrollDown}
          className="btn-outline mt-8 opacity-0 translate-y-4"
        >
          Узнать больше
        </button>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0"
      >
        <ChevronDown
          size={28}
          className="animate-bounce-slow"
          style={{ color: 'var(--color-primary-light)' }}
        />
      </div>
    </section>
  );
}
