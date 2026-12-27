import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { fetchPublicAboutSections } from '../lib/aboutCmsApi';
import { SiteSettingsDoc, TestimonialDoc } from '../lib/firestoreApi';
import {
  AboutSectionDoc,
  ACHIEVEMENT_GROUPS,
  APPROACH_STEPS,
  COMMITMENT_POINTS,
  CORE_VALUES,
  DEFAULT_ABOUT_SECTIONS,
  DEFAULT_TEAM_MEMBERS,
  DIFFERENTIATORS,
  FINAL_BRAND_IDENTITY,
  FUTURE_GOALS_ITEMS,
  LEADERSHIP_RESPONSIBILITIES,
  mergeAboutSections,
  MISSION_VISION_CONTENT,
  OBJECTIVES_LIST,
  OUR_JOURNEY_STEPS,
  OUR_TEAM_COPY,
  PHILOSOPHY_CLOSING,
  PHILOSOPHY_ITEMS,
  VOICE_EXPECTATIONS,
  WHY_CHOOSE_US_ITEMS,
} from '../utils/aboutData';
import { buildContactPath } from '../utils/router';
import { resolveSocialLinks } from '../utils/socialLinks';
import { STUDIO_INFO } from '../utils/studioData';
import { buildWhatsAppUrl } from '../utils/studioLogic';

interface AboutPageProps {
  settings: SiteSettingsDoc | null;
  testimonials: TestimonialDoc[];
  onNavigate: (href: string) => void;
}

