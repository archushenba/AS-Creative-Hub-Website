import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CourseDoc } from '../lib/firestoreApi';
import { AcademyCourse, COMMON_LEARNING_FEATURES } from '../utils/academyData';
import { countCourseTopics } from '../utils/academyLogic';

interface CourseSyllabusModalProps {
  course: AcademyCourse | null;
  courses: AcademyCourse[];
  courseMeta?: CourseDoc | null;
  onClose: () => void;
  onSelectCourse: (course: AcademyCourse) => void;
  onEnroll: (course: AcademyCourse) => void;
}

export function CourseSyllabusModal({
  course,
  courses,
  courseMeta,
  onClose,
  onSelectCourse,
  onEnroll,
}: CourseSyllabusModalProps) {
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]);

  useEffect(() => {
    setExpandedIndices([0]);
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && courses.length > 1) {
        const idx = courses.findIndex((c) => c.id === course.id);
        onSelectCourse(courses[(idx + 1) % courses.length]);
      } else if (event.key === 'ArrowLeft' && courses.length > 1) {
        const idx = courses.findIndex((c) => c.id === course.id);
        onSelectCourse(courses[(idx - 1 + courses.length) % courses.length]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, courses, onClose, onSelectCourse]);

  if (!course) return null;

  const currentIndex = courses.findIndex((c) => c.id === course.id);
  const canNavigate = courses.length > 1 && currentIndex !== -1;
  const totalTopics = countCourseTopics(course);
  const allExpanded = expandedIndices.length === course.modules.length;

  const toggleModule = (idx: number) => {
    setExpandedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const toggleAllModules = () => {
    setExpandedIndices(allExpanded ? [] : course.modules.map((_, i) => i));
  };

  const infoGrid = [
    { label: 'Duration', value: courseMeta?.duration?.trim() || 'To be announced' },
    { label: 'Fees', value: courseMeta?.fees?.trim() || 'Contact for details' },
    { label: 'Schedule', value: courseMeta?.schedule?.trim() || 'To be announced' },
    { label: 'Mode', value: courseMeta?.mode?.trim() || 'Online / Guided' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040a]/90 p-4 backdrop-blur-md md:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-academy-border bg-academy-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-academy-border bg-academy-bg px-5 py-4 md:px-7">
          <div className="text-xs text-silver/75">
            <span className="font-semibold text-cyan">Course {course.number}</span>
            <span aria-hidden="true"> · </span>
            <span>{course.track}</span>
            {canNavigate && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">
                  {currentIndex + 1} / {courses.length}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCourse(courses[(currentIndex - 1 + courses.length) % courses.length])
                  }
                  aria-label="Previous course"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-academy-border text-white transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCourse(courses[(currentIndex + 1) % courses.length])}
                  aria-label="Next course"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-academy-border text-white transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close syllabus viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-academy-border text-white transition-colors hover:border-electric hover:text-electric-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-6 md:px-7 md:py-7">
          <div className="border-b border-academy-border pb-6">
            <h3
              id="course-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
            >
              {course.number}. {courseMeta?.title?.trim() || course.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-silver/85 md:text-base">
              {courseMeta?.description?.trim() || course.description}
            </p>
            <p className="mt-4 text-xs tabular-nums text-cyan">
              {course.modules.length} Modules
              <span aria-hidden="true"> · </span>
              {totalTopics} Topics
              <span aria-hidden="true"> · </span>
              {course.practicalProjects.length} Practical Projects
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-academy-border bg-academy-bg p-4 sm:grid-cols-4">
              {infoGrid.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-silver/65">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-4">
              <h4 className="font-display text-lg font-semibold text-white">Modules &amp; Syllabus</h4>
              <button
                type="button"
                onClick={toggleAllModules}
                className="text-xs font-semibold text-cyan transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-cyan"
              >
                {allExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {course.modules.map((mod, idx) => {
                const isOpen = expandedIndices.includes(idx);
                return (
                  <div
                    key={mod.title}
                    className="overflow-hidden rounded-xl border border-academy-border bg-academy-bg"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleModule(idx)}
                      className="flex min-h-[48px] w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-academy-card focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-cyan"
                    >
                      <span className="font-display text-sm font-semibold text-white md:text-base">
                        {mod.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-3 text-xs tabular-nums text-silver/70">
                        <span>{mod.topics.length} topics</span>
                        <ChevronDown
                          className={`h-4 w-4 text-cyan transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <ul className="grid grid-cols-1 gap-x-6 gap-y-2 border-t border-academy-border px-5 py-4 text-sm text-silver/90 sm:grid-cols-2">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric"
                            />
                            <span className="leading-relaxed">{topic}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-academy-border bg-academy-bg p-5">
              <h4 className="font-display text-base font-semibold text-cyan">Practical Projects</h4>
              <ul className="mt-3 space-y-2 text-sm text-silver/90">
                {course.practicalProjects.map((proj) => (
                  <li key={proj} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                    />
                    <span className="leading-relaxed">{proj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-academy-border bg-academy-bg p-5">
              <h4 className="font-display text-base font-semibold text-electric-hover">
                Career Opportunities
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-silver/90">
                {course.careerOpportunities.map((role) => (
                  <li key={role} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric"
                    />
                    <span className="leading-relaxed">{role}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-academy-border pt-3 text-xs text-silver/70">
                {courseMeta?.certificateInfo?.trim() ||
                  `Eligible for ${COMMON_LEARNING_FEATURES.length} learning support features including portfolio development and verifiable certificate issuance upon completion.`}
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-academy-border bg-academy-bg px-5 py-4 md:px-7">
          <p className="text-xs text-silver/75">
            Beginner · Intermediate · Advanced options available
          </p>
          <button
            type="button"
            onClick={() => onEnroll(course)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-electric px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-electric-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Register / Enroll in this course
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
