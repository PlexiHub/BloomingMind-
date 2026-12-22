import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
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

const TOPIC_OPTIONS = [
  'General Inquiry',
  ...THERAPY_SERVICES.map((s) => s.title),
  'Preschool / Special School Admission',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  onBookClick,
  onInquirySubmitted,
}) => {
  const [form, setForm] = useState<ContactFormInput>({
    fullName: '',
    phone: '',
    email: '',
    topic: TOPIC_OPTIONS[0],
    message: '',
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

  const handleSendAnother = () => {
    setSubmitted(null);
    setForm({
      fullName: '',
      phone: '',
      email: '',
      topic: TOPIC_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="pt-6 sm:pt-8 pb-8 sm:pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#F3FAFE] via-[#F7FCFF] to-[#EBF7F4] border border-[#E5F2F7] px-6 py-8 sm:px-12 sm:py-11 text-center">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#E1F6EA] text-[#14683E] text-[13.5px] font-bold mb-4">
              Get in Touch
            </span>
            <h1 className="text-[30px] sm:text-[42px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#132B47]">
              Contact <span className="text-[#0C7C7B]">Blooming Mind</span>
            </h1>
            <p className="mt-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#283E59] font-medium max-w-[620px] mx-auto">
              Have questions about speech therapy, occupational therapy, ABA, or school
              admissions? Reach out to our care coordinators in Narayanganj—we are happy to guide you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Contact Info + Validated Inquiry Form */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* Left: Clinic Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[26px] bg-white border border-[#E4EFF4] shadow-[0_10px_30px_rgba(19,43,71,0.05)] p-6 sm:p-7 space-y-5">
                <h2 className="text-[20px] font-extrabold text-[#132B47]">
                  Direct Contact Details
                </h2>

                <div className="space-y-4">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex items-start gap-3.5 group rounded-2xl p-3 -mx-3 hover:bg-[#F3FAF8] transition-colors"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-[#E3F7ED] text-[#0C7C7B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4F6580]">
                        Phone &amp; Helpline
                      </p>
                      <p className="text-[16px] font-extrabold text-[#132B47] group-hover:text-[#0C7C7B] transition-colors mt-0.5 tabular-nums">
                        {CONTACT_INFO.phoneDisplay}
                      </p>
                      <p className="text-xs text-[#4F6580] mt-0.5">
                        Call directly for quick assessment inquiries
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex items-start gap-3.5 group rounded-2xl p-3 -mx-3 hover:bg-[#F3FAF8] transition-colors"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-[#E2F2FD] text-[#1F78B4] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4F6580]">
                        Email Address
                      </p>
                      <p className="text-[15.5px] font-extrabold text-[#132B47] group-hover:text-[#0C7C7B] transition-colors mt-0.5 break-all">
                        {CONTACT_INFO.email}
                      </p>
                      <p className="text-xs text-[#4F6580] mt-0.5">
                        We respond to all parent emails within one business day
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3 -mx-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#FDECEF] text-[#D95B73] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4F6580]">
                        Center Location
                      </p>
                      <p className="text-[15px] font-bold text-[#132B47] mt-0.5 leading-snug">
                        {CONTACT_INFO.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 -mx-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#FEEFD3] text-[#C47B1B] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4F6580]">
                        Visiting Hours
                      </p>
                      <p className="text-[14.5px] font-bold text-[#132B47] mt-0.5">
                        {CONTACT_INFO.hoursWeekday}
                      </p>
                      <p className="text-[13.5px] font-semibold text-[#4F6580] mt-0.5">
                        {CONTACT_INFO.hoursClosed}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ready to Book Card */}
              <div className="rounded-[26px] bg-[#0B7C7C] text-white p-6 sm:p-7">
                <h2 className="text-[19px] font-extrabold">
                  Prefer to Schedule an Assessment Now?
                </h2>
                <p className="mt-2 text-sm text-white/90 leading-relaxed font-medium">
                  Choose a therapy service and preferred time slot directly through our quick
                  appointment booking form.
                </p>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="mt-5 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F0FAF9] text-[#132B47] text-sm font-bold px-6 py-3 rounded-full shadow-xs transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </button>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-white border border-[#E4EFF4] shadow-[0_10px_30px_rgba(19,43,71,0.05)] p-6 sm:p-9">
                {submitted ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-[#E3F7ED] text-[#0C7C7B] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0C7C7B]">
                      Reference ID:{' '}
                      <span className="font-mono tabular-nums">{submitted.referenceId}</span>
                    </p>
                    <h2
                      id="contact-confirmation-heading"
                      className="text-2xl font-extrabold text-[#132B47] mt-1.5"
                    >
                      Message Received, {submitted.fullName}!
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#3A506B] max-w-[460px] mx-auto leading-relaxed font-medium">
                      Thank you for reaching out to Blooming Mind. Our team will contact you at{' '}
                      <strong className="text-[#132B47]">{submitted.phone}</strong> regarding{' '}
                      <strong className="text-[#132B47]">{submitted.topic}</strong>.
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleSendAnother}
                        className="bg-[#0C7C7B] hover:bg-[#096463] text-white text-sm font-bold px-6 py-3 rounded-full transition-colors"
                      >
                        Send Another Message
                      </button>
                      <button
                        type="button"
                        onClick={onBookClick}
                        className="border border-[#CFE5E5] hover:bg-[#F3FAFA] text-[#132B47] text-sm font-bold px-6 py-3 rounded-full transition-colors"
                      >
                        Book an Appointment
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#132B47]">
                      Send Us a Message
                    </h2>
                    <p className="mt-1.5 text-sm text-[#4F6580] font-medium">
                      Fill out the form below and our Narayanganj center team will get back to you promptly.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-bold text-[#132B47] mb-1.5"
                          >
                            Your Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.fullName}
                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                            placeholder="e.g., Nusrat Jahan"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                          />
                          {errors.fullName && (
                            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-bold text-[#132B47] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="01410-999409"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                          />
                          {errors.phone && (
                            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-bold text-[#132B47] mb-1.5"
                          >
                            Email Address (Optional)
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="parent@example.com"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                          />
                          {errors.email && (
                            <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-topic"
                            className="block text-xs font-bold text-[#132B47] mb-1.5"
                          >
                            Service / Topic
                          </label>
                          <select
                            id="contact-topic"
                            value={form.topic}
                            onChange={(e) => setForm({ ...form, topic: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                          >
                            {TOPIC_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-bold text-[#132B47] mb-1.5"
                        >
                          Your Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about your child's age, questions, or how we can help..."
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none resize-none"
                        />
                        {errors.message && (
                          <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] active:scale-[0.98] text-white text-sm font-bold px-7 py-3.5 rounded-full shadow-sm transition-all"
                        >
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>Send Message</span>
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
    </div>
  );
};
