import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, Globe, Crown, Feather } from 'lucide-react';
import {
  SIGNATURE_EXPERIENCES,
  INVITATION_DESIGNS,
  type InvitationCategory,
} from '../data/invitations';
import { InvitationArtwork } from './InvitationArtwork';
import { LotusDivider } from './OrnamentalMotifs';

gsap.registerPlugin(ScrollTrigger);

interface SignatureExperiencesProps {
  onExploreCategory: (category: InvitationCategory) => void;
  onOpenLiveExperience: (mode: 'traditional' | 'modern' | 'animated' | 'website') => void;
}

const EXPERIENCE_ICONS = {
  A: Crown,
  B: Feather,
  C: Play,
  D: Globe,
};

export const SignatureExperiences: React.FC<SignatureExperiencesProps> = ({
  onExploreCategory,
  onOpenLiveExperience,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.experience-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleExplore = (key: 'A' | 'B' | 'C' | 'D', category: InvitationCategory) => {
    if (key === 'C') {
      onOpenLiveExperience('animated');
      return;
    }
    if (key === 'D') {
      onOpenLiveExperience('website');
      return;
    }
    onExploreCategory(category);
  };

  return (
    <section
      id="wedding-experiences"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#F7EFE2]/70 border-y border-[#C8A45D]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Signature Wedding Experiences
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F] leading-tight"
          >
            Four Distinct Ways to Invite Your Loved Ones
          </h2>
          <LotusDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#6A534A] leading-relaxed">
            Whether your celebration is rooted in royal palace traditions or refined modern
            minimalism, every format is thoughtfully tailored for heartfelt sharing.
          </p>
        </div>

        {/* 4 Experience Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SIGNATURE_EXPERIENCES.map((exp) => {
            const Icon = EXPERIENCE_ICONS[exp.key];
            const sampleDesign =
              INVITATION_DESIGNS.find((d) => d.imageKey === exp.imageKey) ?? INVITATION_DESIGNS[0];

            return (
              <div
                key={exp.key}
                className="experience-card group relative overflow-hidden rounded-3xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-5 sm:p-6 shadow-[0_12px_34px_rgba(53,37,31,0.06)] hover:shadow-[0_20px_48px_rgba(103,31,50,0.12)] transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
              >
                {/* Left Mini Stationery Preview */}
                <div className="sm:col-span-5 relative rounded-2xl overflow-hidden border border-[#C8A45D]/30 shadow-sm">
                  <InvitationArtwork design={sampleDesign} compact />
                  {exp.key === 'C' && (
                    <div className="absolute inset-0 flex items-end justify-center p-3 bg-gradient-to-t from-[#35251F]/65 via-transparent to-transparent">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F0]/95 px-3 py-1 text-[11px] font-semibold text-[#671F32]">
                        <Play className="h-3 w-3 fill-[#671F32]" /> Video Preview
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Editorial Details */}
                <div className="sm:col-span-7 flex flex-col justify-between h-full py-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBCFD0]/55 px-3 py-1 text-xs font-semibold text-[#671F32]">
                        <Icon className="h-3.5 w-3.5" />
                        Experience {exp.key}
                      </span>
                    </div>

                    <h3
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className="mt-3 text-xl sm:text-2xl font-semibold text-[#35251F]"
                    >
                      {exp.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#6A534A] leading-relaxed">{exp.summary}</p>

                    <ul className="mt-4 space-y-1.5">
                      {exp.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#35251F]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleExplore(exp.key, exp.categoryFilter)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#671F32] bg-transparent px-5 py-2.5 text-xs sm:text-sm font-medium text-[#671F32] hover:bg-[#671F32] hover:text-[#FFF9F0] transition-all duration-300 cursor-pointer"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
