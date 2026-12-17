import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, FileText, Wand2, Send } from 'lucide-react';
import { LotusDivider } from './OrnamentalMotifs';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Design',
    description: 'Explore our collection and select your preferred invitation.',
    icon: Palette,
  },
  {
    number: '02',
    title: 'Share Your Details',
    description: 'Submit names, event dates, venue, photographs, and preferred language.',
    icon: FileText,
  },
  {
    number: '03',
    title: 'We Create Your Invitation',
    description: 'Our designers customize your invitation with delicate artistry.',
    icon: Wand2,
  },
  {
    number: '04',
    title: 'Share Your Happiness',
    description: 'Receive your final digital invitation and share it through WhatsApp and social media.',
    icon: Send,
  },
];

export const HowItWorks: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.how-step-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 sm:py-28 bg-[#FFF9F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Effortless Four-Step Process
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
          >
            How It Works
          </h2>
          <LotusDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#6A534A]">
            From selecting your motif to sharing on family WhatsApp groups, we make every step
            graceful and stress-free.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Desktop Animated Connecting Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[1.5px] origin-left bg-gradient-to-r from-[#C8A45D]/20 via-[#C8A45D] to-[#C8A45D]/20"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="how-step-card flex flex-col items-center text-center group"
                >
                  <div className="relative mb-6">
                    <div className="flex h-22 w-22 items-center justify-center rounded-full bg-[#FFFFFF] border-2 border-[#C8A45D]/60 shadow-[0_10px_26px_rgba(200,164,93,0.18)] group-hover:border-[#671F32] group-hover:scale-105 transition-all duration-300">
                      <Icon className="h-8 w-8 text-[#671F32]" />
                    </div>
                    <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#671F32] text-[11px] font-semibold text-[#FFF9F0] border border-[#E2C685]">
                      {step.number}
                    </span>
                  </div>

                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-xl font-semibold text-[#35251F]"
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#6A534A] leading-relaxed max-w-[260px]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
