export const MAX_REFERENCE_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_EXTENSIONS = [
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.doc',
  '.docx',
  '.ppt',
  '.pptx',
  '.zip',
  '.txt',
];

export interface ExtendedInquiryInput {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  budget: string;
  deadline: string;
  message: string;
  additionalNotes: string;
}

export interface ExtendedInquiryErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  referenceFile?: string;
}

export function validateReferenceFile(file: { name: string; size: number } | null): string | undefined {
  if (!file) return undefined;
  const lowerName = file.name.trim().toLowerCase();
  const hasAllowedExtension = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  if (!hasAllowedExtension) {
    return 'Unsupported file type. Attach PDF, image, Office doc, TXT, or ZIP.';
  }
  if (file.size <= 0) {
    return 'The selected file appears empty.';
  }
  if (file.size > MAX_REFERENCE_FILE_BYTES) {
    return 'File exceeds the 10 MB metadata limit.';
  }
  return undefined;
}

export function validateExtendedInquiry(
  input: ExtendedInquiryInput,
  referenceFile: { name: string; size: number } | null = null,
): { isValid: boolean; errors: ExtendedInquiryErrors } {
  const errors: ExtendedInquiryErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (input.phone.trim().length > 0 && input.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Enter a valid phone / WhatsApp number or leave blank.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a service or academy course.';
  }

  if (input.message.trim().length < 15) {
    errors.message = 'Please describe your project or learning goal (at least 15 characters).';
  }

  const fileError = validateReferenceFile(referenceFile);
  if (fileError) {
    errors.referenceFile = fileError;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isValidCertificateId(raw: string): boolean {
  return /^[a-zA-Z0-9_-]{3,64}$/.test(raw.trim());
}

export function generateCertificateId(year: number = new Date().getFullYear()): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `AS-${year}-${suffix}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function isSafeHttpOrRelativeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
