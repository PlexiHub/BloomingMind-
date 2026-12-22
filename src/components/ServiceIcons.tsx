import React from 'react';
import type { ServiceId } from '../data/content';

export const ServiceIllustration: React.FC<{ serviceId: ServiceId }> = ({ serviceId }) => {
  switch (serviceId) {
    case 'speech-therapy':
      return (
        <svg viewBox="0 0 80 68" className="w-[74px] h-[64px] mx-auto" fill="none" aria-hidden="true">
          {/* Hair back / bob */}
          <path
            d="M17 34C17 18.5 27 10 38 10C49 10 56 17.5 56 30C56 39 50 48 38 48C25 48 17 42 17 34Z"
            fill="#F26B6B"
            stroke="#132B47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Face */}
          <circle cx="36" cy="36" r="14.5" fill="#FDE1D5" stroke="#132B47" strokeWidth="2.4" />
          {/* Fringe bangs */}
          <path
            d="M22 31C26 24 34 22 44 26C48 27.5 50 30 50.5 32.5C47 22 39 17 31 19C25 20.5 21.5 25.5 22 31Z"
            fill="#F26B6B"
            stroke="#132B47"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Eyes & smile */}
          <circle cx="31.5" cy="36" r="1.7" fill="#132B47" />
          <circle cx="40.5" cy="36" r="1.7" fill="#132B47" />
          <circle cx="28.5" cy="39.5" r="2" fill="#F9A8B8" />
          <circle cx="43.5" cy="39.5" r="2" fill="#F9A8B8" />
          <path
            d="M33 41.5C34.3 43.3 37.7 43.3 39 41.5"
            stroke="#132B47"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Sky-blue puzzle piece on right */}
          <path
            d="M50 32H54.5C54.5 29.5 56.5 27.8 58.8 27.8C61.1 27.8 63 29.5 63 32H66.5C67.6 32 68.5 32.9 68.5 34V38.2C66.2 38.2 64.5 39.9 64.5 42C64.5 44.1 66.2 45.8 68.5 45.8V50C68.5 51.1 67.6 52 66.5 52H50C48.9 52 48 51.1 48 50V45.6C50.3 45.6 52 44 52 42C52 40 50.3 38.4 48 38.4V34C48 32.9 48.9 32 50 32Z"
            fill="#5BB6F5"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'occupational-therapy':
      return (
        <svg viewBox="0 0 80 68" className="w-[74px] h-[64px] mx-auto" fill="none" aria-hidden="true">
          {/* Yellow stacked cube */}
          <rect
            x="29"
            y="10"
            width="16"
            height="16"
            rx="3.5"
            fill="#F8D258"
            stroke="#132B47"
            strokeWidth="2.3"
          />
          {/* Mint cube top right */}
          <rect
            x="45"
            y="18"
            width="15"
            height="15"
            rx="3.5"
            fill="#7CE0A3"
            stroke="#132B47"
            strokeWidth="2.3"
          />
          {/* Green block bottom right */}
          <rect
            x="53"
            y="36"
            width="14"
            height="14"
            rx="3.5"
            fill="#43B97F"
            stroke="#132B47"
            strokeWidth="2.3"
          />
          {/* Open supportive hand */}
          <path
            d="M14 40C17 37.5 22 37.5 26 39L36 39C39 39 41.5 40.8 41.5 43C41.5 45.2 39 46.5 35.5 46.5H28.5"
            fill="#FCD8B4"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 49L26 49C32 49 38 48.5 44.5 45.5C47.5 44.1 50.5 45.4 51 47.7C51.5 49.8 49.5 51.8 46.5 53L32 57.5C27.5 58.8 22 58.5 14 56"
            fill="#FCD8B4"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'aba-therapy':
      return (
        <svg viewBox="0 0 80 68" className="w-[74px] h-[64px] mx-auto" fill="none" aria-hidden="true">
          {/* Top-left blue puzzle piece */}
          <path
            d="M21 15H33C33 12.2 35.2 10 38 10C40.8 10 43 12.2 43 15V33H21V15Z"
            fill="#6EC1F6"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Top-right mint puzzle piece */}
          <path
            d="M43 15H59V25C61.8 25 64 27.2 64 30C64 32.8 61.8 35 59 35V33H43V15Z"
            fill="#7CE3C4"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Bottom-left soft aqua puzzle piece */}
          <path
            d="M21 33H43V52H21V42C18.2 42 16 39.8 16 37C16 34.2 18.2 32 21 32V33Z"
            fill="#88E0EA"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Bottom-right sky blue puzzle piece */}
          <path
            d="M43 33H59V52H48C48 54.8 45.8 57 43 57C40.2 57 38 54.8 38 52H43V33Z"
            fill="#48A8EE"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Connecting inner tabs */}
          <circle cx="43" cy="24" r="4" fill="#6EC1F6" stroke="#132B47" strokeWidth="2.2" />
          <circle cx="32" cy="33" r="4" fill="#88E0EA" stroke="#132B47" strokeWidth="2.2" />
          <circle cx="51" cy="33" r="4" fill="#7CE3C4" stroke="#132B47" strokeWidth="2.2" />
          <circle cx="43" cy="43" r="4" fill="#48A8EE" stroke="#132B47" strokeWidth="2.2" />
        </svg>
      );

    case 'preschool-program':
      return (
        <svg viewBox="0 0 80 68" className="w-[74px] h-[64px] mx-auto" fill="none" aria-hidden="true">
          {/* Cap base */}
          <path
            d="M23 33V45C23 49.5 30.6 53 40 53C49.4 53 57 49.5 57 45V33"
            fill="#7D96F6"
            stroke="#132B47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Mortarboard diamond top */}
          <path
            d="M40 13L69 26.5L40 40L11 26.5L40 13Z"
            fill="#667EEA"
            stroke="#132B47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Center button & tassel cord */}
          <circle cx="40" cy="26.5" r="2.6" fill="#F8D258" stroke="#132B47" strokeWidth="1.8" />
          <path
            d="M40 26.5L59 35V46"
            stroke="#F5B82E"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tassel drop */}
          <path
            d="M59 45L55.5 54H62.5L59 45Z"
            fill="#F8D258"
            stroke="#132B47"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'special-school':
      return (
        <svg viewBox="0 0 80 68" className="w-[74px] h-[64px] mx-auto" fill="none" aria-hidden="true">
          {/* Left child */}
          <circle cx="22" cy="28" r="7" fill="#FAD776" stroke="#132B47" strokeWidth="2.3" />
          <path
            d="M11 50C11 42.5 15.8 38 22 38C28.2 38 33 42.5 33 50V52H11V50Z"
            fill="#F9C94E"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Right child */}
          <circle cx="58" cy="28" r="7" fill="#FAD776" stroke="#132B47" strokeWidth="2.3" />
          <path
            d="M47 50C47 42.5 51.8 38 58 38C64.2 38 69 42.5 69 50V52H47V50Z"
            fill="#F9C94E"
            stroke="#132B47"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Center child (foreground) */}
          <circle cx="40" cy="23" r="8.5" fill="#FCD87A" stroke="#132B47" strokeWidth="2.4" />
          <path
            d="M25.5 52C25.5 42.5 31.8 36 40 36C48.2 36 54.5 42.5 54.5 52V55H25.5V52Z"
            fill="#60B9E8"
            stroke="#132B47"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const WhyChooseIcon: React.FC<{ iconKey: 'heart' | 'team' | 'star' | 'home' }> = ({
  iconKey,
}) => {
  switch (iconKey) {
    case 'heart':
      return (
        <svg viewBox="0 0 44 44" className="w-10 h-10 mx-auto text-[#1B8A6B]" fill="none" aria-hidden="true">
          <path
            d="M22 36.5C22 36.5 7 27.6 7 16.5C7 11.8 10.6 8.5 14.8 8.5C17.8 8.5 20.4 10.2 22 12.6C23.6 10.2 26.2 8.5 29.2 8.5C33.4 8.5 37 11.8 37 16.5C37 27.6 22 36.5 22 36.5Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'team':
      return (
        <svg viewBox="0 0 44 44" className="w-10 h-10 mx-auto text-[#1B8A6B]" fill="none" aria-hidden="true">
          <circle cx="22" cy="14" r="4.5" stroke="currentColor" strokeWidth="2.4" />
          <path
            d="M14 33C14 27.8 17.6 24 22 24C26.4 24 30 27.8 30 33"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="11.5" cy="18" r="3.4" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M6.5 32C6.5 28.4 8.7 25.8 11.8 25.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="32.5" cy="18" r="3.4" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M37.5 32C37.5 28.4 35.3 25.8 32.2 25.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 44 44" className="w-10 h-10 mx-auto text-[#1B8A6B]" fill="none" aria-hidden="true">
          <path
            d="M22 7.5L26.3 16.2L36 17.6L29 24.4L30.6 34L22 29.5L13.4 34L15 24.4L8 17.6L17.7 16.2L22 7.5Z"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'home':
      return (
        <svg viewBox="0 0 44 44" className="w-10 h-10 mx-auto text-[#1B8A6B]" fill="none" aria-hidden="true">
          <path
            d="M7.5 21L22 8.5L36.5 21"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 18.5V34.5H32.5V18.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 34.5V26.5H25.5V34.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const RadiatingBrainIcon: React.FC = () => (
  <svg viewBox="0 0 100 92" className="w-20 h-20 md:w-24 md:h-24 shrink-0 text-white" fill="none" aria-hidden="true">
    {/* Radiating light rays */}
    <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
      <line x1="50" y1="6" x2="50" y2="14" />
      <line x1="22" y1="16" x2="28" y2="21" />
      <line x1="78" y1="16" x2="72" y2="21" />
      <line x1="10" y1="45" x2="18" y2="45" />
      <line x1="82" y1="45" x2="90" y2="45" />
      <line x1="20" y1="73" x2="26" y2="68" />
      <line x1="80" y1="73" x2="74" y2="68" />
      <line x1="50" y1="79" x2="50" y2="86" />
    </g>
    {/* Left brain hemisphere */}
    <path
      d="M49 23C43 20 35 23 34 30C28 31 25 37 28 43C24 47 25 55 31 58C31 64 38 69 44 67C46.5 69.5 49 69.5 49 66V23Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right brain hemisphere */}
    <path
      d="M51 23C57 20 65 23 66 30C72 31 75 37 72 43C76 47 75 55 69 58C69 64 62 69 56 67C53.5 69.5 51 69.5 51 66V23Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner folds */}
    <path
      d="M42 32C38 33 36 37 39 40M36 47C39 45 43 46 44 50M38 58C41 56 44 57 45 60"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M58 32C62 33 64 37 61 40M64 47C61 45 57 46 56 50M62 58C59 56 56 57 55 60"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const SunDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 90 90" className={className} fill="none" aria-hidden="true">
    {/* Sun rays */}
    <g stroke="#F8C52B" strokeWidth="3.2" strokeLinecap="round">
      <line x1="45" y1="6" x2="45" y2="14" />
      <line x1="45" y1="76" x2="45" y2="84" />
      <line x1="6" y1="45" x2="14" y2="45" />
      <line x1="76" y1="45" x2="84" y2="45" />
      <line x1="17" y1="17" x2="23" y2="23" />
      <line x1="67" y1="67" x2="73" y2="73" />
      <line x1="73" y1="17" x2="67" y2="23" />
      <line x1="23" y1="67" x2="17" y2="73" />
    </g>
    {/* Sun face */}
    <circle cx="45" cy="45" r="22" fill="#FFE052" stroke="#F6B522" strokeWidth="2.5" />
    <circle cx="38" cy="42" r="2" fill="#C97C10" />
    <circle cx="52" cy="42" r="2" fill="#C97C10" />
    <circle cx="33.5" cy="46.5" r="2.8" fill="#FCA67C" opacity="0.65" />
    <circle cx="56.5" cy="46.5" r="2.8" fill="#FCA67C" opacity="0.65" />
    <path
      d="M39 49C41 52.2 49 52.2 51 49"
      stroke="#C97C10"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  </svg>
);

export const PaperPlaneDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 130 74" className={className} fill="none" aria-hidden="true">
    {/* Dashed flight loop */}
    <path
      d="M8 58C26 67 48 63 53 49C56 41 48 34 42 40C37 45 45 55 62 52C76 49 85 41 93 33"
      stroke="#6FB8E6"
      strokeWidth="2"
      strokeDasharray="5 5"
      strokeLinecap="round"
    />
    {/* Paper plane */}
    <path
      d="M86 24L122 10L107 41L98 31L86 24Z"
      fill="#8DD0F8"
      stroke="#2D88C4"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M122 10L98 31L99 39L105 34" stroke="#2D88C4" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const HeartOutlineDoodle: React.FC<{ className?: string; stroke?: string }> = ({
  className = '',
  stroke = '#6FB4E6',
}) => (
  <svg viewBox="0 0 42 38" className={className} fill="none" aria-hidden="true">
    <path
      d="M21 34C21 34 5 24.5 5 13.5C5 8.5 8.8 5 13.4 5C16.6 5 19.4 6.9 21 9.6C22.6 6.9 25.4 5 28.6 5C33.2 5 37 8.5 37 13.5C37 24.5 21 34 21 34Z"
      stroke={stroke}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SeedlingDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 88" className={className} fill="none" aria-hidden="true">
    {/* Soft green hill */}
    <ellipse cx="55" cy="86" rx="54" ry="26" fill="#C9E9B9" opacity="0.7" />
    {/* Stem */}
    <path d="M55 66V38" stroke="#7AC166" strokeWidth="4" strokeLinecap="round" />
    {/* Left leaf */}
    <path
      d="M55 46C55 32 42 20 26 22C27 37 39 48 55 46Z"
      fill="#7AC166"
    />
    <path d="M53 45C45 38 38 33 32 29" stroke="#E5F6DC" strokeWidth="2" strokeLinecap="round" />
    {/* Right leaf */}
    <path
      d="M55 42C55 25 69 13 86 15C85 32 72 44 55 42Z"
      fill="#8ED076"
    />
    <path d="M57 40C65 33 72 27 79 23" stroke="#E5F6DC" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
