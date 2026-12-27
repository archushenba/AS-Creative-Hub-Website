import { ArrowUpRight, GraduationCap, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseDoc } from '../lib/firestoreApi';
import {
  ACADEMY_COURSES,
  ACADEMY_INFO,
  AcademyCourse,
  COMMON_LEARNING_FEATURES,
  COURSE_LEVELS,
  COURSE_TRACKS,
  CourseTrack,
} from '../utils/academyData';
import { countCourseTopics, filterCourses, getAcademyTotals } from '../utils/academyLogic';

interface AcademySectionProps {
  courseOverrides?: CourseDoc[];
  onViewCourse: (course: AcademyCourse, visibleList: AcademyCourse[]) => void;
  onEnrollCourse: (course: AcademyCourse) => void;
  onOpenVerify: () => void;
}

export function AcademySection({
  courseOverrides = [],
  onViewCourse,
  onEnrollCourse,
  onOpenVerify,
}: AcademySectionProps) {
  const [activeTrack, setActiveTrack] = useState<CourseTrack>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const overrideMap = useMemo(() => {
    const map = new Map<string, CourseDoc>();
    for (const item of courseOverrides) {
      map.set(item.id, item);
    }
    return map;
  }, [courseOverrides]);

  const totals = useMemo(() => getAcademyTotals(ACADEMY_COURSES), []);
  const filteredCourses = useMemo(
    () => filterCourses(ACADEMY_COURSES, activeTrack, searchQuery),
    [activeTrack, searchQuery],
  );

  const handleClearFilters = () => {
    setActiveTrack('All');
    setSearchQuery('');
  };

  return (
    <section
      id="academy"
      className="relative overflow-hidden border-b border-academy-border bg-academy-bg py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-electric/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-10 h-64 w-64 rounded-full bg-cyan/8 blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-cyan">
              <GraduationCap className="h-4 w-4 text-electric" aria-hidden="true" />
              {ACADEMY_INFO.tagline}
            </p>
            <h2
              className="font-display mt-2.5 text-balance font-bold tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(1.95rem, 3.4vw, 2.95rem)' }}
            >
              {ACADEMY_INFO.name}
            </h2>
            <p className="font-display mt-2 text-lg font-medium text-electric-hover md:text-xl">
              {ACADEMY_INFO.slogan}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-silver/85">
              15 structured, career-focused courses spanning creative design, video editing, AI
              tools, web &amp; software development, data science, cybersecurity, e-commerce,
              and freelancing. Fees, durations, and batch schedules are published when confirmed.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-6 border-t border-academy-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-white">
                {totals.totalCourses}
              </p>
              <p className="mt-0.5 text-xs text-silver/70">Courses</p>
            </div>
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-electric-hover">
                {totals.totalModules}
              </p>
              <p className="mt-0.5 text-xs text-silver/70">Modules</p>
            </div>
            <div>
              <p className="font-display tabular-nums text-2xl font-bold text-cyan">
                {totals.totalProjects}
              </p>
              <p className="mt-0.5 text-xs text-silver/70">Projects</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-y border-academy-border py-6 md:grid-cols-3 md:gap-8">
          {ACADEMY_INFO.philosophy.map((item, idx) => (
            <div key={item.word} className="flex flex-col gap-1">
              <p
                className={`font-display text-sm font-bold tracking-[0.12em] ${
                  idx === 0 ? 'text-electric-hover' : idx === 1 ? 'text-cyan' : 'text-white'
                }`}
              >
                {item.word}
              </p>
              <p className="text-sm leading-relaxed text-silver/80">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-b border-academy-border pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter academy courses by track"
            className="flex flex-wrap items-center gap-2"
          >
            {COURSE_TRACKS.map((track) => {
              const isActive = activeTrack === track;
              const count = filterCourses(ACADEMY_COURSES, track, '').length;
              return (
                <button
                  key={track}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(track)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${
                    isActive
                      ? 'bg-electric text-white'
                      : 'bg-academy-surface text-silver/85 hover:bg-academy-card hover:text-white'
                  }`}
                >
                  <span>{track}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      isActive ? 'text-white/80' : 'text-silver/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="academy-search" className="sr-only">
              Search courses, topics, or careers
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silver/60"
              aria-hidden="true"
            />
            <input
              id="academy-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Python, Canva, SEO..."
              className="min-h-[42px] w-full rounded-md border border-academy-border bg-academy-surface pl-10 pr-9 text-sm text-white placeholder:text-silver/50 focus:border-cyan focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear course search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-silver/70 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-silver/75">
          <p className="tabular-nums">
            Showing {filteredCourses.length} of {ACADEMY_COURSES.length} courses
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenVerify}
              className="font-medium text-cyan transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-cyan"
            >
              Verify a certificate
            </button>
            {(activeTrack !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="font-medium text-electric-hover hover:text-white focus-visible:outline-2 focus-visible:outline-cyan"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-academy-border bg-academy-surface p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No courses matched “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-silver/80">
              Try searching a different tool, skill, or role, or reset filters to browse all 15
              courses.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-md bg-electric px-5 py-2 text-sm font-semibold text-white hover:bg-electric-hover"
            >
              Show all 15 courses
            </button>
          </div>
        ) : (
          <div
            data-testid="academy-courses-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCourses.map((course) => {
              const topicCount = countCourseTopics(course);
              const meta = overrideMap.get(course.id);
              const durationLabel = meta?.duration?.trim() || 'Contact for details';
              const feesLabel = meta?.fees?.trim() || 'Contact for fees';

              return (
                <article
                  key={course.id}
                  className="group flex flex-col justify-between rounded-2xl border border-academy-border bg-academy-card p-6 transition-colors duration-200 hover:border-cyan/50 hover:bg-[#121c33]"
                >
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-silver/75">
                        <span className="font-display tabular-nums text-sm font-bold text-cyan">
                          {course.number}.
                        </span>
                        <span>{course.track}</span>
                      </div>

                      <h3 className="font-display mt-3.5 text-xl font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-cyan">
                        {meta?.title?.trim() || course.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-silver/80">
                        {meta?.description?.trim() || course.description}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs tabular-nums text-silver/90">
                        {course.modules.length} modules
                        <span aria-hidden="true"> · </span>
                        {topicCount} topics
                        <span aria-hidden="true"> · </span>
                        {course.practicalProjects.length} projects
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-academy-border/80 pt-3 text-xs">
                        <div>
                          <p className="text-silver/60">Duration</p>
                          <p className="mt-0.5 font-medium text-white">{durationLabel}</p>
                        </div>
                        <div>
                          <p className="text-silver/60">Fees</p>
                          <p className="mt-0.5 font-medium text-electric-hover">{feesLabel}</p>
                        </div>
                      </div>

                      <p className="mt-3 line-clamp-2 min-h-[2rem] text-xs text-silver/70">
                        Careers: {course.careerOpportunities.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-academy-border pt-4">
                    <button
                      type="button"
                      onClick={() => onViewCourse(course, filteredCourses)}
                      aria-label={`View syllabus for ${course.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap text-sm font-semibold text-cyan transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                    >
                      View Syllabus
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnrollCourse(course)}
                      aria-label={`Enroll in ${course.title}`}
                      className="group/enroll inline-flex min-h-[38px] items-center whitespace-nowrap text-xs font-semibold text-white transition-colors hover:text-electric-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                    >
                      <span className="border-b border-electric/60 pb-0.5 transition-colors group-hover/enroll:border-electric-hover">
                        Register / Enroll
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-academy-border pt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-cyan">Course Levels</p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-white">
              Structured paths from foundation to professional work
            </h3>

            <div className="mt-6 space-y-5">
              {COURSE_LEVELS.map((level, idx) => (
                <div
                  key={level.name}
                  className="rounded-xl border border-academy-border bg-academy-surface p-5"
                >
                  <p
                    className={`font-display text-base font-semibold ${
                      idx === 0 ? 'text-white' : idx === 1 ? 'text-cyan' : 'text-electric-hover'
                    }`}
                  >
                    {level.name}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-silver/80">
                    {level.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-electric-hover">
              Common Academy Learning Features
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-white">
              Practical support across every enrolled program
            </h3>
            <p className="mt-2 text-sm text-silver/80">
              All courses can include the following learning support, depending on the selected
              course.
            </p>

            <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {COMMON_LEARNING_FEATURES.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-academy-border bg-academy-surface p-4 text-sm text-white/90"
                >
                  <span className="font-display tabular-nums text-sm font-bold text-cyan">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm font-medium text-cyan">{ACADEMY_INFO.closingLine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
