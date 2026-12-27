import test from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_COURSES, COMMON_LEARNING_FEATURES, COURSE_LEVELS } from './academyData';
import {
  countCourseTopics,
  filterCourses,
  formatCourseInquiryLabel,
  getAcademyTotals,
} from './academyLogic';

test('academy catalogue contains all 15 courses with complete modules and metadata', () => {
  assert.equal(ACADEMY_COURSES.length, 15);
  assert.equal(COMMON_LEARNING_FEATURES.length, 10);
  assert.equal(COURSE_LEVELS.length, 3);

  for (const course of ACADEMY_COURSES) {
    assert.ok(course.modules.length >= 5, `${course.title} should have at least 5 modules`);
    assert.ok(course.practicalProjects.length >= 4, `${course.title} should have 4 projects`);
    assert.ok(course.careerOpportunities.length >= 3, `${course.title} should list careers`);
    assert.ok(countCourseTopics(course) >= 20, `${course.title} should have full syllabus topics`);
  }
});

test('filterCourses narrows by track and syllabus keyword search', () => {
  assert.equal(filterCourses(ACADEMY_COURSES, 'All', '').length, 15);
  assert.equal(filterCourses(ACADEMY_COURSES, 'Tech & Data', '').length, 6);
  assert.equal(filterCourses(ACADEMY_COURSES, 'Creative & Media', '').length, 4);

  const pythonCourses = filterCourses(ACADEMY_COURSES, 'All', 'python');
  assert.equal(pythonCourses.length, 2);
  assert.ok(pythonCourses.some((c) => c.id === 'programming-software-development'));
  assert.ok(pythonCourses.some((c) => c.id === 'data-science-analytics'));

  const shopifySearch = filterCourses(ACADEMY_COURSES, 'Marketing & Business', 'Shopify');
  assert.equal(shopifySearch.length, 1);
  assert.equal(shopifySearch[0].number, '13');

  const noMatch = filterCourses(ACADEMY_COURSES, 'Career & Skills', 'Photoshop');
  assert.equal(noMatch.length, 0);
});

test('getAcademyTotals and formatCourseInquiryLabel return accurate values', () => {
  const totals = getAcademyTotals(ACADEMY_COURSES);
  assert.equal(totals.totalCourses, 15);
  assert.equal(totals.totalModules, 76);
  assert.ok(totals.totalTopics > 350);
  assert.equal(totals.totalProjects, 60);

  assert.equal(
    formatCourseInquiryLabel(ACADEMY_COURSES[5]),
    'Academy: 06. Web Design & Development',
  );
});
