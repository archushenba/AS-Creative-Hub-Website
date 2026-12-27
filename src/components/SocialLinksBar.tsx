import { ArrowUpRight } from 'lucide-react';
import { SiteSettingsDoc } from '../lib/firestoreApi';
import { resolveSocialLinks, SocialPlatformId } from '../utils/socialLinks';
import { STUDIO_INFO } from '../utils/studioData';

export type SocialGlyphId = SocialPlatformId | 'github';

export function SocialGlyph({
  id,
  className = 'h-5 w-5',
}: {
  id: SocialGlyphId;
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.34 8.22 13.43 9.18 12.97 9.91V8.5H9.6C9.65 9.46 9.6 19.5 9.6 19.5H12.97V13.36C12.97 13.02 13 12.69 13.1 12.45C13.37 11.78 13.98 11.09 15.02 11.09C16.38 11.09 17.06 12.12 17.06 13.63V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.48 3 14.31 3C11.86 3 10.19 4.49 10.19 7.24V9.6H7.44V12.8H10.19V21H13.5Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.2" y="5" width="19.6" height="14" rx="4" />
          <polygon points="10,9 15.6,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.2C6.48 2.2 2 6.68 2 12.2C2 16.62 4.87 20.36 8.84 21.68C9.34 21.77 9.52 21.46 9.52 21.2C9.52 20.96 9.51 20.17 9.51 19.33C7 19.79 6.35 18.71 6.15 18.14C6.04 17.85 5.55 16.96 5.12 16.72C4.77 16.53 4.27 16.06 5.11 16.05C5.9 16.04 6.47 16.78 6.66 17.08C7.57 18.61 9.02 18.18 9.6 17.91C9.69 17.25 9.96 16.81 10.25 16.56C8.03 16.31 5.71 15.45 5.71 11.63C5.71 10.54 6.1 9.65 6.74 8.95C6.64 8.7 6.29 7.67 6.84 6.29C6.84 6.29 7.68 6.02 9.59 7.32C10.39 7.1 11.24 6.99 12.09 6.99C12.94 6.99 13.79 7.1 14.59 7.32C16.5 6.01 17.34 6.29 17.34 6.29C17.89 7.67 17.54 8.7 17.44 8.95C18.08 9.65 18.47 10.53 18.47 11.63C18.47 15.46 16.14 16.31 13.92 16.56C14.29 16.88 14.61 17.49 14.61 18.44C14.61 19.8 14.6 20.89 14.6 21.2C14.6 21.46 14.78 21.78 15.29 21.68C19.25 20.36 22.12 16.61 22.12 12.2C22.12 6.68 17.64 2.2 12 2.2Z" />
        </svg>
      );
  }
}

interface SocialIconRowProps {
  variant?: 'compact' | 'card';
  includePortfolio?: boolean;
  settings?: SiteSettingsDoc | null;
}

export function SocialIconRow({
  variant = 'compact',
  includePortfolio = false,
  settings,
}: SocialIconRowProps) {
  const socialLinks = resolveSocialLinks(settings);

  if (variant === 'card') {
    return (
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {socialLinks.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#94a3b8]/25 bg-gradient-to-b from-[#08152b] to-[#030712] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38bdf8]/80 hover:shadow-[0_0_24px_rgba(37,99,235,0.3)]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#94a3b8]/30 bg-[#040a18] text-[#e2e8f0] transition-colors group-hover:border-[#38bdf8] group-hover:text-[#38bdf8]">
                <SocialGlyph id={item.id} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white group-hover:text-[#7dd3fc]">
                  {item.name}
                </p>
                <p className="truncate text-xs text-[#94a3b8]">{item.handle}</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94a3b8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38bdf8]" aria-hidden="true" />
          </a>
        ))}

        {includePortfolio && (
          <a
            href={STUDIO_INFO.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#38bdf8]/40 bg-[#071630] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:shadow-[0_0_24px_rgba(56,189,248,0.28)]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/45 bg-[#2563eb]/20 text-[#38bdf8]">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white group-hover:text-[#7dd3fc]">
                  External Portfolio
                </p>
                <p className="truncate text-xs text-[#94a3b8]">AS Creative Hub Showcase</p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38bdf8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {socialLinks.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.name} — ${item.handle}`}
          title={`${item.name} (${item.handle})`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#94a3b8]/30 bg-[#071226]/90 text-[#cbd5e1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[#2563eb]/20 hover:text-[#38bdf8] hover:shadow-[0_0_18px_rgba(56,189,248,0.28)] focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
        >
          <SocialGlyph id={item.id} className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}
