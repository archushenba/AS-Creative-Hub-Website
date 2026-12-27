import { ArrowRight, Clock, Maximize2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisciplineVisual } from '../components/DisciplineVisual';
import { CourseEnrollmentSteps } from '../components/OfficialFormsPanel';
import { CourseDoc } from '../lib/firestoreApi';
import { ACADEMY_COURSES, ACADEMY_INFO, COURSE_TRACKS, CourseTrack } from '../utils/academyData';
import { ACADEMY_OVERVIEW_POSTER, getCourseMeta } from '../utils/courseExtras';
import { buildCoursePath } from '../utils/router';

interface CoursesPageProps {
  liveCourses: CourseDoc[];
  onNavigate: (href: string) => void;
}

export function CoursesPage({ liveCourses, onNavigate }: CoursesPageProps) {
  const [selectedTrack, setSelectedTrack] = useState<CourseTrack>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (!posterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterOpen]);

  const liveMap = useMemo(
    () => new Map(liveCourses.map((c) => [c.id, c])),
    [liveCourses],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ACADEMY_COURSES.filter((course) => {
      if (selectedTrack !== 'All' && course.track !== selectedTrack) return false;
      if (!q) return true;
      const meta = getCourseMeta(course);
      const haystack = [
        course.number,
        course.title,
        course.duration,
        course.track,
        course.description,
        ...course.includedCourses,
        ...meta.tools,
        ...course.careerOpportunities,
        ...course.modules.map((m) => m.title),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedTrack, searchQuery]);

  const totalModules = ACADEMY_COURSES.reduce((sum, c) => sum + c.modules.length, 0);
  const totalTopics = ACADEMY_COURSES.reduce(
    (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.topics.length, 0),
    0,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Courses' }]}
        onNavigate={onNavigate}
      />

      <header className="grid grid-cols-1 items-center gap-10 border-b border-emerald-line pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
            {ACADEMY_INFO.name} · Live &amp; Recorded Online · Kovilpatti, Tamil Nadu
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-pearl">
            15 Professional Courses &amp; Skill Development Tracks
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
            {ACADEMY_INFO.slogan} Explore structured online classes covering creative, digital,
            technical, AI, and freelancing skills from AS Creative Hub in Kovilpatti, Tamil Nadu.
            Select any course card below for its full syllabus, duration, tools covered, and
            enrollment steps.
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <dt className="text-xs text-mist">Course Categories</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-cyan">
                {ACADEMY_COURSES.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Structured Modules</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-pearl">
                {totalModules}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Syllabus Topics</dt>
              <dd className="font-display text-2xl font-bold tabular-nums text-violet-soft">
                {totalTopics}+
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            aria-label="View full AS Creative Hub 15 Main Course Categories poster"
            className="group mx-auto block w-full max-w-[390px] overflow-hidden rounded-3xl border border-cyan/25 bg-[#050708] shadow-[0_24px_70px_rgba(0,0,0,0.5)] transition-colors hover:border-cyan/60 focus-visible:outline-2 focus-visible:outline-cyan lg:ml-auto lg:mr-0"
          >
            <img
              src={ACADEMY_OVERVIEW_POSTER}
              alt="AS Creative Hub Academy 15 Professional Courses and Skill Development categories overview poster"
              loading="eager"
              className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            <span className="flex w-full items-center justify-center gap-1.5 border-t border-white/10 bg-[#04100f] py-2.5 text-xs font-medium text-mist transition-colors group-hover:text-cyan">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Tap to view full-screen poster
            </span>
          </button>
        </div>
      </header>

      <section aria-label="Course registration forms" className="mt-10">
        <CourseEnrollmentSteps />
      </section>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter courses by track"
          className="flex flex-wrap items-center gap-2"
        >
          {COURSE_TRACKS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedTrack(track)}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan sm:text-sm ${
                  active
                    ? 'bg-cyan text-[#030d0c] font-semibold'
                    : 'border border-emerald-line text-mist hover:border-cyan/60 hover:text-pearl'
                }`}
              >
                {track}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses or tools..."
            aria-label="Search courses or tools"
            className="min-h-[42px] w-full rounded-lg border border-emerald-line bg-emerald-deep pl-10 pr-9 text-sm text-pearl placeholder:text-mist/60 focus:border-cyan focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear course search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-mist hover:text-pearl"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="mt-6 text-xs text-mist">
        Showing <span className="tabular-nums text-pearl font-medium">{filtered.length}</span> of{' '}
        <span className="tabular-nums">{ACADEMY_COURSES.length}</span> official courses
      </p>

      {/* Course Cards Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-emerald-line bg-emerald-deep/70 p-12 text-center">
          <p className="font-display text-xl font-semibold text-pearl">No matching courses found</p>
          <p className="mt-2 text-sm text-mist">
            Try clearing your search or selecting another track.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTrack('All');
              setSearchQuery('');
            }}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-cyan px-5 text-sm font-semibold text-[#030d0c] hover:bg-cyan-soft"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const meta = getCourseMeta(course);
            const override = liveMap.get(course.id);
            const topicCount = course.modules.reduce((sum, m) => sum + m.topics.length, 0);
            const path = buildCoursePath(course.id);

            return (
              <a
                key={course.id}
                href={path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(path);
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep transition-all duration-300 hover:-translate-y-1 hover:border-cyan/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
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
                      <span className="font-mono font-medium text-cyan">
                        {course.number} · {course.track}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-cyan/35 bg-cyan/10 px-2 py-0.5 font-medium text-cyan">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {override?.duration?.trim() || course.duration}
                      </span>
                    </div>
                    <h2 className="font-display mt-2.5 text-xl font-semibold leading-snug text-pearl transition-colors group-hover:text-cyan">
                      {override?.title || course.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-mist">
                      {override?.description || course.description}
                    </p>

                    <p className="mt-4 text-xs text-mist/85">
                      Tools: <span className="text-pearl/85">{meta.tools.slice(0, 3).join(', ')}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-line/80 pt-4 text-xs text-mist">
                    <span className="tabular-nums">
                      {course.modules.length} modules · {topicCount} topics ·{' '}
                      {course.practicalProjects.length} projects
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-cyan">
                      View Course
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}

      <section className="mt-16 rounded-2xl border border-emerald-line bg-emerald-surface/35 p-6 md:p-8">
        <h2 className="font-display text-xl font-bold text-pearl">
          Need Digital Services or Learning Support?
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-mist">
          Explore our studio services division, download learning resources, verify an official
          completion certificate, or reach out with course questions.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/services');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl bg-violet px-4 text-sm font-semibold text-pearl hover:bg-violet-soft hover:text-[#030d0c]"
          >
            Explore 16 Digital Services
          </a>
          <a
            href="/resources"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/resources');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-emerald-line bg-emerald-deep px-4 text-sm font-medium text-pearl hover:border-cyan/60 hover:text-cyan"
          >
            Learning Resources
          </a>
          <a
            href="/verify"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/verify');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-emerald-line bg-emerald-deep px-4 text-sm font-medium text-pearl hover:border-cyan/60 hover:text-cyan"
          >
            Verify Certificate
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-emerald-line bg-emerald-deep px-4 text-sm font-medium text-pearl hover:border-violet-soft/60 hover:text-violet-soft"
          >
            Contact Us
          </a>
        </div>
      </section>

      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AS Creative Hub Academy 15 Main Course Categories full-screen poster"
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            onClick={() => setPosterOpen(false)}
            aria-label="Close full-screen poster view"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#050708]/90 text-pearl transition-colors hover:border-cyan hover:text-cyan"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={ACADEMY_OVERVIEW_POSTER}
            alt="AS Creative Hub Academy 15 Professional Courses and Skill Development categories overview poster"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[96vw] rounded-2xl border border-white/15 bg-[#050708] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
