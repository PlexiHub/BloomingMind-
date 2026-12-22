export interface AppointmentFormInput {
  parentName: string;
  phone: string;
  email: string;
  childAge: string;
  serviceId: string;
  preferredDate: string;
  preferredSlot: string;
  notes: string;
}

export interface AppointmentValidationErrors {
  parentName?: string;
  phone?: string;
  email?: string;
  childAge?: string;
  serviceId?: string;
  preferredDate?: string;
}

export interface ConfirmedAppointment extends AppointmentFormInput {
  referenceId: string;
  submittedAtIso: string;
}

/**
 * Pure carousel index stepper supporting wrap-around navigation.
 */
export function stepCarouselIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalItems: number
): number {
  if (totalItems <= 0) return 0;
  const normalized = ((currentIndex % totalItems) + totalItems) % totalItems;
  if (direction === 'next') {
    return (normalized + 1) % totalItems;
  }
  return (normalized - 1 + totalItems) % totalItems;
}

/**
 * Validates Bangladesh & international phone formats (7 to 15 digits after stripping separators).
 */
export function isValidPhoneNumber(rawPhone: string): boolean {
  const digits = rawPhone.replace(/[\s\-()+]/g, '');
  return /^\d{7,15}$/.test(digits);
}

/**
 * Validates appointment booking form fields without silently substituting fallback values.
 */
export function validateAppointmentForm(
  input: AppointmentFormInput
): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};

  if (!input.parentName.trim() || input.parentName.trim().length < 2) {
    errors.parentName = 'Please enter parent or guardian full name.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Please provide a contact phone number.';
  } else if (!isValidPhoneNumber(input.phone)) {
    errors.phone = 'Enter a valid phone number (e.g., 01410-999409).';
  }

  if (input.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  const parsedAge = Number(input.childAge);
  if (!input.childAge.trim() || Number.isNaN(parsedAge) || parsedAge < 1 || parsedAge > 18) {
    errors.childAge = 'Enter child’s age between 1 and 18 years.';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId = 'Please select a therapy service.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please choose a preferred date.';
  }

  return errors;
}

export function hasValidationErrors(errors: AppointmentValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Deterministic-format booking confirmation reference code (e.g. BM-2026-4821).
 */
export function generateBookingReference(seedNumber?: number): string {
  const suffix =
    typeof seedNumber === 'number'
      ? String((Math.abs(Math.floor(seedNumber)) % 9000) + 1000)
      : String(Math.floor(1000 + Math.random() * 9000));
  return `BM-2026-${suffix}`;
}

export interface ContactFormInput {
  fullName: string;
  phone: string;
  childAge: string;
  interestedIn: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  phone?: string;
  childAge?: string;
}

export interface ConfirmedContactInquiry extends ContactFormInput {
  referenceId: string;
  submittedAtIso: string;
}

/**
 * Validates the Request a call back contact form.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (!isValidPhoneNumber(input.phone)) {
    errors.phone = 'Enter a valid phone number (e.g., 01410-999409).';
  }

  if (!input.childAge.trim()) {
    errors.childAge = "Please enter your child's age.";
  }

  return errors;
}

export function hasContactErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateInquiryReference(seedNumber?: number): string {
  const suffix =
    typeof seedNumber === 'number'
      ? String((Math.abs(Math.floor(seedNumber)) % 9000) + 1000)
      : String(Math.floor(1000 + Math.random() * 9000));
  return `INQ-2026-${suffix}`;
}
