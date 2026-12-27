import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  FileText,
  Layers,
  Maximize2,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisciplineVisual } from '../components/DisciplineVisual';
import { CourseDoc } from '../lib/firestoreApi';
import {
  ACADEMY_COURSES,
  COMMON_LEARNING_FEATURES,
  COURSE_LEVELS,
} from '../utils/academyData';
import { findCourseBySlug, getCourseMeta } from '../utils/courseExtras';
import { buildContactPath, buildCoursePath, buildServicePath } from '../utils/router';
import { getCourseSeo, getRelatedServicesForCourse } from '../utils/seoCatalog';
import { OFFICIAL_FORMS } from '../utils/studioData';

interface CourseDetailPageProps {
  slug: string;
  liveCourses: CourseDoc[];
  onNavigate: (href: string) => void;
}

export function CourseDetailPage({ slug, liveCourses, onNavigate }: CourseDetailPageProps) {
  const course = findCourseBySlug(slug);
  const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set([0]));
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    setExpandedModules(new Set([0]));
    setPosterOpen(false);
  }, [course]);

  useEffect(() => {
    if (!posterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterOpen]);

  if (!course) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-display text-3xl font-bold text-pearl">Course not found</h1>
        <p className="mt-3 text-sm text-mist">
          This course path does not match our 15 official Academy categories.
        </p>
        <a
          href="/courses"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/courses');
          }}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan px-6 text-sm font-semibold text-[#030d0c] hover:bg-cyan-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse all 15 courses
        </a>
      </div>
    );
  }

  const override = liveCourses.find((c) => c.id === course.id);
  const meta = getCourseMeta(course);
  const currentIndex = ACADEMY_COURSES.findIndex((c) => c.id === course.id);
  const prevCourse = currentIndex > 0 ? ACADEMY_COURSES[currentIndex - 1] : null;
  const nextCourse =
    currentIndex >= 0 && currentIndex < ACADEMY_COURSES.length - 1
      ? ACADEMY_COURSES[currentIndex + 1]
      : null;

  const totalTopics = course.modules.reduce((sum, m) => sum + m.topics.length, 0);
  const allExpanded = expandedModules.size === course.modules.length;
  const courseSeo = getCourseSeo(course.id);
  const relatedServices = getRelatedServicesForCourse(course.id);
  const contactHref = buildContactPath(`Course: ${override?.title || course.title}`);

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedModules(new Set());
    } else {
      setExpandedModules(new Set(course.modules.map((_, i) => i)));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Courses', href: '/courses' },
          { label: override?.title || course.title },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Split */}
      <section className="grid grid-cols-1 items-center gap-10 border-b border-emerald-line pb-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
            Course {course.number} · {course.track}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-pearl">
            {override?.title || course.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
            {override?.description || course.description}
          </p>
          {courseSeo?.availabilityNote && (
            <p className="mt-3 text-xs font-medium text-cyan/90 md:text-sm">
              {courseSeo.availabilityNote}
            </p>
          )}

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-emerald-line pt-6 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-xs text-mist">Duration</dt>
              <dd className="font-display mt-1 text-xl font-bold text-cyan">
                {override?.duration?.trim() || course.duration}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Modules</dt>
              <dd className="font-display mt-1 text-xl font-bold tabular-nums text-pearl">
                {course.modules.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Topics</dt>
              <dd className="font-display mt-1 text-xl font-bold tabular-nums text-violet-soft">
                {totalTopics}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Level</dt>
              <dd className="mt-1 text-sm font-medium text-pearl">
                {override?.level || 'Beginner–Adv'}
              </dd>
            </div>
          </dl>

          <p className="mt-7 text-xs font-medium text-mist">
            Step 1: Complete the Student Detail Form first · Step 2: Proceed separately to Payment.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={OFFICIAL_FORMS.studentDetailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-cyan px-5 py-3 text-sm font-semibold text-[#030d0c] transition-all hover:bg-cyan-soft hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              {OFFICIAL_FORMS.studentDetailLabel}
            </a>
            <a
              href={OFFICIAL_FORMS.coursePaymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-violet-soft/65 bg-violet/20 px-5 py-3 text-sm font-semibold text-pearl transition-all hover:bg-violet hover:shadow-[0_0_24px_rgba(139,92,246,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              {OFFICIAL_FORMS.coursePaymentLabel}
            </a>
            <a
              href={contactHref}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(contactHref);
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-emerald-line bg-emerald-deep/70 px-4 text-sm font-medium text-pearl transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              Course inquiry
            </a>
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/courses');
              }}
              className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-medium text-mist transition-colors hover:text-pearl"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All 15 courses
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          {meta.imageUrl ? (
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              aria-label={`View full ${override?.title || course.title} poster`}
              className="group mx-auto block w-fit max-w-full overflow-hidden rounded-3xl border border-cyan/25 bg-[#050708] shadow-[0_28px_80px_rgba(0,0,0,0.5)] focus-visible:outline-2 focus-visible:outline-cyan"
            >
              <img
                src={meta.imageUrl}
                alt={meta.imageAlt}
                className="block max-h-[600px] w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <span className="flex w-full items-center justify-center gap-1.5 border-t border-white/10 bg-[#04100f] py-2.5 text-xs font-medium text-mist transition-colors group-hover:text-cyan">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Click to view full-size poster
              </span>
            </button>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-cyan/25 shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
              <DisciplineVisual
                imageAlt={meta.imageAlt}
                motif={meta.motif}
                palette={meta.palette}
                label={`AS Creative Hub Academy · ${course.number}`}
                className="aspect-[16/10] w-full"
              />
            </div>
          )}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* Included Training Courses */}
          {course.includedCourses.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold text-pearl">
                Courses Included in This Track
              </h2>
              <p className="mt-2 text-sm text-mist">
                Focused training programs covered over the{' '}
                <span className="font-medium text-cyan">
                  {override?.duration?.trim() || course.duration}
                </span>{' '}
                track.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.includedCourses.map((sub, i) => (
                  <div
                    key={sub}
                    className="flex items-start gap-3 rounded-xl border border-cyan/30 bg-cyan/[0.06] p-4"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-cyan">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-medium text-pearl">{sub}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Learning Outcomes */}
          <section>
            <h2 className="font-display text-2xl font-bold text-pearl">Learning Outcomes</h2>
            <p className="mt-2 text-sm text-mist">
              What you will be able to plan, craft, and deliver confidently after completing this
              track.
            </p>
            <ul className="mt-6 space-y-3">
              {meta.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 rounded-xl border border-emerald-line bg-emerald-surface/40 p-4 text-sm text-pearl/95"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Syllabus Accordion */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display flex items-center gap-2 text-2xl font-bold text-pearl">
                  <Layers className="h-5 w-5 text-cyan" aria-hidden="true" />
                  Modules &amp; Syllabus
                </h2>
                <p className="mt-1 text-sm text-mist">
                  {course.modules.length} modules covering {totalTopics} detailed learning topics.
                </p>
              </div>
              <button
                type="button"
                onClick={toggleAll}
                className="min-h-[38px] rounded-lg border border-emerald-line px-3.5 text-xs font-medium text-pearl transition-colors hover:border-cyan hover:text-cyan"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {course.modules.map((mod, idx) => {
                const isOpen = expandedModules.has(idx);
                return (
                  <div
                    key={mod.title}
                    className="overflow-hidden rounded-xl border border-emerald-line bg-emerald-deep"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleModule(idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-cyan"
                    >
                      <span className="font-display text-base font-semibold text-pearl md:text-lg">
                        {mod.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-3 text-xs text-mist">
                        <span className="hidden tabular-nums sm:inline">
                          {mod.topics.length} topics
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-cyan' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2 border-t border-emerald-line/70 px-5 py-4 text-sm text-mist sm:grid-cols-2">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                            />
                            <span className="text-pearl/90">{topic}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Practical Projects */}
          <section>
            <h2 className="font-display text-2xl font-bold text-pearl">Practical Projects</h2>
            <p className="mt-2 text-sm text-mist">
              Hands-on portfolio deliverables designed to turn syllabus concepts into real work.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {course.practicalProjects.map((project, i) => (
                <div
                  key={project}
                  className="rounded-xl border border-emerald-line bg-emerald-surface/40 p-5"
                >
                  <span className="font-mono text-xs tabular-nums text-violet-soft">
                    Project 0{i + 1}
                  </span>
                  <p className="mt-2 text-sm font-medium text-pearl">{project}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Course Logistics (honest defaults) */}
          <div className="aurora-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-pearl">Course Details</h2>
            <dl className="mt-4 space-y-3 border-t border-emerald-line pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Duration</dt>
                <dd className="text-right font-semibold text-cyan">
                  {override?.duration?.trim() || course.duration}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Fees</dt>
                <dd className="text-right font-medium text-pearl">
                  {override?.fees?.trim() || 'Contact for details'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Schedule</dt>
                <dd className="text-right font-medium text-pearl">
                  {override?.schedule?.trim() || 'Flexible batches'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Mode</dt>
                <dd className="text-right font-medium text-pearl">
                  {override?.mode?.trim() || 'Live & Recorded Online'}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3 border-t border-emerald-line pt-5">
              <p className="text-xs text-mist">
                <span className="font-mono font-semibold text-cyan">STEP 01</span> — Fill your
                student details first:
              </p>
              <a
                href={OFFICIAL_FORMS.studentDetailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-cyan px-4 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                {OFFICIAL_FORMS.studentDetailLabel}
              </a>

              <p className="pt-2 text-xs text-mist">
                <span className="font-mono font-semibold text-violet-soft">STEP 02</span> — Then
                proceed to payment separately:
              </p>
              <a
                href={OFFICIAL_FORMS.coursePaymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-violet-soft/65 bg-violet/20 px-4 text-sm font-semibold text-pearl transition-colors hover:bg-violet"
              >
                <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                {OFFICIAL_FORMS.coursePaymentLabel}
              </a>
            </div>
          </div>

          {/* Tools Covered */}
          <div className="rounded-2xl border border-emerald-line bg-emerald-deep p-6">
            <h2 className="font-display flex items-center gap-2 text-lg font-bold text-pearl">
              <Wrench className="h-4 w-4 text-cyan" aria-hidden="true" />
              Tools &amp; Platforms Covered
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {meta.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-lg border border-emerald-line bg-emerald-surface/60 px-3 py-1.5 text-xs font-medium text-pearl"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          {/* Career Opportunities */}
          <div className="rounded-2xl border border-emerald-line bg-emerald-deep p-6">
            <h2 className="font-display text-lg font-bold text-pearl">Career Opportunities</h2>
            <ul className="mt-4 space-y-2 text-sm text-mist">
              {course.careerOpportunities.map((role) => (
                <li key={role} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-soft"
                  />
                  <span className="text-pearl/90">{role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Levels & Features */}
          <div className="rounded-2xl border border-emerald-line bg-emerald-deep p-6">
            <h2 className="font-display text-lg font-bold text-pearl">
              Learning Levels
            </h2>
            <div className="mt-4 space-y-3 text-xs text-mist">
              {COURSE_LEVELS.map((lvl) => (
                <div key={lvl.name} className="border-b border-emerald-line/60 pb-2.5 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-cyan">{lvl.name}</p>
                  <p className="mt-0.5">{lvl.points[0]}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Common Learning Features */}
      <section className="mt-16 rounded-2xl border border-emerald-line bg-emerald-surface/35 p-6 md:p-8">
        <h2 className="font-display text-xl font-bold text-pearl">
          Included Across Academy Tracks
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm text-mist sm:grid-cols-2">
          {COMMON_LEARNING_FEATURES.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Digital Services (Cross-Division Internal Linking) */}
      {relatedServices.length > 0 && (
        <section className="mt-12 border-t border-emerald-line pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-violet-soft uppercase">
                Need This Done For You?
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-pearl">
                Related Digital Services
              </h2>
              <p className="mt-1 text-sm text-mist">
                Explore studio services connected to {course.title}, plus learning resources and certificate verification.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="text-violet-soft hover:text-pearl"
              >
                All 16 services →
              </a>
              <a
                href="/resources"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resources');
                }}
                className="text-cyan hover:text-cyan-soft"
              >
                Resources
              </a>
              <a
                href="/verify"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/verify');
                }}
                className="text-mist hover:text-pearl"
              >
                Verify certificate
              </a>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedServices.map((svc) => {
              const path = buildServicePath(svc.id);
              return (
                <a
                  key={svc.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="group rounded-2xl border border-emerald-line bg-emerald-deep p-5 transition-colors hover:border-violet-soft/60"
                >
                  <span className="font-mono text-xs tabular-nums text-violet-soft">
                    Service {svc.number} · {svc.category}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-semibold text-pearl group-hover:text-violet-soft">
                    {svc.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-mist">{svc.summary}</p>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Previous / Next Course Navigation */}
      <nav
        aria-label="Course sequence navigation"
        className="mt-12 grid grid-cols-1 gap-4 border-t border-emerald-line pt-8 sm:grid-cols-2"
      >
        {prevCourse ? (
          <a
            href={buildCoursePath(prevCourse.id)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildCoursePath(prevCourse.id));
            }}
            className="group flex flex-col rounded-xl border border-emerald-line bg-emerald-deep p-5 transition-colors hover:border-cyan/60"
          >
            <span className="inline-flex items-center gap-1 text-xs text-mist">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous course
            </span>
            <span className="font-display mt-1.5 text-base font-semibold text-pearl group-hover:text-cyan">
              {prevCourse.number}. {prevCourse.title}
            </span>
          </a>
        ) : (
          <div />
        )}

        {nextCourse && (
          <a
            href={buildCoursePath(nextCourse.id)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(buildCoursePath(nextCourse.id));
            }}
            className="group flex flex-col items-end rounded-xl border border-emerald-line bg-emerald-deep p-5 text-right transition-colors hover:border-cyan/60"
          >
            <span className="inline-flex items-center gap-1 text-xs text-mist">
              Next course
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-display mt-1.5 text-base font-semibold text-pearl group-hover:text-cyan">
              {nextCourse.number}. {nextCourse.title}
            </span>
          </a>
        )}
      </nav>
      {posterOpen && meta.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${override?.title || course.title} full poster`}
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            onClick={() => setPosterOpen(false)}
            aria-label="Close full poster view"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#050708]/90 text-pearl transition-colors hover:border-cyan hover:text-cyan"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={meta.imageUrl}
            alt={meta.imageAlt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[94vw] rounded-2xl border border-white/15 bg-[#050708] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
