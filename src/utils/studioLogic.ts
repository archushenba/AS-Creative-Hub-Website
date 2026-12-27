import {
  PortfolioCategory,
  PortfolioProject,
  ServiceCategory,
  ServiceItem,
  STUDIO_INFO,
} from './studioData';

export interface InquiryFormInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: InquiryValidationErrors;
}

export interface SavedInquiry extends InquiryFormInput {
  id: string;
  submittedAt: string;
}

const STORAGE_KEY = 'as_creative_hub_inquiries_v1';

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategory,
): ServiceItem[] {
  if (category === 'All') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function filterPortfolio(
  projects: PortfolioProject[],
  category: PortfolioCategory,
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateInquiryForm(
  input: InquiryFormInput,
): InquiryValidationResult {
  const errors: InquiryValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();
  const trimmedService = input.service.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedPhone.length > 0 && trimmedPhone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone/WhatsApp number or leave blank.';
  }

  if (!trimmedService) {
    errors.service = 'Please select the service you need.';
  }

  if (trimmedMessage.length < 15) {
    errors.message = 'Please share a brief note about your project (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppMessage(input?: Partial<InquiryFormInput>): string {
  if (!input || (!input.name && !input.service && !input.message)) {
    return `Hi ${STUDIO_INFO.name}! I would like to discuss a creative project.`;
  }

  const lines = [`Hi ${STUDIO_INFO.name}! I have a project inquiry:`];
  if (input.name?.trim()) lines.push(`Name: ${input.name.trim()}`);
  if (input.email?.trim()) lines.push(`Email: ${input.email.trim()}`);
  if (input.phone?.trim()) lines.push(`Phone: ${input.phone.trim()}`);
  if (input.service?.trim()) lines.push(`Service: ${input.service.trim()}`);
  if (input.budget?.trim()) lines.push(`Budget: ${input.budget.trim()}`);
  if (input.message?.trim()) lines.push(`Details: ${input.message.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  input?: Partial<InquiryFormInput>,
  phoneNumber: string = STUDIO_INFO.whatsappNumber,
): string {
  const cleanDigits = phoneNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(buildWhatsAppMessage(input));
  return cleanDigits
    ? `https://wa.me/${cleanDigits}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}

export function buildMailtoUrl(input?: Partial<InquiryFormInput>): string {
  const subject = input?.service?.trim()
    ? `Project Inquiry: ${input.service.trim()} — ${input.name?.trim() || 'New Client'}`
    : `Project Inquiry — ${STUDIO_INFO.name}`;

  const body = buildWhatsAppMessage(input);
  return `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function loadSavedInquiries(): SavedInquiry[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(input: InquiryFormInput): SavedInquiry {
  const record: SavedInquiry = {
    ...input,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    service: input.service.trim(),
    budget: input.budget.trim(),
    message: input.message.trim(),
    id: `inq_${Date.now()}`,
    submittedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existing = loadSavedInquiries();
      const updated = [record, ...existing].slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  return record;
}
