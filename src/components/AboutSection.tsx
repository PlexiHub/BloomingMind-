import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ASSETS } from '../data/content';
import { HeartOutlineDoodle } from './ServiceIcons';

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-10 sm:py-14 scroll-mt-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Therapist & Child Photo with soft organic pastel sky-blue backdrop */}
          <div className="lg:col-span-5 relative">
            {/* Soft blue organic curved shape behind top-right/bottom-right of photo */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-5 top-3 bottom-2 w-20 rounded-[48px] bg-[#E1F3FC] -z-10"
            />
            {!imgError ? (
              <div className="relative rounded-[28px] overflow-hidden shadow-[0_14px_34px_rgba(19,43,71,0.08)] bg-[#F2F8FB]">
                <img
                  src={ASSETS.aboutTherapistChild}
                  alt="Smiling Blooming Mind child therapist playing with wooden stacking rings alongside a happy young girl"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-[270px] sm:h-[330px] lg:h-[340px] object-cover object-center"
                />
              </div>
            ) : (
              <div className="w-full h-[320px] rounded-[28px] bg-[#E3F5EE] flex flex-col items-center justify-center p-6 text-center text-[#0C7C7B]">
                <span className="font-bold text-lg">Compassionate 1-on-1 Care</span>
                <span className="text-sm text-[#283E59] mt-1">
                  Warm pediatric therapists nurturing every milestone
                </span>
              </div>
            )}
          </div>

          {/* Right: About Copy + Floating Organic Quote Bubble */}
          <div className="lg:col-span-7 relative">
            <div className="flex flex-col xl:flex-row xl:items-center gap-6">
              {/* Main text column */}
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#E1F6EA] text-[#14683E] text-[13.5px] font-bold mb-4">
                  About Blooming Mind
                </span>

                <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.18] tracking-[-0.015em] text-[#132B47]">
                  A Safe Space for
                  <span className="block">
                    Your Child&apos;s{' '}
                    <span className="text-[#0C7C7B]">Bright Future</span>
                  </span>
                </h2>

                <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.65] text-[#2E445E] font-medium max-w-[470px]">
                  Blooming Mind Therapy &amp; Wellness Center Ltd. is dedicated to
                  supporting children and families through personalized therapy,
                  professional care, and a nurturing environment.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {ABOUT_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[15px] font-semibold text-[#132B47]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 rounded-full bg-[#199374] text-white flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right decorative coral heart + pastel-lime organic quote bubble */}
              <div className="relative flex flex-col items-center xl:items-end justify-center shrink-0 xl:w-[215px]">
                <HeartOutlineDoodle
                  className="w-10 h-10 mb-3 self-end mr-4 hidden sm:block"
                  stroke="#F492A8"
                />
                <div
                  className="relative bg-[#E7F6D5] px-7 py-7 text-center shadow-[0_6px_22px_rgba(122,193,102,0.14)] max-w-[240px] w-full"
                  style={{
                    borderRadius: '54% 46% 52% 48% / 48% 55% 45% 52%',
                  }}
                >
                  <p
                    className="text-[19px] sm:text-[20px] leading-[1.32] text-[#1A354E] -rotate-3"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    Because every child deserves a chance to bloom...
                  </p>
                  <svg
                    viewBox="0 0 120 14"
                    className="w-28 h-3.5 mx-auto mt-1.5 text-[#A5DA80] -rotate-2"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8C34 4 82 3 116 7"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 12C44 9 80 8.5 104 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
