import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { RadiatingBrainIcon } from './ServiceIcons';

interface CtaBannerProps {
  onBookClick: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onBookClick }) => {
  return (
    <section className="py-4 sm:py-6">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] bg-[#0B7C7C] px-6 py-8 sm:px-12 sm:py-9 text-white shadow-[0_14px_34px_rgba(11,124,124,0.18)]">
          {/* Subtle decorative curved highlight on right matching reference */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute -right-16 -top-24 w-80 h-80 rounded-full bg-white/[0.06] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute right-16 -bottom-32 w-72 h-72 rounded-full bg-white/[0.05] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-center md:text-left">
            {/* Left: Radiating Brain Icon + Copy */}
            <div className="flex flex-col md:flex-row items-center gap-5 sm:gap-7">
              <RadiatingBrainIcon />
              <div>
                <h2 className="text-[24px] sm:text-[30px] font-extrabold tracking-[-0.015em] leading-tight text-white">
                  Let&apos;s Help Your Child Bloom!
                </h2>
                <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.55] text-white/90 max-w-[490px] font-medium">
                  Book an appointment today and take the first step towards a
                  brighter, healthier and happier future.
                </p>
              </div>
            </div>

            {/* Right: White Pill Book Now Button */}
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#F0FAF9] active:scale-[0.98] text-[#132B47] text-[15px] font-bold px-7 py-3.5 rounded-full shadow-sm transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4 text-[#0C7C7B] shrink-0" aria-hidden="true" />
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4 text-[#0C7C7B] shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
