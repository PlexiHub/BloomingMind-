import React, { useState } from 'react';
import { ArrowRight, Calendar, Play } from 'lucide-react';
import { ASSETS } from '../data/content';
import { HeartOutlineDoodle, PaperPlaneDoodle, SunDoodle } from './ServiceIcons';

interface HeroSectionProps {
  onBookClick: () => void;
  onWatchStoryClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onWatchStoryClick,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-3 sm:pt-5 pb-8 sm:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#F3FAFE] via-[#F7FCFF] to-[#EBF7F4] border border-[#E5F2F7]/80">
          {/* Soft organic pastel mint mound behind right-side child photo */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -right-12 -bottom-24 w-[52%] h-[92%] rounded-tl-[260px] rounded-tr-[140px] bg-[#D6F1E6]/75 pointer-events-none"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch gap-4 lg:gap-0 lg:min-h-[445px]">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 px-6 pt-8 pb-2 sm:px-10 sm:pt-10 lg:pl-12 lg:pr-0 lg:py-12 z-20 flex flex-col justify-center">
              {/* Soft mint badge matching reference */}
              <div className="inline-flex items-center self-start px-4 py-1.5 rounded-full bg-[#E1F6EA] text-[#14683E] text-[13.5px] sm:text-[14.5px] font-bold tracking-[0.01em] mb-5">
                Grow • Learn • Thrive
              </div>

              {/* Two-tone hero headline with golden sparkle burst */}
              <h1 className="text-[31px] sm:text-[39px] lg:text-[40px] xl:text-[44px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#132B47]">
                <span className="relative inline-block">
                  Helping Every Child
                  <svg
                    viewBox="0 0 36 32"
                    className="hidden sm:inline-block w-7 h-7 -mt-6 ml-1.5 text-[#F6C231] align-top"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 10L11 4M15 16L25 11M18 24L27 25"
                      stroke="currentColor"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="block text-[#0C7C7B] mt-1 lg:whitespace-nowrap">
                  Reach Their Full Potential
                </span>
              </h1>

              {/* Supporting copy */}
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.6] text-[#283E59] max-w-[475px] font-medium">
                At Blooming Mind, we provide compassionate and evidence-based
                therapy services for children with developmental, behavioural
                and learning challenges.
              </p>

              {/* CTA Row */}
              <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0C7C7B] hover:bg-[#096463] active:scale-[0.98] text-white text-[14.5px] font-semibold px-6 py-3.5 rounded-full shadow-[0_6px_18px_rgba(12,124,123,0.22)] transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onWatchStoryClick}
                  className="group inline-flex items-center gap-2.5 text-[#0C7C7B] hover:text-[#095E5D] text-[14.5px] font-bold py-2 px-1 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <span className="w-10 h-10 rounded-full border-2 border-[#0C7C7B] group-hover:bg-[#0C7C7B] group-hover:text-white flex items-center justify-center transition-colors duration-150 shrink-0">
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Watch Our Story</span>
                </button>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[275px] sm:min-h-[350px] lg:min-h-[445px]">
              {/* Hand-drawn floating doodles matching reference */}
              <HeartOutlineDoodle
                className="w-7 h-7 sm:w-8 sm:h-8 absolute top-6 left-6 sm:left-10 lg:top-10 lg:left-8 z-20 pointer-events-none"
                stroke="#6BAEE2"
              />
              <SunDoodle className="w-14 h-14 sm:w-20 sm:h-20 lg:w-[86px] lg:h-[86px] absolute top-3 right-3 sm:top-4 sm:right-5 z-20 pointer-events-none" />
              <PaperPlaneDoodle className="w-24 sm:w-28 lg:w-32 absolute top-[45%] right-1 sm:right-3 z-20 pointer-events-none" />

              {/* Hero Child Photograph */}
              {!imgError ? (
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={ASSETS.heroChild}
                    alt="Happy young boy in a bright yellow sweater smiling with colorful wooden stacking rings and building blocks"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-[285px] sm:h-[360px] lg:h-full object-cover object-[58%_28%] lg:object-[64%_center] scale-[1.06] [mask-image:linear-gradient(to_bottom,transparent_0%,black_16%,black_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_12%,black_35%,black_100%)]"
                  />
                </div>
              ) : (
                <div className="w-full h-[320px] rounded-2xl bg-gradient-to-br from-[#D6F1E6] to-[#E6F4FC] flex flex-col items-center justify-center text-[#0C7C7B] p-6 text-center">
                  <span className="font-bold text-lg">Joyful Play-Based Therapy</span>
                  <span className="text-sm text-[#283E59] mt-1">
                    Supporting communication, motor skills &amp; confidence
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
