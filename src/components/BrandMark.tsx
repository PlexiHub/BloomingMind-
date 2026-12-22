import React, { useState } from 'react';
import { ASSETS } from '../data/content';

interface BrandMarkProps {
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className="inline-flex flex-col leading-none text-left select-none whitespace-nowrap shrink-0">
        <span className="font-extrabold tracking-[0.01em] text-[#0C7C7B] text-[17px] sm:text-[19px]">
          BLOOMING MIND
        </span>
        <span className="text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.015em] text-[#132B47] mt-1">
          Therapy &amp; Wellness Center
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none shrink-0">
      <img
        src={ASSETS.logo}
        alt="Blooming Mind Therapy & Wellness Center"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={
          compact
            ? 'h-12 sm:h-14 w-auto object-contain block'
            : 'h-12 sm:h-[60px] w-auto object-contain block'
        }
      />
    </span>
  );
};
