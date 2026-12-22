import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { CONTACT_INFO, THERAPY_SERVICES } from '../data/content';
import {
  generateInquiryReference,
  hasContactErrors,
  validateContactForm,
  type ConfirmedContactInquiry,
  type ContactFormInput,
  type ContactValidationErrors,
} from '../utils/booking';

interface ContactPageProps {
  onBookClick: () => void;
  onInquirySubmitted: (inquiry: ConfirmedContactInquiry) => void;
}

const INTEREST_OPTIONS = [
  'Not sure yet',
  ...THERAPY_SERVICES.map((s) => s.title),
];

export const ContactPage: React.FC<ContactPageProps> = ({
  onInquirySubmitted,
}) => {
  const [form, setForm] = useState<ContactFormInput>({
    fullName: '',
    phone: '',
    childAge: '',
    interestedIn: INTEREST_OPTIONS[0],
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitted, setSubmitted] = useState<ConfirmedContactInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    if (hasContactErrors(validationErrors)) return;

    const record: ConfirmedContactInquiry = {
      ...form,
      referenceId: generateInquiryReference(),
      submittedAtIso: new Date().toISOString(),
    };
    setSubmitted(record);
    onInquirySubmitted(record);
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm({
      fullName: '',
      phone: '',
      childAge: '',
      interestedIn: INTEREST_OPTIONS[0],
    });
    setErrors({});
  };

  return (
    <section className="w-full bg-[#124844] text-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <h1
              className="text-[36px] sm:text-[44px] font-bold leading-[1.15] tracking-[-0.01em] text-white max-w-[360px]"
              style={{ fontFamily: 'var(--font-hand)' }}
            >
              Let&apos;s talk about your child
            </h1>

            <p className="mt-4 text-[15px] leading-[1.6] text-[#B4D1CD] max-w-[360px] font-normal">
              Leave your number and we&apos;ll call you back. Or reach us directly.
            </p>

            <ul className="mt-9 space-y-5">
              {/* Phone */}
              <li className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#EE4D4D] mt-2 shrink-0"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#9AC0BC] leading-none">
                    Phone
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1.5 inline-block text-[15px] font-semibold text-white hover:text-[#B4E8E0] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#3298EB] mt-2 shrink-0"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#9AC0BC] leading-none">
                    Email
                  </p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="mt-1.5 inline-block text-[15px] font-semibold text-white hover:text-[#B4E8E0] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>

              {/* Visit */}
              <li className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#52C14B] mt-2 shrink-0"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#9AC0BC] leading-none">
                    Visit
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-white">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </li>

              {/* Open */}
              <li className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#F3C22E] mt-2 shrink-0"
                />
                <div>
                  <p className="text-[12px] font-medium text-[#9AC0BC] leading-none">
                    Open
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-white">
                    Saturday to Thursday, 9 am to 7 pm
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Request a call back card */}
          <div className="lg:col-span-7 flex lg:justify-end">
            <div className="w-full max-w-[540px] rounded-[24px] bg-[#F5F8F6] text-[#132B47] px-6 py-8 sm:px-9 sm:py-10 shadow-[0_18px_46px_rgba(0,0,0,0.2)] min-h-[370px] sm:min-h-[410px] flex flex-col justify-start">
              {submitted ? (
                <div className="my-auto text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-[#E0F3EE] text-[#157E77] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#157E77]">
                    Reference:{' '}
                    <span className="font-mono tabular-nums">{submitted.referenceId}</span>
                  </p>
                  <h2
                    id="contact-confirmation-heading"
                    className="mt-1.5 text-[24px] font-bold text-[#145550]"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    We&apos;ll call you back soon, {submitted.fullName}!
                  </h2>
                  <p className="mt-2.5 text-sm text-[#3F5765] max-w-[380px] mx-auto leading-relaxed">
                    Our care coordinator will reach out at{' '}
                    <strong className="text-[#132B47]">{submitted.phone}</strong> regarding{' '}
                    <strong className="text-[#132B47]">{submitted.interestedIn}</strong> for your
                    child ({submitted.childAge}).
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center bg-[#177E77] hover:bg-[#126761] text-white text-sm font-semibold px-7 py-3 rounded-full transition-colors"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <>
                  <h2
                    className="text-[22px] sm:text-[25px] font-bold text-[#145550]"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    Request a call back
                  </h2>

                  <form onSubmit={handleSubmit} noValidate className="mt-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
                      {/* Your name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[12.5px] font-semibold text-[#3C5552] mb-1.5"
                        >
                          Your name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full rounded-[12px] bg-white border border-[#DCE5E1] px-3.5 py-2.5 text-[14px] text-[#132B47] placeholder:text-[#98ABA8] focus:border-[#177E77] focus:outline-none transition-colors"
                        />
                        {errors.fullName && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Phone number */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[12.5px] font-semibold text-[#3C5552] mb-1.5"
                        >
                          Phone number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full rounded-[12px] bg-white border border-[#DCE5E1] px-3.5 py-2.5 text-[14px] text-[#132B47] placeholder:text-[#98ABA8] focus:border-[#177E77] focus:outline-none transition-colors"
                        />
                        {errors.phone && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Child's age */}
                      <div>
                        <label
                          htmlFor="contact-child-age"
                          className="block text-[12.5px] font-semibold text-[#3C5552] mb-1.5"
                        >
                          Child&apos;s age
                        </label>
                        <input
                          id="contact-child-age"
                          type="text"
                          value={form.childAge}
                          onChange={(e) => setForm({ ...form, childAge: e.target.value })}
                          placeholder="e.g. 3 years"
                          className="w-full rounded-[12px] bg-white border border-[#DCE5E1] px-3.5 py-2.5 text-[14px] text-[#132B47] placeholder:text-[#98ABA8] focus:border-[#177E77] focus:outline-none transition-colors"
                        />
                        {errors.childAge && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {errors.childAge}
                          </p>
                        )}
                      </div>

                      {/* Interested in */}
                      <div>
                        <label
                          htmlFor="contact-interest"
                          className="block text-[12.5px] font-semibold text-[#3C5552] mb-1.5"
                        >
                          Interested in
                        </label>
                        <div className="relative">
                          <select
                            id="contact-interest"
                            value={form.interestedIn}
                            onChange={(e) =>
                              setForm({ ...form, interestedIn: e.target.value })
                            }
                            className="w-full appearance-none rounded-[12px] bg-white border border-[#DCE5E1] pl-3.5 pr-9 py-2.5 text-[14px] text-[#132B47] focus:border-[#177E77] focus:outline-none transition-colors"
                          >
                            {INTEREST_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="w-4 h-4 text-[#5A726F] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center bg-[#177E77] hover:bg-[#126761] active:scale-[0.98] text-white text-[14px] font-semibold px-7 py-3 rounded-full shadow-xs transition-all"
                      >
                        Request a call back
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