function Paragraphs({ text, className = 'mt-4 max-w-4xl space-y-3 text-sm leading-relaxed text-[#cbd5e1] md:text-base' }: { text: string; className?: string }) {
  const parts = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  return (
    <div className={className}>
      {parts.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
  );
}

export function AboutPage({ settings, testimonials, onNavigate }: AboutPageProps) {
  const [sections, setSections] = useState<AboutSectionDoc[]>(() => [...DEFAULT_ABOUT_SECTIONS]);

  useEffect(() => {
    let active = true;
    fetchPublicAboutSections().then((live) => {
      if (!active || live.length === 0) return;
      setSections(mergeAboutSections(DEFAULT_ABOUT_SECTIONS, live));
    });
    return () => {
      active = false;
    };
  }, []);

  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;
  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const rawWhatsapp = (settings?.whatsappNumber ?? '').replace(/\D/g, '') || STUDIO_INFO.whatsappNumber;
  const whatsappHref = buildWhatsAppUrl(undefined, rawWhatsapp);
  const instagramLink = resolveSocialLinks(settings).find((item) => item.id === 'instagram');
  const founder = DEFAULT_TEAM_MEMBERS[0];
  const visibleSections = sections.filter((s) => s.published);

  const navLinkClass =
    'inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#94a3b8]/30 bg-white/[0.04] px-4 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/55 hover:bg-[#38bdf8]/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]';
  const primaryBtnClass =
    'inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#03050a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]';

  const renderSectionBody = (section: AboutSectionDoc) => {
    switch (section.id) {
      case 'about-as-creative-hub':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#050b18]/85 p-5">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#38bdf8] uppercase">
                  Division 01
                </p>
                <h3 className="font-display mt-1.5 text-lg font-bold text-white">
                  Digital Services
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                  Graphic Design, Branding, Website Design &amp; Development, Photo/Video Editing,
                  Social Media Design, AI Solutions and Business Digital Services.
                </p>
              </div>
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#050b18]/85 p-5">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#38bdf8] uppercase">
                  Division 02
                </p>
                <h3 className="font-display mt-1.5 text-lg font-bold text-white">
                  Professional Courses &amp; Skill Development
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                  Multiple professional courses, digital skills, creative skills, technical skills,
                  AI tools and freelancing skills. Both live and recorded online classes.
                </p>
              </div>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#7dd3fc] uppercase">
              Tagline: {STUDIO_INFO.tagline}
            </p>
          </>
        );

      case 'our-inspiration':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6">
              <a
                href="/inspirations"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/inspirations');
                }}
                className={primaryBtnClass}
              >
                View Our Inspiration Profiles
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </>
        );

      case 'leadership-team':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 rounded-2xl border border-[#38bdf8]/25 bg-[#050b18]/85 p-6 md:p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                Founder &amp; Leadership
              </p>
              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/35 bg-gradient-to-br from-[#0d1f3a] to-[#050b18] font-display text-xl font-bold text-[#7dd3fc]"
                >
                  {founder.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{founder.name}</h3>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#7dd3fc]">
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {founder.role}
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#cbd5e1]">
                    {founder.bio}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#94a3b8]/15 pt-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#94a3b8] uppercase">
                  Leadership Responsibilities
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {LEADERSHIP_RESPONSIBILITIES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#e2e8f0]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/65 p-6">
              <h3 className="font-display text-lg font-bold text-white">{OUR_TEAM_COPY.heading}</h3>
              <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#cbd5e1]">
                {OUR_TEAM_COPY.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href="/leadership"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/leadership');
                }}
                className={navLinkClass}
              >
                Open Leadership &amp; Team Page
                <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              </a>
            </div>
          </>
        );

      case 'achievements-milestones':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <div className="rounded-2xl border border-emerald-400/25 bg-[#050b18]/85 p-6">
                <div className="flex items-center gap-2 text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {ACHIEVEMENT_GROUPS.foundation.heading}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#cbd5e1]">
                  {ACHIEVEMENT_GROUPS.foundation.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#050b18]/85 p-6">
                <div className="flex items-center gap-2 text-[#7dd3fc]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {ACHIEVEMENT_GROUPS.ongoing.heading}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#cbd5e1]">
                  {ACHIEVEMENT_GROUPS.ongoing.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#94a3b8]/25 bg-[#050b18]/75 p-6">
                <div className="flex items-center gap-2 text-[#94a3b8]">
                  <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-white">
                    {ACHIEVEMENT_GROUPS.future.heading}
                  </h3>
                </div>
                <p className="mt-1 text-xs font-medium text-[#94a3b8] uppercase tracking-wider">
                  Future Aspirations
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[#cbd5e1]">
                  {ACHIEVEMENT_GROUPS.future.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94a3b8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="/achievements"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/achievements');
                }}
                className={navLinkClass}
              >
                Open Achievements &amp; Milestones Page
                <ArrowUpRight className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              </a>
            </div>
          </>
        );

      case 'our-history':
        return <Paragraphs text={section.body} />;

      case 'our-story':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-7">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                Our Journey
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {OUR_JOURNEY_STEPS.map((step, idx) => (
                  <div
                    key={step.heading}
                    className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/85 p-5"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#38bdf8]">
                      0{idx + 1}
                    </span>
                    <h4 className="font-display mt-2 text-base font-bold text-white">
                      {step.heading}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#cbd5e1]">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 'mission-vision': {
        const missionText = settings?.mission?.trim() || MISSION_VISION_CONTENT.missionBody;
        const visionText = settings?.vision?.trim() || MISSION_VISION_CONTENT.visionBody;
        return (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#050b18]/85 p-6 md:p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                  {MISSION_VISION_CONTENT.missionTitle}
                </p>
                <Paragraphs
                  text={missionText}
                  className="mt-3 space-y-3 text-sm leading-relaxed text-[#e2e8f0] md:text-base"
                />
                <p className="mt-5 border-t border-[#94a3b8]/15 pt-4 text-xs font-semibold text-[#7dd3fc]">
                  Mission: {MISSION_VISION_CONTENT.missionShort}
                </p>
              </div>
              <div className="rounded-2xl border border-[#94a3b8]/25 bg-[#050b18]/85 p-6 md:p-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#94a3b8] uppercase">
                  {MISSION_VISION_CONTENT.visionTitle}
                </p>
                <Paragraphs
                  text={visionText}
                  className="mt-3 space-y-3 text-sm leading-relaxed text-[#e2e8f0] md:text-base"
                />
                <p className="mt-5 border-t border-[#94a3b8]/15 pt-4 text-xs font-semibold text-[#e2e8f0]">
                  Vision: {MISSION_VISION_CONTENT.visionShort}
                </p>
              </div>
            </div>
          </>
        );
      }

      case 'philosophy':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PHILOSOPHY_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/85 p-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#38bdf8]">
                    {item.number}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
              {PHILOSOPHY_CLOSING}
            </p>
          </>
        );

      case 'core-values':
        return (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/80 p-5"
              >
                <span className="font-mono text-xs tabular-nums text-[#38bdf8]">{val.number}</span>
                <h3 className="font-display mt-2 text-base font-bold text-white">{val.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#cbd5e1]">{val.body}</p>
              </div>
            ))}
          </div>
        );

      case 'why-choose-us':
        return (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/80 p-5"
              >
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">{item.body}</p>
              </div>
            ))}
          </div>
        );

      case 'objectives':
        return (
          <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {OBJECTIVES_LIST.map((obj, idx) => (
              <li
                key={obj}
                className="flex items-start gap-3 rounded-xl border border-[#94a3b8]/20 bg-[#050b18]/75 p-4 text-sm text-[#e2e8f0]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#38bdf8]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ol>
        );

      case 'what-makes-us-different':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#38bdf8]/20 bg-[#050b18]/85 p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#7dd3fc]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#cbd5e1] md:text-base">
              Our identity is built around the connection between creativity, technology, knowledge
              and growth.
            </p>
          </>
        );

      case 'our-approach':
        return (
          <>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/85 p-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#38bdf8]">
                    {step.number}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#cbd5e1] md:text-base">
              Our approach focuses on clarity, creativity, communication and continuous improvement.
            </p>
          </>
        );

      case 'future-goals':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FUTURE_GOALS_ITEMS.map((goal) => (
                <div
                  key={goal.title}
                  className="rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/80 p-5"
                >
                  <h3 className="font-display text-base font-bold text-white">{goal.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#cbd5e1]">{goal.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-[#38bdf8]/25 bg-[#38bdf8]/8 px-4 py-3 text-xs font-medium text-[#7dd3fc]">
              These are future aspirations, not claims of already completed achievements.
            </p>
          </>
        );

      case 'our-commitment':
        return (
          <>
            <Paragraphs text={section.body} />
            <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {COMMITMENT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl border border-[#94a3b8]/18 bg-[#050b18]/75 p-4 text-sm text-[#e2e8f0]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-4xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
              We believe trust is built through responsible actions, consistent effort and honest
              communication.
            </p>
            <p className="mt-4 rounded-xl border border-[#38bdf8]/30 bg-[#0d1f3a]/70 px-5 py-3 text-sm font-semibold text-white">
              Our Promise: To keep learning, keep creating and keep improving.
            </p>
          </>
        );

      case 'contact-community':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/80 p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
                Direct Contact
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 text-sm text-[#e2e8f0] sm:grid-cols-2">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#7dd3fc]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="tabular-nums">Phone: {STUDIO_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#7dd3fc]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span className="truncate">Email: {email}</span>
                </a>
                {instagramLink && (
                  <a
                    href={instagramLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#7dd3fc]"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                    <span>Instagram: {instagramLink.handle}</span>
                  </a>
                )}
                <div className="inline-flex items-center gap-2.5 text-[#cbd5e1]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                  <span>Location: Kovilpatti, Tamil Nadu, India.</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className={primaryBtnClass}
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClass}
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                WhatsApp Direct Chat
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className={navLinkClass}
              >
                Explore Services
              </a>
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses');
                }}
                className={navLinkClass}
              >
                Explore Courses
              </a>
            </div>
          </>
        );

      case 'client-learner-voices':
        return (
          <>
            <Paragraphs text={section.body} />
            <div className="mt-6 rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/75 p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
                What You Can Expect
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {VOICE_EXPECTATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#e2e8f0]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {testimonials.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-[#38bdf8]/20 bg-[#050b18]/85 p-7 text-sm leading-relaxed text-[#cbd5e1]">
                <p>Verified client and student testimonials will appear here once published.</p>
                <p className="mt-2">Have you worked or learned with AS Creative Hub?</p>
                <p className="mt-1 text-[#94a3b8]">We would love to hear about your experience.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildContactPath('Share Your Experience')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(buildContactPath('Share Your Experience'));
                    }}
                    className={primaryBtnClass}
                  >
                    Share Your Experience
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className={navLinkClass}
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {testimonials.map((t) => (
                    <figure
                      key={t.id}
                      className="flex flex-col rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/85 p-6"
                    >
                      <blockquote className="text-sm leading-relaxed text-[#e2e8f0]">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-auto border-t border-[#94a3b8]/15 pt-4 text-xs text-[#94a3b8]">
                        <p className="font-semibold text-white">{t.author}</p>
                        <p className="mt-0.5">
                          {[t.role, t.organization].filter(Boolean).join(' · ') ||
                            (t.kind === 'student' ? 'Academy Learner' : 'Client')}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildContactPath('Share Your Experience')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(buildContactPath('Share Your Experience'));
                    }}
                    className={primaryBtnClass}
                  >
                    Share Your Experience
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className={navLinkClass}
                  >
                    Contact Us
                  </a>
                </div>
              </>
            )}
          </>
        );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Overview */}
      <header className="mt-4 grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#03050a] via-[#081226] to-[#040914] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.55)] md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
            {brandName} · Est. 2026
          </p>
          <h1 className="font-display mt-3 bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-transparent">
            About AS Creative Hub
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#e2e8f0] md:text-base">
            AS Creative Hub – Digital Services &amp; Professional Skill Development Academy.
          </p>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#94a3b8] md:text-sm">
            Kovilpatti, Tamil Nadu, India · {STUDIO_INFO.tagline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className={primaryBtnClass}
            >
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/courses');
              }}
              className={navLinkClass}
            >
              Explore Courses
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#94a3b8]/25 bg-black shadow-2xl">
            <img
              src={STUDIO_INFO.logoOriginal}
              alt="AS Creative Hub official monogram logo"
              className="block aspect-[1620/971] w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Quick Anchor Navigation (All 17 sections) */}
      <nav
        aria-label="About page sections"
        className="mt-8 rounded-2xl border border-[#94a3b8]/18 bg-[#050b18]/80 p-4 backdrop-blur-xl"
      >
        <div className="flex flex-wrap gap-2">
          {visibleSections.map((section) => (
            <a
              key={section.id}
              href={`/about#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/about#${section.id}`);
              }}
              className="rounded-lg border border-[#94a3b8]/20 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/50 hover:bg-[#38bdf8]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
            >
              <span className="mr-1.5 font-mono text-[11px] tabular-nums text-[#38bdf8]">
                {String(section.order).padStart(2, '0')}
              </span>
              {section.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Final 17 Sections */}
      <div className="mt-10 space-y-6">
        {visibleSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-24 rounded-3xl border border-[#94a3b8]/20 bg-[#071122]/80 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-[#38bdf8]/35 md:p-9"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#38bdf8]">
                    {String(section.order).padStart(2, '0')}
                  </span>
                  <h2
                    id={`${section.id}-heading`}
                    className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
                  >
                    {section.title}
                  </h2>
                </div>
                {section.subtitle && (
                  <p className="mt-2 font-display text-base font-medium text-[#7dd3fc] md:text-lg">
                    {section.subtitle}
                  </p>
                )}
              </div>
              {section.badge && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#7dd3fc] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {section.badge}
                </span>
              )}
            </div>

            {renderSectionBody(section)}
          </section>
        ))}
      </div>

      {/* Final Brand Identity Closing Card */}
      <section
        aria-label="Brand identity summary"
        className="mt-12 rounded-3xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#03050a] via-[#081226] to-[#040914] p-8 text-center shadow-2xl md:p-10"
      >
        <p className="font-display text-2xl font-bold text-white md:text-3xl">
          {FINAL_BRAND_IDENTITY.name}
        </p>
        <p className="mt-2 text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
          {FINAL_BRAND_IDENTITY.tagline}
        </p>
        <p className="mt-2 text-sm text-[#e2e8f0]">{FINAL_BRAND_IDENTITY.slogan}</p>
        <p className="mt-3 text-xs text-[#94a3b8]">{FINAL_BRAND_IDENTITY.pillars}</p>
        <p className="mt-4 text-xs text-[#cbd5e1]">
          Established: {FINAL_BRAND_IDENTITY.established} · Location: {FINAL_BRAND_IDENTITY.location}
        </p>
        <p className="mt-2 text-xs text-[#94a3b8]">{FINAL_BRAND_IDENTITY.copyright}</p>
      </section>
    </div>
  );
}
