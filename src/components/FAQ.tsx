import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/invitations';
import { LotusDivider } from './OrnamentalMotifs';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FFF9F0]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Common Questions
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
          >
            Frequently Asked Questions
          </h2>
          <LotusDivider className="my-5" />
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-[#FFFFFF] border-[#C8A45D] shadow-[0_10px_28px_rgba(103,31,50,0.06)]'
                    : 'bg-[#FFFFFF]/75 border-[#C8A45D]/35 hover:border-[#C8A45D]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-base sm:text-lg font-semibold text-[#35251F]"
                  >
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF9F0] border border-[#C8A45D]/40 text-[#671F32]"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#6A534A] leading-relaxed border-t border-[#C8A45D]/15">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
