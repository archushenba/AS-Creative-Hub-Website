import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Instagram,
  Mail,
  MessageCircle,
  Paperclip,
  Send,
  X,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getReadableFirebaseError,
  SiteSettingsDoc,
  submitInquiryToDb,
} from '../lib/firestoreApi';
import { ACADEMY_COURSES } from '../utils/academyData';
import { formatCourseInquiryLabel } from '../utils/academyLogic';
import { BUDGET_OPTIONS, SERVICES, STUDIO_INFO } from '../utils/studioData';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/studioLogic';
import {
  ExtendedInquiryErrors,
  ExtendedInquiryInput,
  formatFileSize,
  validateExtendedInquiry,
  validateReferenceFile,
} from '../utils/validation';

interface ContactSectionProps {
  selectedService: string;
  settings?: SiteSettingsDoc | null;
  onOpenPortal: () => void;
}

const INITIAL_FORM: ExtendedInquiryInput = {
  name: '',
  email: '',
  phone: '',
  businessName: '',
  service: '',
  budget: BUDGET_OPTIONS[1],
  deadline: '',
  message: '',
  additionalNotes: '',
};

export function ContactSection({
  selectedService,
  settings,
  onOpenPortal,
}: ContactSectionProps) {
  const { user, profile } = useAuth();
  const [form, setForm] = useState<ExtendedInquiryInput>(INITIAL_FORM);
  const [referenceFile, setReferenceFile] = useState<{ name: string; size: number } | null>(null);
  const [errors, setErrors] = useState<ExtendedInquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    inquiryId: string;
    snapshot: ExtendedInquiryInput;
    fileName?: string;
  } | null>(null);

  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const instagramHandle = settings?.instagramHandle?.trim() || STUDIO_INFO.instagramHandle;
  const cleanInstagramSlug = instagramHandle.replace(/^@/, '');
  const facebookLabel = settings?.facebookLabel?.trim() || STUDIO_INFO.facebookLabel;
  const whatsappNumber = (settings?.whatsappNumber ?? '').replace(/\D/g, '');

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setConfirmed(null);
      setServerError(null);
    }
  }, [selectedService]);

  useEffect(() => {
    if (user && profile) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || profile.displayName || '',
        email: prev.email || profile.email || '',
        phone: prev.phone || profile.phone || '',
        businessName: prev.businessName || profile.businessName || '',
      }));
    }
  }, [user, profile]);

  const handleChange = (field: keyof ExtendedInquiryInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ExtendedInquiryErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setServerError(null);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setReferenceFile(null);
      setErrors((prev) => ({ ...prev, referenceFile: undefined }));
      return;
    }
    const validationError = validateReferenceFile({ name: file.name, size: file.size });
    if (validationError) {
      setReferenceFile(null);
      setErrors((prev) => ({ ...prev, referenceFile: validationError }));
      event.target.value = '';
      return;
    }
    setReferenceFile({ name: file.name, size: file.size });
    setErrors((prev) => ({ ...prev, referenceFile: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validation = validateExtendedInquiry(form, referenceFile);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const inquiryId = await submitInquiryToDb({
        ownerId: user?.uid || 'guest',
        fullName: form.name,
        email: form.email,
        phone: form.phone,
        businessName: form.businessName,
        service: form.service,
        description: form.message,
        budgetRange: form.budget,
        deadline: form.deadline,
        referenceFileName: referenceFile?.name,
        referenceFileSize: referenceFile?.size,
        additionalNotes: form.additionalNotes,
      });

      setConfirmed({
        inquiryId,
        snapshot: { ...form },
        fileName: referenceFile?.name,
      });
      setErrors({});
    } catch (err) {
      setServerError(getReadableFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewInquiry = () => {
    setConfirmed(null);
    setReferenceFile(null);
    setServerError(null);
    setForm({
      ...INITIAL_FORM,
      name: profile?.displayName || '',
      email: profile?.email || '',
      phone: profile?.phone || '',
      businessName: profile?.businessName || '',
    });
  };

  const handoffData = confirmed?.snapshot ?? form;
  const quickWhatsAppUrl = buildWhatsAppUrl(
    {
      name: handoffData.name,
      email: handoffData.email,
      phone: handoffData.phone,
      service: handoffData.service,
      budget: handoffData.budget,
      message: handoffData.message,
    },
    whatsappNumber,
  );
  const directMailUrl = buildMailtoUrl({
    name: handoffData.name,
    email: handoffData.email,
    phone: handoffData.phone,
    service: handoffData.service,
    budget: handoffData.budget,
    message: handoffData.message,
  });

  return (
    <section id="contact" className="bg-obsidian py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-coral">Start a Conversation</p>
              <h2
                className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Book a project or inquire about a course
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-muted">
                Every submission is stored directly in our database and assigned a confirmation
                ID. Sign in via the Portal to track quotations, invoices, and project progress.
              </p>

              <div className="mt-8 space-y-4 border-t border-hairline pt-8">
                <a
                  href={`mailto:${email}`}
                  className="group flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-4 transition-colors hover:border-gold/50"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Email Studio</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-ivory transition-colors group-hover:text-gold">
                      {email}
                    </p>
                  </div>
                </a>

                <a
                  href={`https://www.instagram.com/${cleanInstagramSlug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-4 transition-colors hover:border-coral/50"
                >
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Instagram</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-ivory transition-colors group-hover:text-coral">
                      {instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={STUDIO_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-4 transition-colors hover:border-coral/50"
                >
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted">Facebook</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-ivory transition-colors group-hover:text-coral">
                      {facebookLabel}
                    </p>
                  </div>
                </a>

                {whatsappNumber ? (
                  <a
                    href={buildWhatsAppUrl(undefined, whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-4 transition-colors hover:border-gold/50"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">WhatsApp Contact</p>
                      <p className="mt-0.5 text-sm font-semibold text-ivory transition-colors group-hover:text-gold">
                        Chat with {STUDIO_INFO.name}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-4">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">WhatsApp Contact</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ivory/80">
                        Reach us by email or Instagram while our direct WhatsApp number is being
                        configured in Settings.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-charcoal p-6 md:p-8">
              {confirmed ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="inquiry-confirmed-card"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-ivory">
                        Inquiry submitted &amp; confirmed
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        Thanks, {confirmed.snapshot.name}. Your request has been saved to our
                        database with reference ID{' '}
                        <span className="font-mono font-semibold text-gold">
                          {confirmed.inquiryId}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-hairline bg-obsidian p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-muted">Reference ID</dt>
                      <dd className="mt-1 font-mono font-medium text-gold">
                        {confirmed.inquiryId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Service / Course</dt>
                      <dd className="mt-1 font-medium text-ivory">{confirmed.snapshot.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Budget Range</dt>
                      <dd className="mt-1 font-medium text-ivory">
                        {confirmed.snapshot.budget || 'Not specified'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Deadline</dt>
                      <dd className="mt-1 font-medium text-ivory">
                        {confirmed.snapshot.deadline || 'Flexible'}
                      </dd>
                    </div>
                    {confirmed.fileName && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-muted">Attached Reference Metadata</dt>
                        <dd className="mt-1 text-ivory/90">
                          {confirmed.fileName} (filename recorded; share the file directly via
                          email or Drive)
                        </dd>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted">Brief</dt>
                      <dd className="mt-1 leading-relaxed text-ivory/90">
                        {confirmed.snapshot.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    {user && (
                      <button
                        type="button"
                        onClick={onOpenPortal}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-[#070709] hover:bg-gold-hover"
                      >
                        Track in Client Portal
                      </button>
                    )}

                    <a
                      href={directMailUrl}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-hairline bg-obsidian px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-coral hover:text-coral"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send Email Copy
                    </a>

                    {whatsappNumber && (
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-hairline bg-obsidian px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Share on WhatsApp
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleNewInquiry}
                      className="min-h-[46px] px-3 text-sm font-medium text-muted underline-offset-4 hover:text-ivory hover:underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-name" className="block text-sm font-medium text-ivory">
                        Full Name <span className="text-coral">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your full name"
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-coral-soft">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-email" className="block text-sm font-medium text-ivory">
                        Email Address <span className="text-coral">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-coral-soft">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-phone" className="block text-sm font-medium text-ivory">
                        Phone / WhatsApp <span className="text-xs text-muted">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+91 ..."
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-coral-soft">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-business" className="block text-sm font-medium text-ivory">
                        Business / Brand Name <span className="text-xs text-muted">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-business"
                        name="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => handleChange('businessName', e.target.value)}
                        placeholder="Your brand or company"
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-service" className="block text-sm font-medium text-ivory">
                      Service or Course Required <span className="text-coral">*</span>
                    </label>
                    <select
                      id="inquiry-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                    >
                      <option value="" className="bg-obsidian text-muted">
                        Select a creative service or academy course...
                      </option>
                      <optgroup label="AS Creative Hub Services (16+)" className="bg-obsidian text-gold">
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title} className="bg-obsidian text-ivory">
                            {service.number}. {service.title}
                          </option>
                        ))}
                        <option value="Multiple Services / Custom Package" className="bg-obsidian text-ivory">
                          Multiple Services / Custom Package
                        </option>
                      </optgroup>
                      <optgroup label="AS Creative Hub Academy Courses (15)" className="bg-obsidian text-cyan">
                        {ACADEMY_COURSES.map((course) => {
                          const label = formatCourseInquiryLabel(course);
                          return (
                            <option key={course.id} value={label} className="bg-obsidian text-ivory">
                              {label}
                            </option>
                          );
                        })}
                      </optgroup>
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-coral-soft">{errors.service}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-budget" className="block text-sm font-medium text-ivory">
                        Budget Range
                      </label>
                      <select
                        id="inquiry-budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-obsidian text-ivory">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="inquiry-deadline" className="block text-sm font-medium text-ivory">
                        Target Deadline <span className="text-xs text-muted">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-deadline"
                        name="deadline"
                        type="date"
                        value={form.deadline}
                        onChange={(e) => handleChange('deadline', e.target.value)}
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className="block text-sm font-medium text-ivory">
                      Project Description <span className="text-coral">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Describe your brand, idea, deliverables, or learning goal..."
                      className="mt-2 w-full rounded-md border border-hairline bg-obsidian px-3.5 py-3 text-sm leading-relaxed text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-coral-soft">{errors.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-file" className="block text-sm font-medium text-ivory">
                        Reference File Metadata <span className="text-xs text-muted">(Max 10 MB)</span>
                      </label>
                      <label
                        htmlFor="inquiry-file"
                        className="mt-2 flex min-h-[46px] cursor-pointer items-center justify-between gap-2 rounded-md border border-dashed border-hairline bg-obsidian px-3.5 py-2 text-xs text-muted transition-colors hover:border-gold/60 hover:text-ivory"
                      >
                        <span className="inline-flex items-center gap-2 truncate">
                          <Paperclip className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                          {referenceFile
                            ? `${referenceFile.name} (${formatFileSize(referenceFile.size)})`
                            : 'Select PDF, image, doc, or ZIP...'}
                        </span>
                        {referenceFile && (
                          <button
                            type="button"
                            aria-label="Remove reference file"
                            onClick={(e) => {
                              e.preventDefault();
                              setReferenceFile(null);
                            }}
                            className="shrink-0 rounded p-0.5 text-muted hover:text-coral"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </label>
                      <input
                        id="inquiry-file"
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.doc,.docx,.ppt,.pptx,.zip,.txt"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      <p className="mt-1 text-[11px] text-muted/80">
                        Stores filename &amp; size securely; binary uploads require Cloud Storage.
                      </p>
                      {errors.referenceFile && (
                        <p className="mt-1 text-xs text-coral-soft">{errors.referenceFile}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-notes" className="block text-sm font-medium text-ivory">
                        Additional Requirements <span className="text-xs text-muted">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-notes"
                        type="text"
                        value={form.additionalNotes}
                        onChange={(e) => handleChange('additionalNotes', e.target.value)}
                        placeholder="Format preferences, languages, links..."
                        className="mt-2 min-h-[46px] w-full rounded-md border border-hairline bg-obsidian px-3.5 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      />
                    </div>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-coral/40 bg-[#1a0f12] p-3.5 text-sm text-coral-soft"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      data-testid="submit-inquiry-btn"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-[#070709] transition-colors duration-200 hover:bg-gold-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {submitting ? 'Saving Inquiry...' : 'Submit Inquiry'}
                    </button>

                    <button
                      type="button"
                      onClick={onOpenPortal}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-hairline px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-coral hover:text-coral"
                    >
                      {user ? 'Open Client Portal' : 'Sign In to Track Bookings'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
