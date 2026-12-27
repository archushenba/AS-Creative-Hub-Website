import { AcademyCourse, CourseTrack } from './academyData';

export function filterCourses(
  courses: AcademyCourse[],
  track: CourseTrack,
  searchQuery: string,
): AcademyCourse[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesTrack = track === 'All' || course.track === track;
    if (!matchesTrack) return false;
    if (!normalizedQuery) return true;

    const inTitle = course.title.toLowerCase().includes(normalizedQuery);
    const inDescription = course.description.toLowerCase().includes(normalizedQuery);
    const inCareers = course.careerOpportunities.some((role) =>
      role.toLowerCase().includes(normalizedQuery),
    );
    const inModules = course.modules.some(
      (mod) =>
        mod.title.toLowerCase().includes(normalizedQuery) ||
        mod.topics.some((topic) => topic.toLowerCase().includes(normalizedQuery)),
    );

    return inTitle || inDescription || inCareers || inModules;
  });
}

export function countCourseTopics(course: AcademyCourse): number {
  return course.modules.reduce((sum, mod) => sum + mod.topics.length, 0);
}

export function getAcademyTotals(courses: AcademyCourse[]) {
  const totalCourses = courses.length;
  const totalModules = courses.reduce((sum, c) => sum + c.modules.length, 0);
  const totalTopics = courses.reduce((sum, c) => sum + countCourseTopics(c), 0);
  const totalProjects = courses.reduce((sum, c) => sum + c.practicalProjects.length, 0);
  return { totalCourses, totalModules, totalTopics, totalProjects };
}

export function formatCourseInquiryLabel(course: AcademyCourse): string {
  return `Academy: ${course.number}. ${course.title}`;
}
