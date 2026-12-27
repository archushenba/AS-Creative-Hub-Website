import { Camera, Maximize2, Quote, Sparkles, Trash2, Upload, X } from 'lucide-react';
import { ChangeEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  INSPIRATION_PROFILES,
  INSPIRATIONS_CONTENT,
  InspirationProfile,
  validatePortraitFile,
} from '../utils/inspirationsData';

const STORAGE_KEY = 'as_creative_hub_inspiration_portraits_v1';

type PortraitMap = Partial<Record<InspirationProfile['id'], string>>;

function loadSavedPortraits(): PortraitMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const safe: PortraitMap = {};
    for (const profile of INSPIRATION_PROFILES) {
      const value = (parsed as Record<string, unknown>)[profile.id];
      if (typeof value === 'string' && value.startsWith('data:image/')) {
        safe[profile.id] = value;
      }
    }
    return safe;
  } catch {
    return {};
  }
}

function savePortraits(next: PortraitMap): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'motion-safe:translate-y-5 motion-safe:opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface InspirationCardProps {
  profile: InspirationProfile;
  photoUrl?: string;
  errorMsg?: string;
  onUpload: (id: InspirationProfile['id'], file: File) => void;
  onRemove: (id: InspirationProfile['id']) => void;
  onInspect: (profile: InspirationProfile, photoUrl: string) => void;
}

