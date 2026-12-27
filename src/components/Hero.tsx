import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SiteSettingsDoc } from '../lib/firestoreApi';
import { MARQUEE_ITEMS, STUDIO_INFO } from '../utils/studioData';

const HIGHLIGHTS = [
  { value: '16+', label: 'Creative digital services' },
  { value: '15', label: 'Academy course tracks' },
  { value: '3', label: 'Portals: Student, Client & Admin' },
  { value: 'Direct', label: 'Verified email & WhatsApp ready' },
];

interface HeroProps {
  settings?: SiteSettingsDoc | null;
}

export function Hero({ settings }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const tagline = settings?.tagline?.trim() || STUDIO_INFO.tagline;
  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;
  const instagramHandle = settings?.instagramHandle?.trim() || STUDIO_INFO.instagramHandle;

  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline bg-obsidian">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="animate-rise-in mb-5 text-sm font-medium tracking-[0.14em] text-gold">
              {tagline}
            </p>

            <h1
              className="animate-rise-in font-display text-balance font-bold leading-[1.05] tracking-[-0.03em] text-ivory"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)' }}
            >
              Your Idea.{' '}
              <span className="text-coral">Our Creativity.</span>
            </h1>

            <p className="animate-rise-in mt-6 max-w-xl text-base leading-[1.7] text-muted md:text-lg">
              {brandName} unites 16+ creative digital services, a curated portfolio showcase, and
              the 15-course AS Creative Hub Academy—built for ambitious brands and future
              creators.
            </p>

            <div className="animate-rise-in mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-md bg-gold px-6 py-3 text-sm font-semibold text-[#070709] transition-colors duration-200 hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#academy"
                className="inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-md border border-electric/50 bg-academy-surface px-5 py-3 text-sm font-semibold text-cyan transition-colors duration-200 hover:border-cyan hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                Explore Academy
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="group inline-flex min-h-[46px] items-center whitespace-nowrap text-sm font-medium text-ivory transition-colors duration-200 hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="inline-flex items-center gap-1 border-b border-ivory/30 pb-0.5 transition-colors duration-200 group-hover:border-coral">
                  View Portfolio
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-hairline bg-charcoal sm:min-h-[380px] lg:min-h-[440px]">
              {!imgFailed ? (
                <img
                  src={STUDIO_INFO.heroImageUrl}
                  alt={STUDIO_INFO.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#191418] via-[#121014] to-[#0b0b0e] p-8">
                  <p className="font-display text-2xl font-semibold text-gold">{brandName}</p>
                  <p className="mt-1 text-sm text-muted">{tagline}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/15 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-xs text-ivory/90">
                <span className="font-medium tracking-wide">Creative Studio · Academy · Digital Hub</span>
                <span className="text-ivory/75">{instagramHandle}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-hairline pt-8 md:mt-16 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="font-display tabular-nums text-2xl font-bold tracking-tight text-ivory md:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-hairline bg-charcoal py-3.5"
      >
        <div className="marquee-track flex items-center gap-8 text-sm font-medium text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span
                className={
                  idx % 3 === 0 ? 'text-gold' : idx % 3 === 1 ? 'text-ivory/85' : 'text-coral/90'
                }
              >
                {item}
              </span>
              <span className="text-ivory/25">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
