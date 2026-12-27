import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SocialGlyph } from '../components/SocialLinksBar';
import {
  getReadableFirebaseError,
  SiteSettingsDoc,
  submitInquiryToDb,
} from '../lib/firestoreApi';
import { ACADEMY_COURSES } from '../utils/academyData';
import { resolveSocialLinks } from '../utils/socialLinks';
import { BUDGET_OPTIONS, SERVICES, STUDIO_INFO } from '../utils/studioData';
import { buildWhatsAppUrl } from '../utils/studioLogic';

interface ContactPageProps {
  subject?: string;
  settings: SiteSettingsDoc | null;
  onNavigate: (href: string) => void;
}

export function ContactPage({ subject, settings, onNavigate }: ContactPageProps) {
  const emailAddress = settings?.email?.trim() || STUDIO_INFO.email;
  const whatsappNumber =
    (settings?.whatsappNumber ?? '').replace(/\D/g, '') || STUDIO_INFO.whatsappNumber;

  const inquiryOptions = useMemo(() => {
    const svc = SERVICES.map((s) => s.title);
    const courses = ACADEMY_COURSES.map((c) => `Academy: ${c.number}. ${c.title}`);
    return { svc, courses };
  }, []);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [service, setService] = useState(subject || '');
  const [budgetRange, setBudgetRange] = useState('');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (subject) {
      setService(subject);
    }
  }, [subject]);

  const knownOptions = useMemo(
    () => new Set([...inquiryOptions.svc, ...inquiryOptions.courses]),
    [inquiryOptions],
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!service.trim()) {
      setError('Please select a service or course.');
      return;
    }
    if (description.trim().length < 15) {
      setError('Please describe your project or learning goal (at least 15 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitInquiryToDb({
        ownerId: 'guest',
        fullName,
        email,
        phone,
        businessName,
        service,
        description,
        budgetRange,
        deadline,
        additionalNotes,
      });
      setSubmittedRef(refId);
    } catch (err) {
      setError(getReadableFirebaseError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setBusinessName('');
    setService('');
    setBudgetRange('');
    setDeadline('');
    setDescription('');
    setAdditionalNotes('');
    setError(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        onNavigate={onNavigate}
      />

      <header className="border-b border-emerald-line pb-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
          Direct Inquiry · No Account Required
        </p>
        <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,5vw,4.1rem)] font-bold leading-[1.04] tracking-tight text-pearl">
          Start a Project or Enroll in a Course
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
          Share your idea, project scope, or preferred Academy course below. Inquiries save directly
          to our studio database with an instant confirmation reference ID.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form Column */}
        <div className="lg:col-span-8">
          {submittedRef ? (
            <div className="aurora-glass rounded-3xl p-8 text-center md:p-12">
              <img
                src={STUDIO_INFO.logoTransparent}
                alt="AS Creative Hub logo"
                className="mx-auto mb-4 h-20 w-auto object-contain"
              />
              <CheckCircle2 className="mx-auto h-10 w-10 text-cyan" aria-hidden="true" />
              <h2 className="font-display mt-3 text-3xl font-bold text-pearl">
                Inquiry Received
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-mist">
                Thank you for contacting AS Creative Hub. Save your reference ID below for future
                follow-up via email or Instagram.
              </p>
              <p className="mx-auto mt-5 inline-block rounded-xl border border-cyan/40 bg-emerald-void px-5 py-2.5 font-mono text-sm font-semibold text-cyan">
                {submittedRef}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-cyan px-6 text-sm font-semibold text-[#030d0c] hover:bg-cyan-soft"
                >
                  Send another inquiry
                </button>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-emerald-line px-6 text-sm font-medium text-pearl hover:border-violet-soft hover:text-violet-soft"
                >
                  Return home
                </a>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="aurora-glass space-y-6 rounded-3xl p-6 md:p-8"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-pearl">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-pearl">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-medium text-pearl">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="inq-business" className="block text-xs font-medium text-pearl">
                    Business / Organization (Optional)
                  </label>
                  <input
                    id="inq-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Brand, college, or studio"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-service" className="block text-xs font-medium text-pearl">
                  Service or Academy Course *
                </label>
                <select
                  id="inq-service"
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl focus:border-cyan focus:outline-none"
                >
                  <option value="">Select a service or course...</option>
                  {service && !knownOptions.has(service) && (
                    <option value={service}>{service}</option>
                  )}
                  <optgroup label="Creative Digital Services (16)">
                    {inquiryOptions.svc.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="AS Creative Hub Academy Courses (15)">
                    {inquiryOptions.courses.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-budget" className="block text-xs font-medium text-pearl">
                    Estimated Budget (Optional)
                  </label>
                  <select
                    id="inq-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl focus:border-cyan focus:outline-none"
                  >
                    <option value="">Prefer to discuss</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-deadline" className="block text-xs font-medium text-pearl">
                    Target Timeline (Optional)
                  </label>
                  <input
                    id="inq-deadline"
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder="e.g. 2 weeks / Next batch"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-desc" className="block text-xs font-medium text-pearl">
                  Project Brief or Learning Goal *
                </label>
                <textarea
                  id="inq-desc"
                  required
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your idea, deliverables needed, or the Academy course you want to join..."
                  className="mt-1.5 w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 py-3 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-xs font-medium text-pearl">
                  Additional Notes or Reference Links (Optional)
                </label>
                <input
                  id="inq-notes"
                  type="text"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Paste Google Drive, Instagram, or portfolio links..."
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-line bg-emerald-void px-3.5 text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
                />
              </div>

              {error && (
                <p className="flex items-center gap-2 text-sm text-rose-alert">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cyan px-6 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Sending inquiry...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>

        {/* Direct Channels Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="aurora-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-pearl">Direct Contact</h2>
            <p className="mt-1.5 text-sm text-mist">
              Reach AS Creative Hub directly via call, WhatsApp, or email.
            </p>

            <div className="mt-5 space-y-3">
              <a
                href={STUDIO_INFO.phoneHref}
                className="flex items-start gap-3 rounded-xl border border-emerald-line bg-emerald-surface/45 p-3.5 transition-colors hover:border-cyan/70"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                <div>
                  <p className="text-xs text-mist">Phone / Call</p>
                  <p className="text-sm font-semibold tabular-nums text-pearl">
                    {STUDIO_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={
                  service || fullName
                    ? buildWhatsAppUrl(
                        { service: service || undefined, name: fullName || undefined },
                        whatsappNumber,
                      )
                    : STUDIO_INFO.whatsappUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-glow/45 bg-emerald-glow/15 px-4 py-3 text-sm font-semibold text-cyan transition-all hover:bg-emerald-glow hover:text-[#030d0c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp Direct Chat
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="flex items-start gap-3 rounded-xl border border-emerald-line bg-emerald-surface/45 p-3.5 transition-colors hover:border-violet-soft/70"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violet-soft" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-mist">Email</p>
                  <p className="truncate text-sm font-medium text-pearl">{emailAddress}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-line bg-emerald-deep p-6">
            <h2 className="font-display text-lg font-bold text-pearl">Social &amp; Portfolio</h2>
            <p className="mt-1.5 text-sm text-mist">
              Connect across all official AS Creative Hub profiles.
            </p>

            <div className="mt-4 space-y-2.5">
              {resolveSocialLinks(settings).map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#94a3b8]/25 bg-gradient-to-r from-[#071226] to-[#030712] px-3.5 py-2.5 transition-all hover:border-[#38bdf8] hover:shadow-[0_0_20px_rgba(37,99,235,0.28)]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <SocialGlyph id={item.id} className="h-4 w-4 shrink-0 text-[#cbd5e1] transition-colors group-hover:text-[#38bdf8]" />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-white group-hover:text-[#7dd3fc]">
                        {item.name}
                      </span>
                      <span className="block truncate text-xs text-[#94a3b8]">{item.handle}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94a3b8] group-hover:text-[#38bdf8]" aria-hidden="true" />
                </a>
              ))}

              <a
                href={STUDIO_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-cyan/45 bg-cyan/10 px-3.5 py-2.5 text-cyan transition-all hover:bg-cyan hover:text-[#030d0c]"
              >
                <span className="text-sm font-semibold">AS Creative Hub Portfolio</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-line bg-emerald-deep p-6 text-sm text-mist">
            <h3 className="font-display text-base font-bold text-pearl">Academy Verification</h3>
            <p className="mt-2">Need to verify a completed course credential?</p>
            <a
              href="/verify"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/verify');
              }}
              className="mt-3 inline-block font-semibold text-cyan hover:text-cyan-soft"
            >
              Open Certificate Verification →
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
