import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { DisciplineVisual } from '../components/DisciplineVisual';
import { CourseEnrollmentSteps, ServiceClientFormCta } from '../components/OfficialFormsPanel';
import { SocialMediaSection } from '../components/SocialMediaSection';
import { CourseDoc, PortfolioDoc, ServiceDoc, SiteSettingsDoc } from '../lib/firestoreApi';
import { ACADEMY_COURSES, ACADEMY_INFO, COURSE_LEVELS } from '../utils/academyData';
import { getCourseMeta } from '../utils/courseExtras';
import { buildCoursePath, buildServicePath } from '../utils/router';
import { getServiceDetail } from '../utils/serviceDetails';
import { MARQUEE_ITEMS, SERVICES, STUDIO_INFO } from '../utils/studioData';

interface HomePageProps {
  settings: SiteSettingsDoc | null;
  liveCourses: CourseDoc[];
  liveServices: ServiceDoc[];
  livePortfolio: PortfolioDoc[];
  onNavigate: (href: string) => void;
}

const FEATURED_COURSE_IDS = [
  'graphic-design-creative-design',
  'video-editing-animation',
  'ai-emerging-technology',
  'web-design-development',
  'digital-marketing-social-media',
  'freelancing-career-development',
];

const FEATURED_SERVICE_IDS = [
  'branding-identity',
  'graphic-design',
  'video-editing-motion',
  'ui-ux-web-design',
  'website-development',
  'ai-creations',
];

const HOME_DIGITAL_SERVICES: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Graphic Design & Branding', href: '/services/graphic-design' },
  { label: 'Logo and Social Media Design', href: '/services/social-media-designs' },
  { label: 'Website Design & Development', href: '/services/website-development' },
  { label: 'Photo & Video Editing', href: '/services/photography-editing' },
  { label: 'Animation & Motion Graphics', href: '/services/video-editing-motion' },
  { label: 'AI Creative Solutions', href: '/services/ai-creations' },
  { label: 'Digital Marketing Creatives', href: '/services/digital-marketing-creations' },
  { label: 'Business Design Solutions', href: '/services/branding-identity' },
];

const HOME_PROFESSIONAL_COURSES: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Graphic Design', href: '/courses/graphic-design-creative-design' },
  { label: 'Web Design & Development', href: '/courses/web-design-development' },
  { label: 'Video Editing & Animation', href: '/courses/video-editing-animation' },
  { label: 'Digital Marketing', href: '/courses/digital-marketing-social-media' },
  { label: 'Artificial Intelligence', href: '/courses/ai-emerging-technology' },
  { label: 'Programming & Software Development', href: '/courses/programming-software-development' },
  { label: 'Data Science & Analytics', href: '/courses/data-science-analytics' },
  { label: 'Professional Skill Development', href: '/courses/communication-professional-development' },
];

