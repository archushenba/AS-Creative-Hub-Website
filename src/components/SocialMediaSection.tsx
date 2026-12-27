import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { SiteSettingsDoc } from '../lib/firestoreApi';
import { resolveSocialLinks } from '../utils/socialLinks';
import { STUDIO_INFO } from '../utils/studioData';
import { buildWhatsAppUrl } from '../utils/studioLogic';
import { SocialGlyph } from './SocialLinksBar';

interface SocialMediaSectionProps {
  settings?: SiteSettingsDoc | null;
}

/**
 * Premium black, navy, silver, and electric-blue Social Media section.
 * Displays only verified HTTPS profiles (Instagram, YouTube, Facebook, LinkedIn) from CMS/defaults.
 */
export function SocialMediaSection({ settings }: SocialMediaSectionProps) {
  const socialLinks = resolveSocialLinks(settings);
  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const rawWhatsapp =
    (settings?.whatsappNumber ?? '').replace(/\D/g, '') || STUDIO_INFO.whatsappNumber;
  const whatsappHref = buildWhatsAppUrl(undefined, rawWhatsapp);

  return (
    <section
      id="social-media"
      aria-labelledby="social-media-heading"
      className="mx-auto max-w-7xl px-5 pb-6 pt-20 md:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#02040a] via-[#071329] to-[#040914] p-7 shadow-[0_24px_80px_rgba(2,6,23,0.75)] md:p-10">
        {/* Subtle electric-blue radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563eb]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#38bdf8]/10 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
                Official Social Channels
              </p>
              <h2
                id="social-media-heading"
                className="font-display mt-2 bg-gradient-to-r from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-tight text-transparent"
              >
                Follow AS Creative Hub
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
                Connect across our verified social profiles for creative showcases, tutorials,
                studio updates, and learning announcements.
              </p>
            </div>
            <a
              href={STUDIO_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/50 bg-[#0b1c3a]/80 px-5 text-sm font-semibold text-[#e2e8f0] transition-all duration-200 hover:border-[#38bdf8] hover:bg-[#2563eb] hover:text-white hover:shadow-[0_0_24px_rgba(56,189,248,0.3)]"
            >
              Visit Live Portfolio
              <ArrowUpRight className="h-4 w-4 text-[#38bdf8] transition-colors group-hover:text-white" aria-hidden="true" />
            </a>
          </div>

          {socialLinks.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow AS Creative Hub on ${item.name} (${item.handle})`}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#94a3b8]/25 bg-gradient-to-b from-[#0a1830]/90 to-[#030712]/95 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/80 hover:shadow-[0_12px_36px_rgba(37,99,235,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#94a3b8]/30 bg-[#061022] text-[#e2e8f0] transition-all duration-300 group-hover:border-[#38bdf8] group-hover:bg-[#2563eb]/20 group-hover:text-[#38bdf8] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.35)]">
                      <SocialGlyph id={item.id} className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#94a3b8] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38bdf8]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-5 min-w-0">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#7dd3fc]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 truncate text-xs font-semibold text-[#38bdf8]">
                      {item.handle}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#94a3b8]">
                      {item.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#94a3b8]/20 bg-[#040914]/80 p-6 text-center text-sm text-[#94a3b8]">
              Official social media links will appear here once published.
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#94a3b8]/20 pt-6">
            <a
              href={STUDIO_INFO.phoneHref}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#94a3b8]/25 bg-[#050d1e] px-4 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/70 hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#2563eb]/60 bg-[#2563eb]/15 px-4 text-sm font-semibold text-[#7dd3fc] transition-all hover:bg-[#2563eb] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>

            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#94a3b8]/25 bg-[#050d1e] px-4 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/70 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
