import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Info } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/invitations';
import { LotusDivider } from './OrnamentalMotifs';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#F7EFE2]/70 border-y border-[#C8A45D]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Kind Words Showcase
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl font-semibold text-[#35251F]"
          >
            Designed for Cherished Family Moments
          </h2>
          <LotusDivider className="my-5" />
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#C8A45D]/40 px-4 py-1.5 text-xs text-[#6A534A]">
            <Info className="h-3.5 w-3.5 text-[#C8A45D] shrink-0" />
            <span>
              Demonstration testimonials below illustrate sample client experiences until verified
              customer reviews are published.
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col justify-between rounded-3xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-6 sm:p-7 shadow-[0_10px_28px_rgba(53,37,31,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Quote className="h-7 w-7 text-[#C8A45D]/75" />
                  <span className="rounded-full bg-[#FFF9F0] border border-[#C8A45D]/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#6A534A]">
                    Demonstration Sample
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#35251F] leading-relaxed italic">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#C8A45D]/20">
                <p
                  style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-lg font-semibold text-[#671F32]"
                >
                  {item.couple}
                </p>
                <p className="text-xs text-[#6A534A] mt-0.5">{item.location}</p>
                <p className="text-[11px] font-medium text-[#9E7B36] mt-1">{item.packageUsed}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
