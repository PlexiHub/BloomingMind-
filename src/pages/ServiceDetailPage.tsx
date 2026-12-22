import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Phone,
  Users,
} from 'lucide-react';
import {
  CONTACT_INFO,
  THERAPY_SERVICES,
  type ServiceId,
  type TherapyService,
} from '../data/content';
import { ServiceIllustration } from '../components/ServiceIcons';
import { CtaBanner } from '../components/CtaBanner';
import type { AppRoute } from '../utils/navigation';

interface ServiceDetailPageProps {
  service: TherapyService;
  onNavigate: (route: AppRoute) => void;
  onBookService: (serviceId: ServiceId) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigate,
  onBookService,
}) => {
  const [imgError, setImgError] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const otherServices = THERAPY_SERVICES.filter((item) => item.id !== service.id);

  return (
    <div>
      {/* Breadcrumb & Hero */}
      <section className="pt-4 sm:pt-6 pb-8 sm:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#4F6580] mb-4"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="inline-flex items-center gap-1.5 hover:text-[#0C7C7B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span>Our Services</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#132B47]">{service.title}</span>
          </nav>

          <div
            className={`${service.cardBg} rounded-[28px] sm:rounded-[34px] overflow-hidden border border-slate-100/80`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Info */}
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="w-16 h-16 rounded-2xl bg-white/85 shadow-xs flex items-center justify-center mb-5">
                  <ServiceIllustration serviceId={service.id} />
                </div>

                <h1 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#132B47]">
                  {service.title}
                </h1>

                <p className="mt-3 text-[16px] sm:text-[17.5px] font-bold text-[#0C7C7B] leading-snug">
                  {service.tagline}
                </p>

                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#283E59] font-medium">
                  {service.overview}
                </p>

                {/* Clean unboxed metadata row */}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[#354C68]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
                    <span>Ages {service.ageRange}</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
                    <span>{service.sessionDuration}</span>
                  </span>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-[460px]">
                  <button
                    type="button"
                    onClick={() => onBookService(service.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#0C7C7B] hover:bg-[#096463] active:scale-[0.98] text-white text-[13px] sm:text-[14.5px] font-semibold px-3 sm:px-5 py-3.5 rounded-full shadow-[0_6px_18px_rgba(12,124,123,0.22)] transition-all whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </button>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3.5 rounded-full bg-white hover:bg-[#F4FAF9] text-[#132B47] border border-[#CFE5E5] font-bold text-[13px] sm:text-[14.5px] shadow-xs transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#0C7C7B] shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              {/* Right Full-Height Photo */}
              <div className="lg:col-span-6 p-4 pt-0 lg:p-5 flex items-stretch">
                {!imgError ? (
                  <img
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-[260px] sm:h-[360px] lg:h-full lg:min-h-[420px] object-cover rounded-[22px] sm:rounded-[26px] shadow-[0_12px_28px_rgba(19,43,71,0.08)]"
                  />
                ) : (
                  <div className="w-full min-h-[280px] rounded-[22px] bg-white/70 flex flex-col items-center justify-center p-6 text-center">
                    <ServiceIllustration serviceId={service.id} />
                    <span className="mt-3 font-bold text-[#132B47]">{service.title}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview & Who Can Benefit */}
      <section className="py-8 sm:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#132B47]">
                How Our {service.title} Helps
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#2E445E] font-medium">
                {service.extendedDescription}
              </p>

              <div className="pt-2">
                <h3 className="text-base font-extrabold text-[#132B47] mb-3.5">
                  Key Focus Areas
                </h3>
                <ul className="space-y-3">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] font-semibold text-[#132B47]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 rounded-full bg-[#199374] text-white flex items-center justify-center shrink-0 mt-0.5"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[26px] bg-[#F4FAF8] border border-[#DDF1E8] p-6 sm:p-8 h-full">
                <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#132B47]">
                  Who Can Benefit?
                </h2>
                <p className="mt-2 text-sm text-[#3A506B] font-medium leading-relaxed">
                  Families often reach out to Blooming Mind for {service.title} when they notice:
                </p>
                <ul className="mt-5 space-y-3.5">
                  {service.whoCanBenefit.map((sign) => (
                    <li
                      key={sign}
                      className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#132B47] font-medium"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#0C7C7B] mt-2 shrink-0"
                      />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-[#D6ECE2]">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'team' })}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0C7C7B] hover:text-[#095E5D] transition-colors"
                  >
                    <span>Meet Our Therapy Specialists</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Therapy Process */}
      <section className="py-6 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-[#E5F7EE] px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex items-center justify-center gap-4 mb-8">
              <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
              <h2 className="text-[22px] sm:text-[28px] font-extrabold text-[#132B47] text-center">
                What to Expect
              </h2>
              <span aria-hidden="true" className="h-[1.5px] w-10 sm:w-16 bg-[#4EC3C3] rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-[20px] bg-white p-6 shadow-[0_6px_22px_rgba(19,43,71,0.05)] border border-white"
                >
                  <span className="text-sm font-extrabold text-[#0C7C7B] tabular-nums">
                    {step.step}.
                  </span>
                  <h3 className="mt-1.5 text-[17px] font-extrabold text-[#132B47]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A506B] font-medium">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#132B47] text-center mb-6">
            Common Parent Questions
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#E4EFF4] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7FCFA] transition-colors"
                  >
                    <span className="text-[15px] sm:text-[16px] font-bold text-[#132B47]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0C7C7B] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm sm:text-[15px] leading-relaxed text-[#3A506B] font-medium border-t border-slate-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Therapy Services */}
      <section className="py-8 sm:py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#132B47] mb-5">
            Explore Other Therapy Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ page: 'service', serviceId: item.id })}
                className={`${item.cardBg} ${item.cardHoverBg} rounded-[20px] p-5 text-left flex flex-col justify-between transition-all hover:-translate-y-0.5`}
              >
                <div>
                  <h3 className="text-[16px] font-extrabold text-[#132B47]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#354C68] font-medium">
                    {item.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0C7C7B]">
                  <span>View Program</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onBookClick={() => onBookService(service.id)} />
    </div>
  );
};
