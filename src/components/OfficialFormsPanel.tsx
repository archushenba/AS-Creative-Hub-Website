import { ArrowRight, CreditCard, FileText, Send } from 'lucide-react';
import { OFFICIAL_FORMS } from '../utils/studioData';

interface PanelProps {
  compact?: boolean;
  courseTitle?: string;
  serviceTitle?: string;
}

/**
 * Courses-only enrollment panel keeping Student Detail Form (Step 1) and
 * Payment Form (Step 2) strictly separate with their exact official URLs.
 */
export function CourseEnrollmentSteps({ compact = false, courseTitle }: PanelProps) {
  return (
    <div className="aurora-glass rounded-3xl p-6 md:p-8">
      <div className={compact ? 'flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between' : ''}>
        <div className={compact ? 'max-w-xl' : 'max-w-2xl'}>
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
            Course Enrollment Process · 2 Separate Steps
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-pearl md:text-[1.75rem]">
            {courseTitle ? `Enroll in ${courseTitle}` : 'Simple Two-Step Course Registration'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            First complete <span className="font-medium text-pearl">Step 1: Student Detail Form</span>,
            then continue to the separate <span className="font-medium text-pearl">Step 2: Payment Form</span>.
            Both forms open safely in a new tab.
          </p>
        </div>

        <div
          className={
            compact
              ? 'flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0'
              : 'mt-7 grid grid-cols-1 gap-5 md:grid-cols-2'
          }
        >
          {compact ? (
            <>
              <a
                href={OFFICIAL_FORMS.studentDetailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-cyan px-5 text-sm font-semibold text-[#030d0c] transition-all hover:bg-cyan-soft hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                {OFFICIAL_FORMS.studentDetailLabel}
              </a>

              <a
                href={OFFICIAL_FORMS.coursePaymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-violet-soft/65 bg-violet/15 px-5 text-sm font-semibold text-pearl transition-all hover:bg-violet hover:shadow-[0_0_24px_rgba(139,92,246,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                {OFFICIAL_FORMS.coursePaymentLabel}
              </a>
            </>
          ) : (
            <>
              <div className="flex flex-col rounded-2xl border border-cyan/35 bg-emerald-deep/85 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan">
                  <span className="font-mono tabular-nums">STEP 01</span>
                  <span aria-hidden="true">·</span>
                  <span>Complete First</span>
                </div>
                <h3 className="font-display mt-2 text-lg font-bold text-pearl">
                  Student Detail Form
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-mist">
                  Submit your personal details and selected course information before making payment.
                </p>
                <a
                  href={OFFICIAL_FORMS.studentDetailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-cyan px-5 text-sm font-semibold text-[#030d0c] transition-all hover:bg-cyan-soft hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {OFFICIAL_FORMS.studentDetailLabel}
                </a>
              </div>

              <div className="flex flex-col rounded-2xl border border-violet-soft/40 bg-emerald-deep/85 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-violet-soft">
                  <span className="font-mono tabular-nums">STEP 02</span>
                  <span aria-hidden="true">·</span>
                  <span>After Step 1</span>
                </div>
                <h3 className="font-display mt-2 text-lg font-bold text-pearl">
                  Course Payment Form
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-mist">
                  After submitting the Student Detail Form, proceed here separately for course payment.
                </p>
                <a
                  href={OFFICIAL_FORMS.coursePaymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-violet-soft/65 bg-violet/20 px-5 text-sm font-semibold text-pearl transition-all hover:bg-violet hover:shadow-[0_0_24px_rgba(139,92,246,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {OFFICIAL_FORMS.coursePaymentLabel}
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Services-only client project requirements panel using strictly the separate
 * Client Form URL. Never used for course enrollment or payment.
 */
export function ServiceClientFormCta({ compact = false, serviceTitle }: PanelProps) {
  return (
    <div className="aurora-glass rounded-3xl p-6 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
            Client Service Inquiry · Dedicated Form
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-pearl md:text-[1.75rem]">
            {serviceTitle
              ? `Ready to start ${serviceTitle}?`
              : 'Have a Creative Project in Mind?'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            Use our dedicated Client Requirements Form exclusively for studio service inquiries and
            project briefs. Opens safely in a new tab.
          </p>
        </div>

        <a
          href={OFFICIAL_FORMS.clientRequirementsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-violet px-6 text-sm font-semibold text-pearl transition-all hover:bg-cyan hover:text-[#030d0c] hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${
            compact ? 'whitespace-nowrap' : 'w-full sm:w-auto'
          }`}
        >
          <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
          {OFFICIAL_FORMS.clientRequirementsLabel}
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
