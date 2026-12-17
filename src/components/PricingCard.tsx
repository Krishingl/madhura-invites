import React from 'react';
import { motion } from 'framer-motion';
import { Check, Crown, ArrowRight } from 'lucide-react';
import type { PricingTier } from '../data/invitations';

interface PricingCardProps {
  tier: PricingTier;
  index: number;
  onOrderNow: (tier: PricingTier) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ tier, index, onOrderNow }) => {
  const isFeatured = Boolean(tier.bestValue);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
        isFeatured
          ? 'bg-[#671F32] text-[#FFF9F0] border-2 border-[#C8A45D] shadow-[0_24px_56px_rgba(103,31,50,0.28)] lg:-translate-y-3'
          : 'bg-[#FFFFFF] text-[#35251F] border border-[#C8A45D]/40 shadow-[0_12px_34px_rgba(53,37,31,0.06)] hover:border-[#C8A45D]'
      }`}
    >
      {isFeatured && (
        <div className="absolute -top-4 inset-x-0 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A45D] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#35251F] shadow-md">
            <Crown className="h-3.5 w-3.5" />
            Best Value
          </span>
        </div>
      )}

      <div>
        <p
          className={`text-xs font-semibold uppercase tracking-[0.24em] ${
            isFeatured ? 'text-[#E2C685]' : 'text-[#671F32]'
          }`}
        >
          {tier.name}
        </p>

        <div className="mt-4 flex items-baseline gap-2">
          <span
            style={{ fontFamily: 'var(--font-serif)' }}
            className={`text-4xl sm:text-5xl font-semibold ${
              isFeatured ? 'text-[#FFF9F0]' : 'text-[#35251F]'
            }`}
          >
            {tier.price}
          </span>
        </div>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isFeatured ? 'text-[#EBCFD0]/90' : 'text-[#6A534A]'
          }`}
        >
          {tier.subtitle}
        </p>

        <div
          className={`my-6 h-[1px] w-full ${
            isFeatured ? 'bg-[#C8A45D]/35' : 'bg-[#C8A45D]/25'
          }`}
        />

        <ul className="space-y-3.5">
          {tier.features.map((feat) => (
            <li key={feat} className="flex items-start gap-3 text-sm">
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  isFeatured
                    ? 'bg-[#C8A45D]/25 text-[#E2C685]'
                    : 'bg-[#671F32]/10 text-[#671F32]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className={isFeatured ? 'text-[#FFF9F0]/95' : 'text-[#35251F]'}>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <button
          type="button"
          onClick={() => onOrderNow(tier)}
          className={`group w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
            isFeatured
              ? 'bg-[#FFF9F0] text-[#671F32] hover:bg-[#E2C685] hover:text-[#35251F] shadow-lg'
              : 'bg-[#671F32] text-[#FFF9F0] hover:bg-[#4A0C16] shadow-md'
          }`}
        >
          {tier.ctaLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
};
