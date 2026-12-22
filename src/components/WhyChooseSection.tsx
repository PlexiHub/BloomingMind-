import React from 'react';
import { WHY_CHOOSE_ITEMS } from '../data/content';
import { WhyChooseIcon } from './ServiceIcons';

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="why-us" className="py-6 sm:py-8 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[26px] sm:rounded-[30px] bg-[#E5F7EE] px-5 py-8 sm:px-10 sm:py-10">
          {/* Heading with flanking teal lines */}
          <div className="flex items-center justify-center gap-3.5 sm:gap-5 mb-7 sm:mb-9">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 sm:w-16 bg-[#4EC3C3] rounded-full shrink-0"
            />
            <h2 className="text-[22px] sm:text-[28px] font-extrabold tracking-[-0.015em] text-[#132B47] text-center">
              Why Choose Blooming Mind?
            </h2>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 sm:w-16 bg-[#4EC3C3] rounded-full shrink-0"
            />
          </div>

          {/* 4 Pillars with vertical dividers on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-4 lg:gap-0 lg:divide-x lg:divide-[#C4E6D6]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center px-3 sm:px-6"
              >
                <div className="mb-3">
                  <WhyChooseIcon iconKey={item.iconKey} />
                </div>
                <h3 className="text-[15px] sm:text-[16px] font-bold text-[#132B47] leading-snug">
                  <span className="block">{item.titleLine1}</span>
                  <span className="block">{item.titleLine2}</span>
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
