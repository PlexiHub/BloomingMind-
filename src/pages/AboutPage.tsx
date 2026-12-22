import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CtaBanner } from '../components/CtaBanner';
import { STORY_STEPS } from '../data/content';
import type { AppRoute } from '../utils/navigation';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  onBookClick: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onBookClick }) => {
  return (
    <div>
      {/* Page Intro */}
      <section className="pt-6 sm:pt-8 pb-2">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#F3FAFE] via-[#F7FCFF] to-[#EBF7F4] border border-[#E5F2F7] px-6 py-8 sm:px-12 sm:py-11 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-[660px]">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#E1F6EA] text-[#14683E] text-[13.5px] font-bold mb-4">
                About Us
              </span>
              <h1 className="text-[30px] sm:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#132B47]">
                Compassionate Pediatric Care in{' '}
                <span className="text-[#0C7C7B]">Narayanganj</span>
              </h1>
              <p className="mt-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#283E59] font-medium">
                Blooming Mind Therapy &amp; Wellness Center brings together speech-language
                pathologists, occupational therapists, ABA specialists, and special educators
                dedicated to helping every child flourish with confidence and dignity.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'team' })}
                className="inline-flex items-center gap-2.5 bg-[#0C7C7B] hover:bg-[#096463] text-white text-[14.5px] font-semibold px-6 py-3.5 rounded-full shadow-sm transition-colors whitespace-nowrap"
              >
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Meet Our Team</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      {/* Our Care Journey */}
      <section className="py-6 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4">
              <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
              <h2 className="text-[24px] sm:text-[30px] font-extrabold text-[#132B47]">
                Our Approach to Child Development
              </h2>
              <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STORY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[22px] bg-[#F7FCFA] border border-[#DEF2E8] p-6"
              >
                <span className="text-sm font-extrabold text-[#0C7C7B] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="mt-2 text-[16.5px] font-extrabold text-[#132B47]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3A506B] font-medium">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <TestimonialsSection />
      <CtaBanner onBookClick={onBookClick} />
    </div>
  );
};
