import React from 'react';
import { motion } from 'framer-motion';
import type { InvitationCategory } from '../data/invitations';

interface CategoryFilterProps {
  categories: InvitationCategory[];
  activeCategory: InvitationCategory;
  onSelect: (category: InvitationCategory) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onSelect,
}) => {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      role="tablist"
      aria-label="Filter invitations by occasion"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`relative rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 cursor-pointer ${
              isActive
                ? 'text-[#FFF9F0]'
                : 'text-[#35251F] bg-[#FFFFFF]/80 border border-[#C8A45D]/35 hover:border-[#671F32]/50 hover:text-[#671F32]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeCategoryPill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#671F32] shadow-[0_6px_16px_rgba(103,31,50,0.22)] -z-0"
              />
            )}
            <span className="relative z-10">
              {category === 'Marathi' ? 'Marathi (मराठी)' : category}
            </span>
          </button>
        );
      })}
    </div>
  );
};
