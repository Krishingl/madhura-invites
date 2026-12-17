import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import { brandLogos } from '../assets/artRegistry';
import { CornerFiligree, LotusDivider, MandalaWatermark, PalaceArchFrame } from './OrnamentalMotifs';
import { siteConfig } from '../config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  tone: 'blush' | 'gold' | 'ivory';
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '8%', size: 12, delay: 0, duration: 14, sway: 28, tone: 'blush' },
  { id: 2, left: '19%', size: 9, delay: 2.5, duration: 16, sway: -22, tone: 'gold' },
  { id: 3, left: '34%', size: 11, delay: 1.2, duration: 15, sway: 24, tone: 'blush' },
  { id: 4, left: '66%', size: 10, delay: 3.1, duration: 17, sway: -26, tone: 'blush' },
  { id: 5, left: '79%', size: 13, delay: 0.8, duration: 13, sway: 20, tone: 'gold' },
  { id: 6, left: '91%', size: 9, delay: 4.2, duration: 16, sway: -18, tone: 'ivory' },
];

const GOLD_SPARKS = [
  { id: 1, left: '14%', top: '26%', size: 4, delay: 0 },
  { id: 2, left: '24%', top: '68%', size: 3, delay: 1.2 },
  { id: 3, left: '38%', top: '18%', size: 5, delay: 2.1 },
  { id: 4, left: '62%', top: '22%', size: 4, delay: 0.7 },
  { id: 5, left: '77%', top: '64%', size: 3.5, delay: 1.8 },
  { id: 6, left: '86%', top: '34%', size: 4.5, delay: 2.6 },
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        archRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.1 }
      )
        .fromTo(
          crestRef.current,
          { opacity: 0, y: 20, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85 },
          '-=0.75'
        )
        .fromTo(
          '.hero-stagger',
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.14 },
          '-=0.55'
        );

      // Gentle ambient petal drift
      gsap.utils.toArray<HTMLElement>('.floating-petal').forEach((petal, idx) => {
        const spec = PETALS[idx];
        if (!spec) return;
        gsap.fromTo(
          petal,
          { y: -40, x: 0, rotation: 0, opacity: 0 },
          {
            y: '105vh',
            x: spec.sway,
            rotation: idx % 2 === 0 ? 180 : -160,
            opacity: 0.72,
            duration: spec.duration,
            delay: spec.delay,
            repeat: -1,
            ease: 'none',
          }
        );
      });

      // Slow golden dust shimmer
      gsap.utils.toArray<HTMLElement>('.gold-spark').forEach((spark, idx) => {
        gsap.to(spark, {
          y: idx % 2 === 0 ? -18 : 18,
          opacity: 0.85,
          scale: 1.25,
          duration: 3.4 + idx * 0.4,
          delay: idx * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Subtle scroll parallax on the ornamental arch & content
      gsap.to(archRef.current, {
        y: 44,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FFF9F0] paper-texture flex items-center justify-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle Mandala Watermarks on Left & Right */}
      <MandalaWatermark className="hidden md:block absolute -left-24 top-24 w-72 h-72 opacity-20" />
      <MandalaWatermark className="hidden md:block absolute -right-24 bottom-12 w-80 h-80 opacity-20" />

      {/* Palace Ornamental Arch Frame */}
      <div
        ref={archRef}
        className="pointer-events-none absolute inset-x-3 sm:inset-x-8 lg:inset-x-16 top-20 bottom-6 max-w-6xl mx-auto"
      >
        <PalaceArchFrame className="h-full w-full" />
        <CornerFiligree position="tl" className="absolute -top-1 -left-1 w-14 h-14 sm:w-20 sm:h-20" />
        <CornerFiligree position="tr" className="absolute -top-1 -right-1 w-14 h-14 sm:w-20 sm:h-20" />
        <CornerFiligree position="bl" className="absolute -bottom-1 -left-1 w-14 h-14 sm:w-20 sm:h-20" />
        <CornerFiligree position="br" className="absolute -bottom-1 -right-1 w-14 h-14 sm:w-20 sm:h-20" />
      </div>

      {/* Floating Flower Petals (lightweight, disabled automatically under reduced motion) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PETALS.map((petal) => (
          <svg
            key={petal.id}
            className="floating-petal absolute -top-10 opacity-0"
            style={{ left: petal.left, width: petal.size, height: petal.size * 1.4 }}
            viewBox="0 0 20 28"
            fill="none"
          >
            <path
              d="M10 1C15 7 18 14 14 22C11.5 26.5 8.5 26.5 6 22C2 14 5 7 10 1Z"
              fill={
                petal.tone === 'blush'
                  ? 'rgba(235, 207, 208, 0.72)'
                  : petal.tone === 'gold'
                    ? 'rgba(200, 164, 93, 0.35)'
                    : 'rgba(255, 255, 255, 0.85)'
              }
              stroke="rgba(200, 164, 93, 0.35)"
              strokeWidth="0.7"
            />
          </svg>
        ))}

        {/* Golden Particles */}
        {GOLD_SPARKS.map((spark) => (
          <span
            key={spark.id}
            className="gold-spark absolute rounded-full bg-[#C8A45D] opacity-35 shadow-[0_0_8px_rgba(200,164,93,0.6)]"
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
            }}
          />
        ))}
      </div>

      {/* Main Centered Hero Composition */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 text-center flex flex-col items-center"
      >
        {/* Official Brand Crest */}
        <div ref={crestRef} className="mb-4 sm:mb-5">
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute -inset-3 rounded-full bg-[#EBCFD0]/30 blur-xl" aria-hidden="true" />
            <img
              src={brandLogos.crestIcon}
              alt="Madhura Invites Royal Crest"
              className="relative h-20 sm:h-24 md:h-28 w-auto object-contain drop-shadow-[0_6px_14px_rgba(53,37,31,0.12)]"
            />
          </div>
        </div>

        {/* Auspicious Brand Kicker */}
        <p className="hero-stagger text-xs sm:text-sm uppercase tracking-[0.28em] text-[#671F32] font-semibold mb-3">
          {siteConfig.brandName} • {siteConfig.tagline}
        </p>

        {/* Main Hero Headline */}
        <h1
          style={{ fontFamily: 'var(--font-serif)' }}
          className="hero-stagger text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-semibold text-[#35251F] leading-[1.12] tracking-tight max-w-3xl"
        >
          Every Celebration Deserves a{' '}
          <span className="italic text-[#671F32] font-normal">Beautiful</span> Invitation.
        </h1>

        <div className="hero-stagger my-5">
          <LotusDivider />
        </div>

        {/* Hero Subheading */}
        <p className="hero-stagger text-base sm:text-lg md:text-xl text-[#6A534A] max-w-2xl leading-relaxed font-normal">
          Discover beautifully crafted digital invitations that turn your special moments into
          unforgettable memories.
        </p>

        {/* CTA Buttons */}
        <div className="hero-stagger mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => scrollTo('#invitations')}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#671F32] px-8 py-4 text-sm sm:text-base font-medium text-[#FFF9F0] shadow-[0_12px_28px_rgba(103,31,50,0.24)] hover:bg-[#4A0C16] transition-all duration-300 border border-[#C8A45D]/50 cursor-pointer"
          >
            Explore Invitations
            <ArrowRight className="h-4 w-4 text-[#E2C685] transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('#contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C8A45D] bg-[#FFFFFF]/85 px-8 py-4 text-sm sm:text-base font-medium text-[#35251F] hover:bg-[#EBCFD0]/40 hover:border-[#671F32] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#C8A45D]" />
            Create Your Invitation
          </button>
        </div>

        {/* Subtle Craft Assurances */}
        <div className="hero-stagger mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#6A534A]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
            Marathi, Hindi &amp; English
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
            WhatsApp &amp; Interactive Video Formats
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
            100% Paperless Craftsmanship
          </span>
        </div>
      </div>
    </section>
  );
};