function InspirationProfileCard({
  profile,
  photoUrl,
  errorMsg,
  onUpload,
  onRemove,
  onInspect,
}: InspirationCardProps) {
  const isPlatinum = profile.variant === 'platinum-blue';
  const inputId = `inspiration-photo-${profile.id}`;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    onUpload(profile.id, file);
  };

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-500 motion-safe:hover:-translate-y-1 ${
        isPlatinum
          ? 'border-[#94a3b8]/25 bg-gradient-to-b from-[#0b1220]/95 via-[#070d18]/95 to-[#04070d]/95 shadow-[0_28px_80px_rgba(0,0,0,0.65)] hover:border-[#38bdf8]/55 hover:shadow-[0_32px_90px_rgba(14,165,233,0.14)]'
          : 'border-[#cbd5e1]/25 bg-gradient-to-b from-[#0e1424]/95 via-[#090f1d]/95 to-[#04060c]/95 shadow-[0_28px_80px_rgba(0,0,0,0.65)] hover:border-[#60a5fa]/55 hover:shadow-[0_32px_90px_rgba(59,130,246,0.16)]'
      }`}
    >
      {/* Top accent line */}
      <div
        aria-hidden="true"
        className={`h-px w-full bg-gradient-to-r from-transparent ${
          isPlatinum ? 'via-[#38bdf8]/80' : 'via-[#cbd5e1]/75'
        } to-transparent`}
      />

      {/* Ambient internal corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 h-56 w-56 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          isPlatinum
            ? '-right-20 bg-[#0284c7]/18 opacity-70'
            : '-left-20 bg-[#3b82f6]/16 opacity-65'
        }`}
      />

      <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
        {/* Card header metadata */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#93c5fd] uppercase">
            <span className="font-mono text-[#38bdf8]">{profile.indexLabel}</span>
            <span aria-hidden="true" className="text-[#475569]">
              /
            </span>
            <span>{profile.eyebrow}</span>
          </span>
        </div>

        {/* Dedicated Portrait Frame */}
        <div className="mt-7 flex flex-col items-center">
          <div
            className={`relative w-full max-w-[260px] overflow-hidden rounded-2xl border p-1.5 transition-all duration-500 ${
              isPlatinum
                ? 'border-[#38bdf8]/30 bg-gradient-to-br from-[#cbd5e1]/20 via-[#0b1323] to-[#0284c7]/25 group-hover:border-[#38bdf8]/60'
                : 'border-[#cbd5e1]/35 bg-gradient-to-bl from-[#e2e8f0]/20 via-[#0c1426] to-[#3b82f6]/25 group-hover:border-[#93c5fd]/65'
            }`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#050912]">
              {photoUrl ? (
                <button
                  type="button"
                  onClick={() => onInspect(profile, photoUrl)}
                  aria-label={`View full portrait of ${profile.name}`}
                  className="group/img relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
                >
                  <img
                    src={photoUrl}
                    alt={`Portrait of ${profile.name}`}
                    className="block h-full w-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover/img:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#030712]/80 text-[#e2e8f0] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,rgba(56,189,248,0.12),transparent_60%),linear-gradient(180deg,#0b1324_0%,#050912_100%)] p-6 text-center">
                  {/* Subtle concentric metallic ring */}
                  <div
                    className={`flex h-28 w-28 items-center justify-center rounded-full border shadow-[inset_0_0_32px_rgba(226,232,240,0.08)] ${
                      isPlatinum
                        ? 'border-[#38bdf8]/40 bg-gradient-to-br from-[#162238] to-[#070d19]'
                        : 'border-[#cbd5e1]/45 bg-gradient-to-br from-[#1b2740] to-[#080e1c]'
                    }`}
                  >
                    <span className="font-display bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-3xl font-bold tracking-[0.14em] text-transparent">
                      {profile.initials}
                    </span>
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#94a3b8] uppercase">
                    <Camera className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                    Portrait Slot
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748b]">JPG, PNG, or WEBP (max 2 MB)</p>
                </div>
              )}
            </div>
          </div>

          {/* Upload / Replace / Remove controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <label
              htmlFor={inputId}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#0c1a30]/90 px-3.5 text-xs font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white focus-within:outline-2 focus-within:outline-[#38bdf8]"
            >
              <Upload className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
              {photoUrl ? 'Replace Photo' : 'Upload Portrait'}
              <input
                id={inputId}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {photoUrl && (
              <button
                type="button"
                onClick={() => onRemove(profile.id)}
                aria-label={`Remove portrait of ${profile.name}`}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-white/15 bg-[#060c18] px-3 text-xs font-medium text-[#94a3b8] transition-colors hover:border-rose-400/50 hover:text-rose-200"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
            )}
          </div>
          {errorMsg && <p className="mt-2 text-center text-xs text-rose-300">{errorMsg}</p>}
        </div>

        {/* Name & Designation */}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <h3 className="font-display bg-gradient-to-b from-white via-[#f1f5f9] to-[#94a3b8] bg-clip-text text-2xl font-bold leading-tight tracking-tight text-transparent sm:text-[1.7rem]">
            {profile.name}
          </h3>
          <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-[#7dd3fc] sm:text-sm">
            {profile.designation}
          </p>
        </div>

        {/* Description paragraphs (exact verbatim copy) */}
        <div className="mt-6 space-y-4 text-sm leading-[1.8] text-[#cbd5e1]/92 sm:text-[15px]">
          {profile.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Featured Quote */}
        <figure
          className={`mt-8 rounded-2xl border p-5 sm:p-6 ${
            isPlatinum
              ? 'border-[#38bdf8]/25 bg-gradient-to-br from-[#0e2038]/80 to-[#060d19]/90'
              : 'border-[#cbd5e1]/20 bg-gradient-to-br from-[#121f36]/80 to-[#070d1b]/90'
          }`}
        >
          <Quote className="h-5 w-5 text-[#38bdf8]/80" aria-hidden="true" />
          <blockquote className="mt-2.5 text-sm font-medium italic leading-relaxed text-[#f1f5f9] sm:text-[15px]">
            &ldquo;{profile.quote}&rdquo;
          </blockquote>
        </figure>

        {/* Closing Line */}
        <p className="mt-auto pt-6 text-center text-xs font-semibold tracking-[0.06em] text-[#94a3b8] sm:text-[13px]">
          {profile.closingLine}
        </p>
      </div>
    </article>
  );
}

