import React from 'react';

export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C8A45D]" />
    <svg
      width="32"
      height="20"
      viewBox="0 0 32 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-[#C8A45D] shrink-0"
    >
      <path
        d="M16 2C14.3 6.2 13.8 9.7 16 14C18.2 9.7 17.7 6.2 16 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(200,164,93,0.18)"
      />
      <path
        d="M16 14C12 12.6 9.5 9.6 8.5 5.6C11.7 6.9 14.1 9.5 16 14Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="rgba(200,164,93,0.12)"
      />
      <path
        d="M16 14C20 12.6 22.5 9.6 23.5 5.6C20.3 6.9 17.9 9.5 16 14Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="rgba(200,164,93,0.12)"
      />
      <path
        d="M16 14C11.2 14.8 7 13.5 4 10.6C7.6 10.6 11.4 11.7 16 14Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M16 14C20.8 14.8 25 13.5 28 10.6C24.4 10.6 20.6 11.7 16 14Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="16" cy="17.5" r="1.4" fill="currentColor" />
    </svg>
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C8A45D]" />
  </div>
);

export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const rotation =
    position === 'tl'
      ? 'rotate-0'
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';

  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotation} ${className}`}
    >
      <path
        d="M4 76V18C4 10.268 10.268 4 18 4H76"
        stroke="#C8A45D"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M10 66V20C10 14.477 14.477 10 20 10H66"
        stroke="#C8A45D"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      <path
        d="M16 28C16 21 21 16 28 16C25 22 22 25 16 28Z"
        fill="#C8A45D"
        fillOpacity="0.22"
        stroke="#C8A45D"
        strokeWidth="0.9"
      />
      <circle cx="10" cy="10" r="2.2" fill="#C8A45D" fillOpacity="0.75" />
      <circle cx="34" cy="10" r="1.4" fill="#C8A45D" fillOpacity="0.55" />
      <circle cx="10" cy="34" r="1.4" fill="#C8A45D" fillOpacity="0.55" />
    </svg>
  );
};

export const PalaceArchFrame: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 760"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    preserveAspectRatio="none"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M48 740V165C48 125 90 95 140 85C240 65 380 56 485 38C535 29 575 18 600 6C625 18 665 29 715 38C820 56 960 65 1060 85C1110 95 1152 125 1152 165V740"
      stroke="url(#palaceGold)"
      strokeWidth="1.5"
      strokeOpacity="0.55"
    />
    <path
      d="M66 728V175C66 140 104 114 150 104C248 84 385 75 488 57C536 48 576 37 600 25C624 37 664 48 712 57C815 75 952 84 1050 104C1096 114 1134 140 1134 175V728"
      stroke="url(#palaceGold)"
      strokeWidth="0.9"
      strokeDasharray="4 6"
      strokeOpacity="0.45"
    />
    <defs>
      <linearGradient id="palaceGold" x1="48" y1="6" x2="1152" y2="740" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C8A45D" stopOpacity="0.25" />
        <stop offset="0.5" stopColor="#C8A45D" stopOpacity="0.85" />
        <stop offset="1" stopColor="#C8A45D" stopOpacity="0.25" />
      </linearGradient>
    </defs>
  </svg>
);

export const MandalaWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="120" cy="120" r="110" stroke="#C8A45D" strokeWidth="0.7" strokeDasharray="3 5" />
    <circle cx="120" cy="120" r="88" stroke="#C8A45D" strokeWidth="0.7" />
    <circle cx="120" cy="120" r="62" stroke="#C8A45D" strokeWidth="0.6" strokeDasharray="2 4" />
    <circle cx="120" cy="120" r="34" stroke="#C8A45D" strokeWidth="0.8" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      return (
        <g key={i} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 18C126 36 126 52 120 68C114 52 114 36 120 18Z"
            stroke="#C8A45D"
            strokeWidth="0.7"
            fill="rgba(200,164,93,0.06)"
          />
          <circle cx="120" cy="11" r="1.8" fill="#C8A45D" fillOpacity="0.5" />
        </g>
      );
    })}
  </svg>
);
