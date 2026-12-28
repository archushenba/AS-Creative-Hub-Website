import { AlertTriangle, ArrowLeft, ArrowRight, Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { MouseEvent } from 'react';
import {
  LEGAL_BUSINESS_INFO,
  LEGAL_POLICY_LINKS,
  type LegalPolicyData,
  type LegalPolicySection,
} from '../utils/legalPoliciesData';
import { Breadcrumbs } from './Breadcrumbs';

interface LegalPolicyLayoutProps {
  policy: LegalPolicyData;
  onNavigate: (href: string) => void;
}

function SectionBlock({ section }: { section: LegalPolicySection }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 border-b border-[#cbd5e1]/12 py-6 last:border-b-0 md:py-7"
    >
      <h3 className="font-display flex items-baseline gap-3 text-lg font-semibold leading-snug text-white md:text-xl">
        <span className="font-mono text-sm font-semibold tabular-nums text-[#38bdf8]">
          {section.number}.
        </span>
        <span>{section.title}</span>
      </h3>

      <div className="mt-3 space-y-3 text-sm leading-7 text-[#cbd5e1] md:text-[15px]">
        {section.paragraphs.map((paragraph, idx) => (
          <p key={`${section.id}-p-${idx}`}>{paragraph}</p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="mt-3 space-y-2 pl-1">
            {section.bullets.map((bullet, idx) => (
              <li key={`${section.id}-b-${idx}`} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {section.note && (
          <p className="mt-4 rounded-xl border border-[#38bdf8]/25 bg-[#040c1a]/80 px-4 py-3 text-xs leading-relaxed text-[#e2e8f0] md:text-[13px]">
            {section.note}
          </p>
        )}
      </div>
    </section>
  );
}

export function LegalPolicyLayout({ policy, onNavigate }: LegalPolicyLayoutProps) {
  const navClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(href);
  };

  const tocGroups: Array<{
    heading?: string;
    items: Array<{ id: string; label: string }>;
  }> = policy.parts
    ? policy.parts.map((part) => ({
        heading: part.title,
        items: part.sections.map((s) => ({ id: s.id, label: `${s.number}. ${s.title}` })),
      }))
    : [
        {
          items: (policy.sections ?? []).map((s) => ({
            id: s.id,
            label: `${s.number}. ${s.title}`,
          })),
        },
      ];

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pb-24 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Legal & Policies' },
          { label: policy.navLabel },
        ]}
        onNavigate={onNavigate}
      />

      {/* Policy Header */}
      <article className="min-w-0">
        <header className="rounded-3xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#040c1a] via-[#061224] to-[#02050c] p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
              {policy.eyebrow}
            </p>
            <a
              href="/"
              onClick={navClick('/')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#cbd5e1]/20 bg-white/[0.03] px-3 text-xs font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/50 hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Home
            </a>
          </div>

          <h1 className="font-display mt-4 text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-tight text-white">
            {policy.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
            {policy.summary}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#cbd5e1]/15 pt-5 text-xs sm:grid-cols-3 md:text-sm">
            <div>
              <dt className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#94a3b8] uppercase">
                Last Updated
              </dt>
              <dd className="mt-1 font-medium text-white">{policy.lastUpdated}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#94a3b8] uppercase">
                Effective Date
              </dt>
              <dd className="mt-1 font-medium text-white">{policy.effectiveDate}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#94a3b8] uppercase">
                Official Business
              </dt>
              <dd className="mt-1 font-medium text-white">{LEGAL_BUSINESS_INFO.name}</dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-[#94a3b8]">{policy.updateNotice}</p>
        </header>

        {/* Quick Policy Switcher */}
        <nav
          aria-label="Legal & Policies navigation"
          className="mt-6 flex flex-wrap gap-2"
        >
          {LEGAL_POLICY_LINKS.map((item) => {
            const isCurrent = item.slug === policy.slug;
            return (
              <a
                key={item.slug}
                href={item.href}
                onClick={navClick(item.href)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-xl border px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8] md:text-[13px] ${
                  isCurrent
                    ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-white'
                    : 'border-[#cbd5e1]/20 bg-[#040c1a]/70 text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Body Grid: Sticky Table of Contents + Readable Content */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Desktop TOC */}
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <nav
              aria-label="Policy sections"
              className="sticky top-24 rounded-2xl border border-[#cbd5e1]/15 bg-[#040c1a]/80 p-5"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
                On This Page
              </p>
              <div className="mt-4 space-y-4">
                {tocGroups.map((group, gIdx) => (
                  <div key={group.heading ?? `group-${gIdx}`}>
                    {group.heading && (
                      <p className="mb-2 text-xs font-semibold text-white">{group.heading}</p>
                    )}
                    <ul className="space-y-1.5 text-xs leading-snug text-[#94a3b8]">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="block rounded-md px-2 py-1 transition-colors hover:bg-[#38bdf8]/10 hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>
          </aside>

          {/* Mobile/Tablet Collapsible TOC */}
          <details className="rounded-2xl border border-[#cbd5e1]/15 bg-[#040c1a]/80 p-4 lg:hidden">
            <summary className="cursor-pointer font-mono text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase focus-visible:outline-2 focus-visible:outline-[#38bdf8]">
              Jump to a Section
            </summary>
            <nav aria-label="Policy sections mobile" className="mt-3 space-y-4">
              {tocGroups.map((group, gIdx) => (
                <div key={group.heading ?? `mgroup-${gIdx}`}>
                  {group.heading && (
                    <p className="mb-1.5 text-xs font-semibold text-white">{group.heading}</p>
                  )}
                  <ul className="grid grid-cols-1 gap-1 text-xs text-[#cbd5e1] sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-md px-2 py-1.5 transition-colors hover:bg-[#38bdf8]/10 hover:text-[#38bdf8]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </details>

          {/* Policy Content */}
          <div className="min-w-0 space-y-8 lg:col-span-8 xl:col-span-9">
            {policy.parts ? (
              policy.parts.map((part) => (
                <section
                  key={part.id}
                  id={part.id}
                  aria-labelledby={`${part.id}-heading`}
                  className="scroll-mt-24 rounded-3xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#040c1a] to-[#02050c] p-6 md:p-8"
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                    {part.label}
                  </p>
                  <h2
                    id={`${part.id}-heading`}
                    className="font-display mt-2 text-2xl font-bold text-white md:text-[1.75rem]"
                  >
                    {part.title}
                  </h2>
                  {part.intro && (
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#cbd5e1] md:text-[15px]">
                      {part.intro}
                    </p>
                  )}
                  <div className="mt-4">
                    {part.sections.map((section) => (
                      <SectionBlock key={section.id} section={section} />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <div className="rounded-3xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#040c1a] to-[#02050c] p-6 md:p-8">
                <h2 className="sr-only">{policy.title} Sections</h2>
                {(policy.sections ?? []).map((section) => (
                  <SectionBlock key={section.id} section={section} />
                ))}
              </div>
            )}

            {/* Official Contact Details Card */}
            <section
              aria-labelledby="policy-official-contact"
              className="rounded-2xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#040c1a] to-[#02050c] p-6 md:p-7"
            >
              <div className="flex items-center gap-2.5 text-[#38bdf8]">
                <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2
                  id="policy-official-contact"
                  className="font-display text-lg font-bold text-white md:text-xl"
                >
                  Official Business Contact Information
                </h2>
              </div>
              <p className="mt-2 text-sm text-[#cbd5e1]">
                {LEGAL_BUSINESS_INFO.positioning}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 text-sm text-[#e2e8f0] sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span>{LEGAL_BUSINESS_INFO.location}</span>
                </div>
                <a
                  href={LEGAL_BUSINESS_INFO.emailHref}
                  className="inline-flex min-w-0 items-start gap-2.5 transition-colors hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="break-all">{LEGAL_BUSINESS_INFO.email}</span>
                </a>
                <a
                  href={LEGAL_BUSINESS_INFO.phoneHref}
                  className="inline-flex items-start gap-2.5 tabular-nums transition-colors hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span>{LEGAL_BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={LEGAL_BUSINESS_INFO.website}
                  className="inline-flex min-w-0 items-start gap-2.5 transition-colors hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
                >
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="break-all">{LEGAL_BUSINESS_INFO.website}</span>
                </a>
              </div>
              <p className="mt-4 text-xs text-[#94a3b8]">
                Divisions: Digital Services · Professional Courses &amp; Skill Development (Training
                Mode: {LEGAL_BUSINESS_INFO.trainingMode} · Class Type:{' '}
                {LEGAL_BUSINESS_INFO.classType})
              </p>
            </section>

            {/* Related Policies Cross-Links */}
            <section aria-labelledby="related-policies-heading">
              <h2
                id="related-policies-heading"
                className="font-display text-lg font-bold text-white md:text-xl"
              >
                Related Policies
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {policy.crossLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={navClick(link.href)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#cbd5e1]/15 bg-[#040c1a]/80 p-5 transition-colors hover:border-[#38bdf8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-white transition-colors group-hover:text-[#38bdf8]">
                        {link.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94a3b8] md:text-[13px]">
                        {link.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8]">
                      Read policy
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {/* Transparency & Legal Review Notice */}
            <aside
              aria-labelledby="legal-review-notice-heading"
              className="rounded-2xl border border-[#cbd5e1]/20 bg-[#020712] p-5 md:p-6"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#cbd5e1]"
                  aria-hidden="true"
                />
                <div className="min-w-0 text-xs leading-relaxed text-[#94a3b8] md:text-[13px]">
                  <h2
                    id="legal-review-notice-heading"
                    className="text-sm font-semibold text-[#e2e8f0]"
                  >
                    Transparency &amp; Review Notice
                  </h2>
                  <p className="mt-1.5">
                    This policy uses only verified business details provided by AS Creative Hub and
                    is not presented as government-approved, certified, or legally reviewed by an
                    advocate. Qualified Indian legal review is recommended before relying on this
                    page as a finalized commercial legal agreement.
                  </p>
                  {policy.confirmationItems.length > 0 && (
                    <div className="mt-3">
                      <p className="font-medium text-[#cbd5e1]">
                        Operational details to confirm internally:
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {policy.confirmationItems.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#94a3b8]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
