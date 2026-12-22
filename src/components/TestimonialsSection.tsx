import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { stepCarouselIndex } from '../utils/booking';
import { SeedlingDoodle } from './ServiceIcons';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [avatarFailed, setAvatarFailed] = useState<Record<string, boolean>>({});

  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => stepCarouselIndex(prev, 'prev', TESTIMONIALS.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => stepCarouselIndex(prev, 'next', TESTIMONIALS.length));
  };

  return (
    <section id="testimonials" className="relative pt-8 sm:pt-10 pb-10 sm:pb-12 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Soft pale sky-blue circular accent behind left edge of card */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-2 top-8 w-44 h-44 rounded-full bg-[#EAF5FD] pointer-events-none -z-10"
        />

        {/* Soft curved mint-green hill and sprouting seedling on bottom right */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute right-2 -bottom-10 w-44 pointer-events-none z-0"
        >
          <SeedlingDoodle className="w-40 h-32 ml-auto" />
        </div>

        {/* Section Heading */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 mb-6 sm:mb-8 relative z-10">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full shrink-0"
          />
          <h2 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.015em] text-[#132B47] text-center">
            What Parents Say
          </h2>
          <span
            aria-hidden="true"
            className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full shrink-0"
          />
        </div>

        {/* Testimonial Card */}
        <div
          className="relative z-10 max-w-[920px] mx-auto bg-white rounded-[20px] shadow-[0_10px_34px_rgba(19,43,71,0.07)] border border-[#EEF4F7] px-5 py-6 sm:px-8 sm:py-6"
          aria-live="polite"
        >
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7">
            {/* Avatar */}
            <div className="shrink-0">
              {!avatarFailed[current.id] ? (
                <img
                  src={current.avatarUrl}
                  alt={current.avatarAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setAvatarFailed((prev) => ({ ...prev, [current.id]: true }))
                  }
                  className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-full object-cover ring-4 ring-[#F3F8FB]"
                />
              ) : (
                <div className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-full bg-[#E5F7EE] text-[#0C7C7B] font-bold text-xl flex items-center justify-center">
                  BM
                </div>
              )}
            </div>

            {/* Quote & Attribution */}
            <div className="flex-1 text-center sm:text-left min-w-0">
              <blockquote className="text-[15.5px] sm:text-[17px] leading-[1.55] font-semibold text-[#132B47]">
                {current.quote}
              </blockquote>
              <p className="mt-2.5 text-[13.5px] font-medium text-[#4D637D]">
                {current.author}
              </p>
            </div>

            {/* Prev / Next Navigation Buttons */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EFF4F9] hover:bg-[#DFECF7] active:scale-95 text-[#132B47] flex items-center justify-center transition-all duration-150"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EFF4F9] hover:bg-[#DFECF7] active:scale-95 text-[#132B47] flex items-center justify-center transition-all duration-150"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
