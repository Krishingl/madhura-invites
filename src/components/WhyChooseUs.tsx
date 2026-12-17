import React from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  Sparkles,
  IndianRupee,
  Film,
  Languages,
  Share2,
  Clock,
} from 'lucide-react';
import { brandLogos } from '../assets/artRegistry';
import { LotusDivider } from './OrnamentalMotifs';

const EDITORIAL_FEATURES = [
  {
    title: '100% Paperless Invitations',
    detail: 'Celebrate consciously with zero printing waste while preserving heirloom-grade visual beauty.',
    icon: Leaf,
  },
  {
    title: 'Personalized Designs',
    detail: 'Every couple’s names, elders’ blessings, family crests, and event itineraries crafted to match.',
    icon: Sparkles,
  },
  {
    title: 'Affordable Packages',
    detail: 'Transparent pricing starting at ₹499 with thoughtful bundles for multi-day Indian weddings.',
    icon: IndianRupee,
  },
  {
    title: 'Beautiful Animations',
    detail: 'Graceful entrance reveals, floating botanical accents, and soulful classical audio options.',
    icon: Film,
  },
  {
    title: 'Multiple Indian Languages',
    detail: 'Crafted fluently in Marathi, Hindi, English, and bilingual regional layouts.',
    icon: Languages,
  },
  {
    title: 'Easy WhatsApp Sharing',
    detail: 'Lightweight, crisp mobile formats engineered to forward cleanly across family groups.',
    icon: Share2,
  },
  {
    title: 'On-Time Delivery',
    detail: 'Reliable 3-working-day delivery for starter and celebration suites with clear timelines.',
    icon: Clock,
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="about-us" className="relative py-20 sm:py-28 bg-[#FFF9F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Brand Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-[#F7EFE2] border border-[#C8A45D]/40 p-8 sm:p-10 text-center lg:text-left shadow-sm">
              <img
                src={brandLogos.heritageSeal}
                alt="Madhura Invitations Heritage Seal — The Art of Celebration"
                className="mx-auto lg:mx-0 h-28 w-28 object-contain mb-6 drop-shadow-sm"
              />

              <p className="text-xs uppercase tracking-[0.26em] text-[#671F32] font-semibold">
                Why Choose Madhura Invites
              </p>
              <h2
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-3 text-3xl sm:text-4xl font-semibold text-[#35251F] leading-tight"
              >
                Indian Celebrations, Crafted With Grace &amp; Devotion
              </h2>
              <LotusDivider className="my-5 lg:justify-start" />
              <p className="text-sm sm:text-base text-[#6A534A] leading-relaxed">
                At Madhura Invites, an invitation is more than a date and venue—it is the first
                warm embrace your guests receive. We blend classic Indian motifs, authentic regional
                typography, and gentle digital motion so every celebration begins memorably.
              </p>
            </div>
          </motion.div>

          {/* Right 7-Point Editorial Feature Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {EDITORIAL_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`rounded-2xl bg-[#FFFFFF] border border-[#C8A45D]/30 p-5 shadow-[0_8px_24px_rgba(53,37,31,0.04)] hover:border-[#C8A45D] transition-all ${
                    idx === EDITORIAL_FEATURES.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBCFD0]/45 text-[#671F32] border border-[#C8A45D]/30">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3
                        style={{ fontFamily: 'var(--font-serif)' }}
                        className="text-lg font-semibold text-[#35251F]"
                      >
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#6A534A] leading-relaxed">
                        {feat.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
