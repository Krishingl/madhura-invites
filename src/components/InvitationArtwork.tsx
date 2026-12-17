import React from 'react';
import { invitationArtImages, brandLogos } from '../assets/artRegistry';
import type { InvitationDesign } from '../data/invitations';

interface InvitationArtworkProps {
  design: InvitationDesign;
  compact?: boolean;
  className?: string;
}

/**
 * Renders the bespoke stationery frame artwork with authentic, high-contrast
 * Indian invitation typography centered cleanly inside the ornamental border.
 */
export const InvitationArtwork: React.FC<InvitationArtworkProps> = ({
  design,
  compact = false,
  className = '',
}) => {
  const isDark = design.cardTheme === 'dark';
  const isHaldi = design.imageKey === 'haldi-marigold';
  const bgSrc = !isHaldi
    ? invitationArtImages[design.imageKey as keyof typeof invitationArtImages]
    : undefined;

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden select-none ${
        isHaldi
          ? 'bg-gradient-to-b from-[#FFF9EA] via-[#FFF4D6] to-[#FDE8B4]'
          : isDark
            ? 'bg-[#4A0C16]'
            : 'bg-[#FFF9F0]'
      } ${className}`}
    >
      {bgSrc ? (
        <img
          src={bgSrc}
          alt={`${design.title} — ${design.category} invitation preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        /* Bespoke Marigold & Brass Urli Haldi Artwork */
        <svg
          viewBox="0 0 360 480"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          xmlns="http://www.w3.org/2000/svg"
          aria-label={`${design.title} Haldi invitation artwork`}
        >
          <rect width="360" height="480" fill="#FFF8E6" />
          <rect
            x="16"
            y="16"
            width="328"
            height="448"
            rx="12"
            fill="none"
            stroke="#C8A45D"
            strokeWidth="1.5"
          />
          <rect
            x="23"
            y="23"
            width="314"
            height="434"
            rx="8"
            fill="none"
            stroke="#D99B26"
            strokeOpacity="0.45"
            strokeWidth="0.9"
            strokeDasharray="4 4"
          />
          {/* Top Marigold Toran Garland */}
          <path
            d="M24 38 Q90 92 180 54 Q270 92 336 38"
            fill="none"
            stroke="#3B6E3C"
            strokeWidth="2.5"
          />
          {[36, 62, 90, 120, 150, 180, 210, 240, 270, 298, 324].map((cx, idx) => {
            const cy =
              idx === 0 || idx === 10
                ? 44
                : idx === 1 || idx === 9
                  ? 58
                  : idx === 2 || idx === 8
                    ? 68
                    : idx === 3 || idx === 7
                      ? 66
                      : idx === 4 || idx === 6
                        ? 58
                        : 53;
            const fill = idx % 2 === 0 ? '#F59E0B' : '#FBBF24';
            return (
              <g key={cx}>
                <circle cx={cx} cy={cy} r="10.5" fill={fill} stroke="#B45309" strokeWidth="0.7" />
                <circle cx={cx} cy={cy} r="4.5" fill="#FDE68A" fillOpacity="0.6" />
              </g>
            );
          })}
          {/* Side hanging marigold strings */}
          {[42, 318].map((x) => (
            <g key={x}>
              <line x1={x} y1="45" x2={x} y2="155" stroke="#4D7C0F" strokeWidth="1.2" />
              {[70, 94, 118, 142].map((y, i) => (
                <circle
                  key={y}
                  cx={x}
                  cy={y}
                  r={7 - i * 0.6}
                  fill={i % 2 === 0 ? '#F59E0B' : '#FBBF24'}
                  stroke="#B45309"
                  strokeWidth="0.6"
                />
              ))}
              <circle cx={x} cy="158" r="3.5" fill="#FFF9F0" stroke="#C8A45D" strokeWidth="0.8" />
            </g>
          ))}
          {/* Subtle Turmeric Glow */}
          <radialGradient id="haldiGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFF8E6" stopOpacity="0" />
          </radialGradient>
          <circle cx="180" cy="240" r="145" fill="url(#haldiGlow)" />
          {/* Bottom Brass Urli Bowl with Petals */}
          <ellipse cx="180" cy="418" rx="64" ry="12" fill="#B4832E" fillOpacity="0.22" />
          <path
            d="M126 392 C126 420 148 430 180 430 C212 430 234 420 234 392 Z"
            fill="#C8A45D"
            stroke="#855E1B"
            strokeWidth="1.2"
          />
          <ellipse cx="180" cy="392" rx="56" ry="10" fill="#FDE68A" stroke="#855E1B" strokeWidth="1" />
          {[152, 168, 184, 200, 175, 192].map((px, idx) => (
            <circle
              key={px + idx}
              cx={px}
              cy={391 + (idx % 2 === 0 ? -2 : 2)}
              r="4.2"
              fill={idx % 3 === 0 ? '#E11D48' : '#F59E0B'}
              fillOpacity="0.85"
            />
          ))}
        </svg>
      )}

      {/* Subtle readability scrim inside the center arch only */}
      <div
        className={`absolute inset-x-[18%] inset-y-[22%] flex flex-col items-center justify-center text-center px-2 py-3 rounded-full ${
          isDark ? 'bg-[#3A0A14]/35 backdrop-blur-[1px]' : 'bg-[#FFF9F0]/45 backdrop-blur-[1px]'
        }`}
      >
        <img
          src={isDark ? brandLogos.primaryDark : brandLogos.crestIcon}
          alt=""
          aria-hidden="true"
          className={`${compact ? 'w-7 h-7 mb-1.5' : 'w-9 h-9 mb-2'} object-contain opacity-90`}
        />

        {design.subtitleDevanagari && (
          <p
            style={{ fontFamily: 'var(--font-devanagari)' }}
            className={`${compact ? 'text-[10px]' : 'text-xs'} tracking-wide mb-1 ${
              isDark ? 'text-[#E2C685]' : 'text-[#671F32]'
            }`}
          >
            {design.subtitleDevanagari}
          </p>
        )}

        <p
          className={`${compact ? 'text-[8px]' : 'text-[9px]'} uppercase tracking-[0.22em] font-medium ${
            isDark ? 'text-[#EBCFD0]/90' : 'text-[#6A534A]'
          }`}
        >
          {design.sampleOccasion}
        </p>

        <h4
          style={{ fontFamily: 'var(--font-serif)' }}
          className={`${
            compact ? 'text-base sm:text-lg mt-1' : 'text-xl sm:text-2xl mt-1.5'
          } font-semibold leading-tight ${isDark ? 'text-[#FFF9F0]' : 'text-[#671F32]'}`}
        >
          {design.sampleCouple}
        </h4>

        <div
          className={`my-2 h-[1px] w-14 ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#E2C685] to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent'
          }`}
        />

        <p
          className={`${compact ? 'text-[9px]' : 'text-[11px]'} font-medium leading-snug ${
            isDark ? 'text-[#FFF9F0]/90' : 'text-[#35251F]'
          }`}
        >
          {design.sampleDate}
        </p>
        <p
          className={`${compact ? 'text-[8px] mt-0.5' : 'text-[10px] mt-1'} leading-snug max-w-[170px] ${
            isDark ? 'text-[#EBCFD0]/80' : 'text-[#6A534A]'
          }`}
        >
          {design.sampleVenue}
        </p>
      </div>
    </div>
  );
};
