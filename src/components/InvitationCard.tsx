import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Sparkles, DoorOpen } from 'lucide-react';
import type { InvitationDesign } from '../data/invitations';
import { InvitationArtwork } from './InvitationArtwork';

interface InvitationCardProps {
  design: InvitationDesign;
  onViewDesign: (design: InvitationDesign) => void;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ design, onViewDesign }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#C8A45D]/30 shadow-[0_10px_30px_rgba(53,37,31,0.06)] hover:shadow-[0_18px_42px_rgba(103,31,50,0.13)] hover:border-[#C8A45D]/70 transition-all duration-300"
    >
      {/* Card Preview Artwork */}
      <div
        onClick={() => onViewDesign(design)}
        className="relative cursor-pointer overflow-hidden"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onViewDesign(design);
          }
        }}
        aria-label={`Preview ${design.title}`}
      >
        <InvitationArtwork design={design} compact />

        {/* Category + Marathi Pill */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-[#FFF9F0]/92 backdrop-blur-sm border border-[#C8A45D]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#671F32]">
            {design.category}
          </span>
          {design.isMarathi && (
            <span
              style={{ fontFamily: 'var(--font-devanagari)' }}
              className="rounded-full bg-[#671F32]/90 backdrop-blur-sm border border-[#C8A45D]/50 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFF9F0]"
            >
              मराठी
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#35251F]/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium text-[#E2C685]">
            <Sparkles className="h-2.5 w-2.5" />
            {design.styleTag}
          </span>
          {design.gatePresetKey && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF9F0]/92 backdrop-blur-sm border border-[#C8A45D]/50 px-2.5 py-0.5 text-[10px] font-semibold text-[#671F32]">
              <DoorOpen className="h-2.5 w-2.5" />
              Gates + Music
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-lg sm:text-xl font-semibold text-[#35251F] group-hover:text-[#671F32] transition-colors"
          >
            {design.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6A534A] line-clamp-2 leading-relaxed">
            {design.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#C8A45D]/20 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] uppercase tracking-widest text-[#6A534A]">
              Starting at
            </span>
            <span
              style={{ fontFamily: 'var(--font-serif)' }}
              className="text-xl font-semibold text-[#671F32]"
            >
              {design.startingPrice}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onViewDesign(design)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F0] border border-[#C8A45D] px-4 py-2 text-xs sm:text-sm font-medium text-[#671F32] hover:bg-[#671F32] hover:text-[#FFF9F0] hover:border-[#671F32] transition-all duration-300 cursor-pointer"
          >
            {design.gatePresetKey ? (
              <>
                <DoorOpen className="h-3.5 w-3.5" />
                Open Gates
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                View Design
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
