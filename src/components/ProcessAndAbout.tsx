import { MessageSquareQuote } from 'lucide-react';
import { SiteSettingsDoc, TestimonialDoc } from '../lib/firestoreApi';
import { PROCESS_STEPS, STUDIO_INFO } from '../utils/studioData';
import { AboutSection } from './AboutSection';

interface ProcessAndAboutProps {
  settings?: SiteSettingsDoc | null;
  testimonials: TestimonialDoc[];
  testimonialsLoading: boolean;
}

export function ProcessAndAbout({
  settings,
  testimonials,
  testimonialsLoading,
}: ProcessAndAboutProps) {
  return (
    <section id="process" className="border-b border-hairline bg-obsidian py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-gold">Our Approach</p>
            <h2
              className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.65rem)' }}
            >
              Built on three words: {settings?.tagline?.trim() || STUDIO_INFO.tagline}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              Every project is handled with direct communication, clear milestones, and
              organized source files ready for your team to grow with—whether you are booking
              a brand launch or enrolling in our Academy.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-hairline bg-charcoal p-6 transition-colors duration-200 hover:border-coral/40"
                >
                  <p className="font-display tabular-nums text-sm font-semibold text-coral">
                    {step.number}.
                  </p>
                  <h3 className="font-display mt-3 text-xl font-semibold text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AboutSection settings={settings} />

        <div className="mt-16 border-t border-hairline pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-coral">Verified Feedback</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-ivory md:text-3xl">
                Client &amp; student reviews
              </h3>
            </div>
            <p className="text-sm text-muted">Only admin-approved reviews appear publicly</p>
          </div>

          {testimonialsLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-36 animate-pulse rounded-xl border border-hairline bg-charcoal"
                />
              ))}
            </div>
          ) : testimonials.length === 0 ? (
            <div className="mt-8 flex items-start gap-4 rounded-xl border border-hairline bg-charcoal p-7">
              <MessageSquareQuote className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-semibold text-ivory">
                  Verified reviews will appear here once published
                </p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                  We do not display placeholder or fabricated testimonials. Approved client and
                  student feedback is managed directly through the admin console.
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-hairline bg-charcoal p-6"
                >
                  <blockquote className="text-sm leading-[1.7] text-ivory/90">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-hairline pt-4">
                    <p className="font-display text-base font-semibold text-ivory">{item.author}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {[item.role, item.organization].filter(Boolean).join(' · ') ||
                        (item.kind === 'student' ? 'Academy Student' : 'Studio Client')}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