export function InspirationsSection() {
  const [portraits, setPortraits] = useState<PortraitMap>(() => loadSavedPortraits());
  const [uploadErrors, setUploadErrors] = useState<Partial<Record<InspirationProfile['id'], string>>>(
    {},
  );
  const [inspected, setInspected] = useState<{ profile: InspirationProfile; url: string } | null>(
    null,
  );

  useEffect(() => {
    if (!inspected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspected]);

  const handleUpload = (id: InspirationProfile['id'], file: File) => {
    const check = validatePortraitFile(file);
    if (!check.ok) {
      setUploadErrors((prev) => ({ ...prev, [id]: check.error }));
      return;
    }
    setUploadErrors((prev) => ({ ...prev, [id]: undefined }));
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.startsWith('data:image/')) {
        setUploadErrors((prev) => ({ ...prev, [id]: 'Could not read the selected image file.' }));
        return;
      }
      setPortraits((prev) => {
        const next: PortraitMap = { ...prev, [id]: result };
        const persisted = savePortraits(next);
        if (!persisted) {
          setUploadErrors((e) => ({
            ...e,
            [id]: 'Preview loaded, but browser storage is full so it may not persist on reload.',
          }));
        }
        return next;
      });
    };
    reader.onerror = () => {
      setUploadErrors((prev) => ({ ...prev, [id]: 'Failed to read the selected image file.' }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (id: InspirationProfile['id']) => {
    setUploadErrors((prev) => ({ ...prev, [id]: undefined }));
    setPortraits((prev) => {
      const next: PortraitMap = { ...prev };
      delete next[id];
      savePortraits(next);
      return next;
    });
  };

  return (
    <section
      id="our-inspirations"
      aria-labelledby="our-inspirations-heading"
      className="relative overflow-hidden bg-[#03050a] py-16 text-[#e2e8f0] md:py-24"
    >
      {/* Subtle midnight & electric-blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_0%,rgba(37,99,235,0.16),transparent_68%),radial-gradient(circle_at_15%_55%,rgba(56,189,248,0.08),transparent_42%),radial-gradient(circle_at_85%_65%,rgba(148,163,184,0.08),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#94a3b8]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading & Introduction */}
        <RevealBlock className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#38bdf8] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            AS Creative Hub
          </p>

          <h1
            id="our-inspirations-heading"
            className="font-display mt-4 bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.06] tracking-[0.04em] text-transparent"
          >
            {INSPIRATIONS_CONTENT.title}
          </h1>

          <p className="font-display mt-3 text-lg font-medium tracking-[0.08em] text-[#93c5fd] sm:text-xl">
            {INSPIRATIONS_CONTENT.subtitle}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-7 h-px w-24 bg-gradient-to-r from-transparent via-[#38bdf8]/75 to-transparent"
          />

          <div className="space-y-4 text-sm leading-[1.85] text-[#cbd5e1]/90 sm:text-base">
            {INSPIRATIONS_CONTENT.introduction.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </RevealBlock>

        {/* Two Individual Premium Profile Cards */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {INSPIRATION_PROFILES.map((profile, idx) => (
            <RevealBlock key={profile.id} delayMs={idx * 120} className="h-full">
              <InspirationProfileCard
                profile={profile}
                photoUrl={portraits[profile.id]}
                errorMsg={uploadErrors[profile.id]}
                onUpload={handleUpload}
                onRemove={handleRemove}
                onInspect={(target, url) => setInspected({ profile: target, url })}
              />
            </RevealBlock>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#64748b]">
          Uploaded portraits are stored privately inside your browser on this device.
        </p>

        {/* Final Section */}
        <RevealBlock delayMs={100} className="mt-16 md:mt-20">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#94a3b8]/25 bg-gradient-to-b from-[#0b1324]/90 to-[#04070e]/95 px-6 py-12 text-center shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-12 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-[#2563eb]/15 blur-3xl"
            />

            <div className="relative">
              <h2 className="font-display bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-4xl">
                {INSPIRATIONS_CONTENT.finalSection.heading}
              </h2>

              <div className="mx-auto mt-6 max-w-2xl space-y-4 text-sm leading-[1.85] text-[#cbd5e1]/90 sm:text-base">
                {INSPIRATIONS_CONTENT.finalSection.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-[#94a3b8]/50 to-transparent"
              />

              <p className="font-display text-base font-semibold tracking-[0.04em] text-[#e2e8f0] sm:text-lg">
                {INSPIRATIONS_CONTENT.finalSection.brandStatement}
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>

      {/* Fullscreen portrait view */}
      {inspected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Portrait of ${inspected.profile.name}`}
          onClick={() => setInspected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            aria-label="Close portrait view"
            onClick={() => setInspected(null)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#050811]/90 text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={inspected.url}
            alt={`Portrait of ${inspected.profile.name}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[94vw] rounded-2xl border border-white/15 bg-[#050811] object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
