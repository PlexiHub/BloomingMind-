import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Phone,
  Users,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  STORY_STEPS,
  THERAPY_SERVICES,
  type ServiceId,
  type TherapyService,
} from '../data/content';
import {
  generateBookingReference,
  hasValidationErrors,
  validateAppointmentForm,
  type AppointmentFormInput,
  type AppointmentValidationErrors,
  type ConfirmedAppointment,
} from '../utils/booking';
import { ServiceIllustration } from './ServiceIcons';

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Afternoon (3:00 PM – 6:30 PM)',
];

interface AppointmentModalProps {
  isOpen: boolean;
  initialServiceId?: ServiceId;
  onClose: () => void;
  onBookingConfirmed: (booking: ConfirmedAppointment) => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  initialServiceId,
  onClose,
  onBookingConfirmed,
}) => {
  const [form, setForm] = useState<AppointmentFormInput>({
    parentName: '',
    phone: '',
    email: '',
    childAge: '',
    serviceId: initialServiceId || 'speech-therapy',
    preferredDate: '',
    preferredSlot: TIME_SLOTS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedAppointment | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        serviceId: initialServiceId || prev.serviceId || 'speech-therapy',
      }));
      setErrors({});
    }
  }, [isOpen, initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService = THERAPY_SERVICES.find((s) => s.id === form.serviceId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAppointmentForm(form);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) return;

    const record: ConfirmedAppointment = {
      ...form,
      referenceId: generateBookingReference(),
      submittedAtIso: new Date().toISOString(),
    };
    setConfirmed(record);
    onBookingConfirmed(record);
  };

  const handleResetAndClose = () => {
    setConfirmed(null);
    setForm({
      parentName: '',
      phone: '',
      email: '',
      childAge: '',
      serviceId: initialServiceId || 'speech-therapy',
      preferredDate: '',
      preferredSlot: TIME_SLOTS[0],
      notes: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132B47]/50 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-[540px] rounded-[26px] bg-white shadow-[0_24px_64px_rgba(19,43,71,0.22)] border border-slate-100 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="bg-[#0B7C7C] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Blooming Mind Therapy &amp; Wellness Center
            </p>
            <h2
              id="appointment-modal-title"
              className="text-xl sm:text-2xl font-extrabold mt-0.5"
            >
              {confirmed ? 'Appointment Request Confirmed' : 'Book an Appointment'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close appointment dialog"
            className="w-9 h-9 rounded-full bg-white hover:bg-red-50 text-[#DC2626] border border-red-200/80 shadow-xs flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5 stroke-[2.5] text-[#DC2626]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[78vh] overflow-y-auto">
          {confirmed ? (
            <div className="text-center py-2">
              <div className="w-14 h-14 rounded-full bg-[#E3F7ED] text-[#0C7C7B] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold text-[#0C7C7B]">
                Reference ID: <span className="font-mono tabular-nums">{confirmed.referenceId}</span>
              </p>
              <h3 className="text-lg font-extrabold text-[#132B47] mt-1">
                Thank you, {confirmed.parentName}!
              </h3>
              <p className="text-sm text-[#3A506B] mt-2 leading-relaxed">
                Our care coordinator will call you shortly at{' '}
                <span className="font-bold text-[#132B47]">{confirmed.phone}</span> to
                confirm your child&apos;s session at our Narayanganj center.
              </p>

              <div className="mt-5 rounded-2xl bg-[#F4FAF8] border border-[#DCF1E8] p-4 text-left text-sm space-y-2">
                <div className="flex justify-between gap-3">
                  <span className="text-[#4F6580]">Selected Service</span>
                  <span className="font-bold text-[#132B47] text-right">
                    {selectedService?.title}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#4F6580]">Child&apos;s Age</span>
                  <span className="font-bold text-[#132B47] tabular-nums">
                    {confirmed.childAge} years
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#4F6580]">Preferred Date</span>
                  <span className="font-bold text-[#132B47] tabular-nums">
                    {confirmed.preferredDate}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#4F6580]">Time Slot</span>
                  <span className="font-bold text-[#132B47] text-right">
                    {confirmed.preferredSlot}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="bg-[#0C7C7B] hover:bg-[#096463] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  Done
                </button>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#CFE5E5] hover:bg-[#F3FAFA] text-[#132B47] font-bold text-sm px-5 py-3 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-parent-name"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Parent / Guardian Name *
                  </label>
                  <input
                    id="booking-parent-name"
                    type="text"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    placeholder="e.g., Farhana Akter"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                  />
                  {errors.parentName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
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
                    htmlFor="booking-email"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="booking-email"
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
                    htmlFor="booking-child-age"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Child&apos;s Age (Years) *
                  </label>
                  <input
                    id="booking-child-age"
                    type="number"
                    min={1}
                    max={18}
                    value={form.childAge}
                    onChange={(e) => setForm({ ...form, childAge: e.target.value })}
                    placeholder="e.g., 5"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                  />
                  {errors.childAge && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                      {errors.childAge}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-bold text-[#132B47] mb-1.5"
                >
                  Therapy Service *
                </label>
                <select
                  id="booking-service"
                  value={form.serviceId}
                  onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                >
                  {THERAPY_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                    {errors.serviceId}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p role="alert" className="mt-1 text-xs font-medium text-rose-600">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-slot"
                    className="block text-xs font-bold text-[#132B47] mb-1.5"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="booking-slot"
                    value={form.preferredSlot}
                    onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-bold text-[#132B47] mb-1.5"
                >
                  Notes About Your Child (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share any goals or questions for our therapists..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#132B47] focus:border-[#0C7C7B] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#3A506B] hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] text-white text-sm font-bold px-6 py-3 rounded-full shadow-sm transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Appointment Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface ServiceDetailModalProps {
  service: TherapyService | null;
  onClose: () => void;
  onBookService: (serviceId: ServiceId) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132B47]/50 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[520px] rounded-[26px] bg-white shadow-[0_24px_64px_rgba(19,43,71,0.22)] border border-slate-100 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`${service.cardBg} px-6 py-6 flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/80 flex items-center justify-center shrink-0">
              <ServiceIllustration serviceId={service.id} />
            </div>
            <div>
              <h2
                id="service-modal-title"
                className="text-xl font-extrabold text-[#132B47] leading-snug"
              >
                {service.title}
              </h2>
              <p className="text-sm font-medium text-[#3A506B] mt-0.5">
                {service.shortDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${service.title} details`}
            className="w-9 h-9 rounded-full bg-white/75 hover:bg-white text-[#132B47] flex items-center justify-center transition-colors shrink-0 self-start"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#3A506B] border-b border-slate-100 pb-4">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
              <span>Ages: {service.ageRange}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0C7C7B]" aria-hidden="true" />
              <span>{service.sessionDuration}</span>
            </span>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2C425C] font-medium">
            {service.overview}
          </p>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0C7C7B] mb-3">
              Key Focus Areas
            </h3>
            <ul className="space-y-2.5">
              {service.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#132B47]"
                >
                  <span
                    aria-hidden="true"
                    className="w-5 h-5 rounded-full bg-[#199374] text-white flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#3A506B] hover:bg-slate-100 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookService(service.id)}
              className="inline-flex items-center justify-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] text-white text-sm font-bold px-6 py-3 rounded-full shadow-sm transition-colors"
            >
              <span>Book {service.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookClick: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  isOpen,
  onClose,
  onBookClick,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132B47]/50 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[580px] rounded-[26px] bg-white shadow-[0_24px_64px_rgba(19,43,71,0.22)] border border-slate-100 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#0B7C7C] to-[#179687] px-6 py-6 text-white flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Our Story &amp; Approach
              </p>
              <h2 id="story-modal-title" className="text-xl sm:text-2xl font-extrabold">
                How Every Child Blooms With Us
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Our Story dialog"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2C425C] font-medium">
            Founded in Narayanganj, Blooming Mind Therapy &amp; Wellness Center Ltd.
            brings speech therapists, occupational therapists, ABA specialists, and
            special educators together in a warm, sensory-friendly home where
            children build confidence at their own pace.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {STORY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#F4FAF8] border border-[#DEF2E8] p-4"
              >
                <span className="text-xs font-extrabold text-[#0C7C7B] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-sm font-extrabold text-[#132B47] mt-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#3A506B] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-[#3A506B] hover:bg-slate-100 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookClick();
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#0C7C7B] hover:bg-[#096463] text-white text-sm font-bold px-6 py-3 rounded-full shadow-sm transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
