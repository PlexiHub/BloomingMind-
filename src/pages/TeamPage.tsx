import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  GraduationCap,
  Languages,
  Sparkles,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/content';
import { CtaBanner } from '../components/CtaBanner';
import type { AppRoute } from '../utils/navigation';

interface TeamPageProps {
  onNavigate: (route: AppRoute) => void;
  onBookClick: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ onNavigate, onBookClick }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div>
      {/* Hero Banner */}
      <section className="pt-4 sm:pt-6 pb-8 sm:pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#4F6580] mb-4"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="inline-flex items-center gap-1.5 hover:text-[#0C7C7B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>About Us</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#132B47]">Our Team</span>
          </nav>

          <div className="rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#F3FAFE] via-[#F7FCFF] to-[#EBF7F4] border border-[#E5F2F7] px-6 py-8 sm:px-12 sm:py-11 text-center">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#E1F6EA] text-[#14683E] text-[13.5px] font-bold mb-4">
              Our Specialists
            </span>
            <h1 className="text-[30px] sm:text-[40px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#132B47] max-w-[680px] mx-auto">
              Meet the Caring Therapists Behind{' '}
              <span className="text-[#0C7C7B]">Blooming Mind</span>
            </h1>
            <p className="mt-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#283E59] font-medium max-w-[650px] mx-auto">
              Our multidisciplinary clinicians bring university training, clinical experience,
              and genuine warmth to every child&apos;s developmental journey.
            </p>
          </div>
        </div>
      </section>

      {/* Therapist Cards Grid (Direct info display — no drill-down profile needed) */}
      <section className="py-4 sm:py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="rounded-[26px] bg-white border border-[#E4EFF4] shadow-[0_10px_30px_rgba(19,43,71,0.06)] overflow-hidden flex flex-col"
              >
                {/* Portrait */}
                <div className="aspect-[4/3.6] bg-[#EDF7FA] overflow-hidden">
                  {!failedImages[member.id] ? (
                    <img
                      src={member.photoUrl}
                      alt={member.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [member.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#E5F7EE] text-[#0C7C7B] font-extrabold text-3xl">
                      {member.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-[21px] font-extrabold text-[#132B47] leading-snug">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-[14.5px] font-bold text-[#0C7C7B]">
                    {member.designation}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#EDF3F7] space-y-3 text-sm text-[#2E445E] flex-1">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="w-4 h-4 text-[#0C7C7B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-bold text-[#132B47] leading-snug">
                          {member.graduation}
                        </p>
                        <p className="text-[13px] text-[#4F6580] mt-0.5 leading-snug">
                          {member.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Briefcase
                        className="w-4 h-4 text-[#0C7C7B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-[#132B47]">{member.experience}</span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Award
                        className="w-4 h-4 text-[#0C7C7B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[13.5px] leading-relaxed font-medium">
                        {member.specialization}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Languages
                        className="w-4 h-4 text-[#0C7C7B] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[13.5px] font-medium text-[#4F6580]">
                        Languages: <strong className="text-[#132B47]">{member.languages}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Collaboration Strip */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-[#E5F7EE] px-6 py-8 sm:px-10 sm:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-4 max-w-[740px]">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#0C7C7B] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-[19px] sm:text-[22px] font-extrabold text-[#132B47]">
                  Collaborative Care Under One Roof
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#2E445E] font-medium">
                  Our speech therapists, occupational therapists, ABA specialists, and special
                  educators hold weekly case reviews together so every part of your child&apos;s
                  therapy plan supports the same real-world milestones.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="px-6 py-3 rounded-full bg-white hover:bg-[#F3FAF7] text-[#132B47] font-bold text-sm shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>

      <CtaBanner onBookClick={onBookClick} />
    </div>
  );
};