export function HomePage({
  settings,
  liveCourses,
  liveServices,
  livePortfolio,
  onNavigate,
}: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;

  const totalModules = ACADEMY_COURSES.reduce((sum, c) => sum + c.modules.length, 0);
  const totalTopics = ACADEMY_COURSES.reduce(
    (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.topics.length, 0),
    0,
  );

  const liveCourseMap = new Map(liveCourses.map((c) => [c.id, c]));
  const liveServiceMap = new Map(liveServices.map((s) => [s.id, s]));

  const featuredCourses = FEATURED_COURSE_IDS.map((id) =>
    ACADEMY_COURSES.find((c) => c.id === id),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const featuredServices = FEATURED_SERVICE_IDS.map((id) =>
    SERVICES.find((s) => s.id === id),
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  const showcasePreview = livePortfolio.slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    year: item.year,
    summary: item.summary,
    imageUrl: item.imageUrl,
  }));

  const announcementItems: { tag: string; title: string; detail: string; href: string }[] = [];
  if (settings?.announcement?.trim()) {
    announcementItems.push({
      tag: 'Studio Update',
      title: 'Latest Announcement from AS Creative Hub',
      detail: settings.announcement.trim(),
      href: '/contact',
    });
  }
  announcementItems.push(
    {
      tag: 'Division 01 · Digital Services',
      title: '16 Digital Services Open for Booking',
      detail:
        'Graphic Design, Branding, Website Design & Development, Photo/Video Editing, Social Media Design, AI Solutions, and Business Digital Services — submit your brief directly.',
      href: '/services',
    },
    {
      tag: 'Division 02 · Professional Courses',
      title: 'Explore All 15 Official Course Categories',
      detail: `Browse ${totalModules} structured modules and ${totalTopics}+ syllabus topics across digital, creative, technical, AI, and freelancing skills — available in both live and recorded online classes.`,
      href: '/courses',
    },
  );

  const navClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-emerald-line">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 md:px-8 md:pb-24 md:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-cyan">
                Learn • Create • Grow · Kovilpatti, Tamil Nadu · Est. 2026
              </p>

              <h1 className="font-display mt-5 text-[clamp(2.45rem,4.9vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.03em] text-pearl">
                <span className="block sm:whitespace-nowrap">
                  {brandName}
                  <span className="sr-only"> – </span>
                </span>
                <span className="aurora-text mt-2 block text-[clamp(1.9rem,3.6vw,3.05rem)] leading-[1.1]">
                  Where Ideas Meet Creativity!
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist md:text-lg">
                <strong className="font-semibold text-pearl">
                  AS Creative Hub is a Digital Services &amp; Professional Skill Development Academy
                </strong>{' '}
                based in Kovilpatti, Tamil Nadu. We bring creative digital solutions and
                professional online learning opportunities together in one place.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  onClick={navClick('/services')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan px-6 py-3 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="/courses"
                  onClick={navClick('/courses')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-cyan/50 bg-cyan/10 px-6 py-3 text-sm font-semibold text-pearl transition-colors hover:bg-cyan hover:text-[#030d0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="/portfolio"
                  onClick={navClick('/portfolio')}
                  className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-medium text-mist transition-colors hover:text-cyan"
                >
                  View Portfolio
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-3xl border border-cyan/25 bg-[#030712] shadow-[0_32px_90px_rgba(0,0,0,0.5)]">
                {!heroImgFailed ? (
                  <img
                    src="/assets/aistudio/bd06d910-8dc6-401b-af8a-6ce23ea4bdc4_b710f4e4.png"
                    alt="AS Creative Universe — Studio Craft & Academy Learning — Learn, Create, Grow"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="block aspect-[1672/941] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="aspect-[1672/941] w-full bg-[radial-gradient(circle_at_25%_30%,rgba(139,92,246,0.45),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(34,211,238,0.4),transparent_55%),#061614]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Studio Metrics Strip */}
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-emerald-line pt-8 md:grid-cols-4 md:gap-8">
            <div>
              <dt className="text-xs text-mist">Creative Digital Services</dt>
              <dd className="font-display mt-1.5 text-3xl font-bold tabular-nums text-pearl md:text-4xl">
                16
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Academy Course Categories</dt>
              <dd className="font-display mt-1.5 text-3xl font-bold tabular-nums text-cyan md:text-4xl">
                15
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Structured Syllabus Modules</dt>
              <dd className="font-display mt-1.5 text-3xl font-bold tabular-nums text-violet-soft md:text-4xl">
                {totalModules}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Total Learning Topics</dt>
              <dd className="font-display mt-1.5 text-3xl font-bold tabular-nums text-pearl md:text-4xl">
                {totalTopics}+
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* MARQUEE BAND */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-emerald-line bg-[#041210]/90 py-3.5"
      >
        <div className="marquee-track flex items-center gap-10 whitespace-nowrap text-xs font-medium tracking-[0.18em] text-mist uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-cyan" />
            </span>
          ))}
        </div>
      </div>

      {/* STUDIO INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
              Two Equal Divisions
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-pearl">
              Digital Services &amp; Professional Skill Development Academy.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist md:text-base">
              AS Creative Hub serves clients and learners equally through two core divisions —
              delivering modern digital services for businesses while providing live and recorded
              online courses across digital, creative, technical, AI, and freelancing skills.
            </p>
            <a
              href="/about"
              onClick={navClick('/about')}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors hover:text-cyan-soft"
            >
              Read our story &amp; philosophy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-emerald-line bg-black shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
              <img
                src={STUDIO_INFO.logoOriginal}
                alt="AS Creative Hub official luxury monogram logo"
                loading="lazy"
                className="block aspect-[1620/971] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Equal Division Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#040c1a] to-[#02050c] p-6 md:p-7">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
              Division 01
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold text-white">
              Our Digital Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#cbd5e1] sm:grid-cols-2">
              {HOME_DIGITAL_SERVICES.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]"
                  />
                  <a
                    href={item.href}
                    onClick={navClick(item.href)}
                    className="transition-colors hover:text-[#38bdf8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/services"
              onClick={navClick('/services')}
              className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#38bdf8] transition-colors hover:text-white"
            >
              Explore 16 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col rounded-2xl border border-[#38bdf8]/25 bg-gradient-to-br from-[#040c1a] to-[#02050c] p-6 md:p-7">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
              Division 02
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold text-white">
              Our Professional Courses
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#cbd5e1] sm:grid-cols-2">
              {HOME_PROFESSIONAL_COURSES.map((item) => (
                <li key={item.label} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]"
                  />
                  <a
                    href={item.href}
                    onClick={navClick(item.href)}
                    className="transition-colors hover:text-[#38bdf8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/courses"
              onClick={navClick('/courses')}
              className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#38bdf8] transition-colors hover:text-white"
            >
              Explore 15 Course Categories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Online Learning Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#cbd5e1]/20 bg-gradient-to-r from-[#040c1a] via-[#061224] to-[#02050c] p-6 sm:flex-row sm:items-center md:px-7">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
              Online Learning · Est. 2026
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#e2e8f0] md:text-base">
              Explore beginner-friendly online learning opportunities with live and recorded
              classes.
            </p>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Kovilpatti, Tamil Nadu, India · Learn • Create • Grow
            </p>
          </div>
          <a
            href="/courses"
            onClick={navClick('/courses')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/45 bg-[#38bdf8]/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#020617]"
          >
            View Online Courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="border-y border-emerald-line bg-[#041210]/70 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
                {ACADEMY_INFO.tagline}
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-tight text-pearl">
                Featured Academy Courses
              </h2>
              <p className="mt-2 max-w-xl text-sm text-mist md:text-base">
                Click any course card to open its full syllabus, modules, tools covered, practical
                projects, and enrollment inquiry.
              </p>
            </div>
            <a
              href="/courses"
              onClick={navClick('/courses')}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-line px-5 py-2.5 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
            >
              View All 15 Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => {
              const meta = getCourseMeta(course);
              const override = liveCourseMap.get(course.id);
              const topicCount = course.modules.reduce((sum, m) => sum + m.topics.length, 0);

              return (
                <a
                  key={course.id}
                  href={buildCoursePath(course.id)}
                  onClick={navClick(buildCoursePath(course.id))}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <DisciplineVisual
                    imageUrl={meta.imageUrl}
                    imageAlt={meta.imageAlt}
                    motif={meta.motif}
                    palette={meta.palette}
                    fit="natural"
                    className="w-full border-b border-emerald-line/60"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-cyan">
                          {course.number} · {course.track}
                        </span>
                        <span className="rounded-md border border-cyan/35 bg-cyan/10 px-2 py-0.5 font-medium text-cyan">
                          {override?.duration?.trim() || course.duration}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-pearl transition-colors group-hover:text-cyan">
                        {override?.title || course.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-mist">
                        {override?.description || course.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-emerald-line/80 pt-4 text-xs text-mist">
                      <span className="tabular-nums">
                        {course.modules.length} modules · {topicCount} topics
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-cyan">
                        Open syllabus
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="mt-10">
            <CourseEnrollmentSteps compact />
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
              Studio Capabilities
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-tight text-pearl">
              Featured Digital Services
            </h2>
            <p className="mt-2 max-w-xl text-sm text-mist md:text-base">
              Every service has its own dedicated details page covering deliverables, ideal use
              cases, portfolio direction, and project inquiry.
            </p>
          </div>
          <a
            href="/services"
            onClick={navClick('/services')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-line px-5 py-2.5 text-sm font-semibold text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft"
          >
            View All 16 Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => {
            const detail = getServiceDetail(service);
            const override = liveServiceMap.get(service.id);
            return (
              <a
                key={service.id}
                href={buildServicePath(service.id)}
                onClick={navClick(buildServicePath(service.id))}
                className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-line bg-emerald-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-violet-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <DisciplineVisual
                  imageUrl={detail.imageUrl}
                  imageAlt={detail.imageAlt}
                  motif={detail.motif}
                  palette={detail.palette}
                  fit="natural"
                  className="w-full border-b border-emerald-line/60"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex-1">
                    <p className="font-mono text-[11px] font-medium tracking-wide text-violet-soft">
                      {service.number} · {service.category}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-semibold leading-snug text-pearl transition-colors group-hover:text-violet-soft">
                      {override?.title || service.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-mist">
                      {override?.summary || service.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-emerald-line/80 pt-4 text-xs text-mist">
                    <span className="truncate pr-2">
                      {override?.startingPrice || 'Custom quote'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-medium text-violet-soft">
                      Service details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-10">
          <ServiceClientFormCta compact />
        </div>
      </section>

      {/* PORTFOLIO SHOWCASE PREVIEW */}
      <section className="border-y border-emerald-line bg-[#041210]/70 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
                Visual Archive
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-tight text-pearl">
                Official Portfolio
              </h2>
              <p className="mt-2 max-w-xl text-sm text-mist md:text-base">
                {livePortfolio.length > 0
                  ? 'Recent works published directly from our studio portfolio library.'
                  : 'Explore our real AS Creative Hub portfolio—branding, graphic design, posters, video & reels, and web creations.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/portfolio"
                onClick={navClick('/portfolio')}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-line px-5 py-2.5 text-sm font-semibold text-pearl transition-colors hover:border-cyan hover:text-cyan"
              >
                Open Portfolio Page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-2.5 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft"
              >
                Open Live Site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {showcasePreview.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
              {showcasePreview.map((item) => (
                <a
                  key={item.id}
                  href="/portfolio"
                  onClick={navClick('/portfolio')}
                  className="group overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep transition-all duration-300 hover:border-cyan/60"
                >
                  <div className="relative w-full overflow-hidden bg-emerald-void">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={`${item.title} – ${item.category} project by AS Creative Hub`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center text-sm text-mist">
                        {item.category}
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-cyan">
                      {item.category} · {item.year}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-semibold text-pearl group-hover:text-cyan">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-mist">{item.summary}</p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="mt-10 overflow-hidden rounded-3xl border border-cyan/25 bg-[#050809] shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between gap-3 border-b border-emerald-line bg-[#041210] px-5 py-3">
                <span className="truncate font-mono text-xs text-mist">
                  endearing-taffy-4ed012.netlify.app
                </span>
                <a
                  href={STUDIO_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-cyan hover:text-cyan-soft"
                >
                  Full screen
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                src={STUDIO_INFO.portfolioUrl}
                title="AS Creative Hub Official Live Portfolio Preview"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                className="block h-[540px] w-full border-0 bg-[#0a0b0d]"
              />
            </div>
          )}
        </div>
      </section>

      {/* ACADEMY HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
              Academy Framework
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold leading-tight tracking-tight text-pearl">
              {ACADEMY_INFO.slogan}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
              {ACADEMY_INFO.closingLine} Every track moves learners from core fundamentals to
              portfolio-ready projects and real career pathways.
            </p>

            <div className="mt-8 space-y-4">
              {ACADEMY_INFO.philosophy.map((step, index) => (
                <div key={step.word} className="flex items-start gap-4 border-b border-emerald-line/70 pb-4">
                  <span className="font-mono text-xs font-semibold tabular-nums text-cyan">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-pearl">{step.word}</p>
                    <p className="mt-0.5 text-sm text-mist">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/verify"
              onClick={navClick('/verify')}
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-violet-soft transition-colors hover:text-cyan"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Verify an Academy Certificate
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {COURSE_LEVELS.map((level, idx) => (
                <div
                  key={level.name}
                  className="aurora-glass flex flex-col rounded-2xl p-6"
                >
                  <span className="font-mono text-xs text-cyan tabular-nums">
                    Level 0{idx + 1}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold text-pearl">
                    {level.name}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-mist">
                    {level.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-soft"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-emerald-line bg-emerald-surface/40 p-6 md:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-pearl">
                    Looking for guides &amp; learning articles?
                  </h3>
                  <p className="mt-1 text-sm text-mist">
                    Browse published resources and articles curated by AS Creative Hub.
                  </p>
                </div>
                <a
                  href="/resources"
                  onClick={navClick('/resources')}
                  className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-emerald-line px-4 text-sm font-medium text-pearl transition-colors hover:border-cyan hover:text-cyan"
                >
                  Open Resources
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="border-t border-emerald-line bg-[#041210]/70 py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
              Latest Highlights
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-pearl">
              Announcements &amp; Studio Updates
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              announcementItems.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
            }`}
          >
            {announcementItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                onClick={navClick(item.href)}
                className="group flex flex-col rounded-2xl border border-emerald-line bg-emerald-deep p-6 transition-colors hover:border-cyan/60"
              >
                <span className="text-xs font-semibold text-cyan">{item.tag}</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-pearl group-hover:text-cyan">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">{item.detail}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-violet-soft">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA — BLACK, NAVY, SILVER & ELECTRIC BLUE */}
      <SocialMediaSection settings={settings} />

      {/* CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="aurora-glass relative overflow-hidden rounded-3xl px-6 py-14 text-center md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-cyan/15 blur-3xl"
          />
          <p className="relative text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
            Start Without Barriers
          </p>
          <h2 className="font-display relative mx-auto mt-3 max-w-2xl text-[clamp(2rem,4vw,3.4rem)] font-bold leading-tight tracking-tight text-pearl">
            Ready to launch a project or join a course?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist md:text-base">
            Send an inquiry directly to AS Creative Hub. No registration or sign-in required —
            choose your service or course and receive a direct confirmation reference.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              onClick={navClick('/contact')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan px-7 py-3 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              Contact &amp; Inquiry Form
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${settings?.email?.trim() || STUDIO_INFO.email}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-emerald-line px-6 py-3 text-sm font-medium text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft"
            >
              {settings?.email?.trim() || STUDIO_INFO.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
