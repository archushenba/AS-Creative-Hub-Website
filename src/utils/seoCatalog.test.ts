import assert from 'node:assert/strict';
import test from 'node:test';
import { ACADEMY_COURSES } from './academyData';
import { getRouteDescription, getRouteTitle } from './router';
import {
  COURSE_SEO_MAP,
  SERVICE_SEO_MAP,
  buildRouteJsonLd,
  durationLabelToIso,
  getRelatedCoursesForService,
  getRelatedServicesForCourse,
  getRouteRobots,
  getRouteSocialImage,
} from './seoCatalog';
import { SERVICES } from './studioData';

test('every official service and course has unique SEO title, description, and target phrase', () => {
  assert.equal(SERVICES.length, 16);
  assert.equal(ACADEMY_COURSES.length, 15);

  const allTitles: string[] = [];
  const allDescs: string[] = [];
  const allPhrases: string[] = [];

  for (const svc of SERVICES) {
    const entry = SERVICE_SEO_MAP[svc.id];
    assert.ok(entry, `Missing SERVICE_SEO_MAP entry for ${svc.id}`);
    assert.equal(getRouteTitle({ page: 'service-detail', slug: svc.id }), entry.seoTitle);
    assert.equal(
      getRouteDescription({ page: 'service-detail', slug: svc.id }),
      entry.metaDescription,
    );
    assert.ok(
      entry.seoTitle.length >= 30 && entry.seoTitle.length <= 65,
      `Service title length out of bounds (${entry.seoTitle.length}): ${entry.seoTitle}`,
    );
    assert.ok(
      entry.metaDescription.length >= 110 && entry.metaDescription.length <= 165,
      `Service description length out of bounds (${entry.metaDescription.length}): ${entry.metaDescription}`,
    );
    allTitles.push(entry.seoTitle);
    allDescs.push(entry.metaDescription);
    allPhrases.push(entry.targetPhrase.toLowerCase());
  }

  for (const course of ACADEMY_COURSES) {
    const entry = COURSE_SEO_MAP[course.id];
    assert.ok(entry, `Missing COURSE_SEO_MAP entry for ${course.id}`);
    assert.equal(getRouteTitle({ page: 'course-detail', slug: course.id }), entry.seoTitle);
    assert.equal(
      getRouteDescription({ page: 'course-detail', slug: course.id }),
      entry.metaDescription,
    );
    assert.ok(
      entry.seoTitle.length >= 30 && entry.seoTitle.length <= 65,
      `Course title length out of bounds (${entry.seoTitle.length}): ${entry.seoTitle}`,
    );
    assert.ok(
      entry.metaDescription.length >= 110 && entry.metaDescription.length <= 165,
      `Course description length out of bounds (${entry.metaDescription.length}): ${entry.metaDescription}`,
    );
    allTitles.push(entry.seoTitle);
    allDescs.push(entry.metaDescription);
    allPhrases.push(entry.targetPhrase.toLowerCase());
  }

  assert.equal(new Set(allTitles).size, 31, 'All 31 service/course titles must be unique');
  assert.equal(new Set(allDescs).size, 31, 'All 31 service/course descriptions must be unique');
  assert.equal(new Set(allPhrases).size, 31, 'All 31 target phrases must be unique');
});

test('all cross-division internal links resolve to real services and courses', () => {
  for (const svc of SERVICES) {
    const linked = getRelatedCoursesForService(svc.id);
    assert.ok(linked.length >= 1, `Service ${svc.id} should link to at least 1 related course`);
  }
  for (const course of ACADEMY_COURSES) {
    const linked = getRelatedServicesForCourse(course.id);
    assert.ok(linked.length >= 1, `Course ${course.id} should link to at least 1 related service`);
  }
});

test('structured data emits valid Service, Course, ItemList, ContactPage, and BreadcrumbList without fake fields', () => {
  const forbidden = ['aggregateRating', 'ratingValue', 'reviewCount', '"review"', '"price"', '"award"'];

  for (const svc of SERVICES) {
    const ld = buildRouteJsonLd({ page: 'service-detail', slug: svc.id });
    assert.ok(ld, `Missing JSON-LD for service ${svc.id}`);
    const raw = JSON.stringify(ld);
    for (const token of forbidden) {
      assert.equal(raw.includes(token), false, `Forbidden token ${token} in ${svc.id}`);
    }
    const graph = ld['@graph'] as Array<Record<string, unknown>>;
    assert.ok(graph.some((n) => n['@type'] === 'BreadcrumbList'));
    assert.ok(graph.some((n) => n['@type'] === 'Service'));
  }

  for (const course of ACADEMY_COURSES) {
    const ld = buildRouteJsonLd({ page: 'course-detail', slug: course.id });
    assert.ok(ld, `Missing JSON-LD for course ${course.id}`);
    const raw = JSON.stringify(ld);
    for (const token of forbidden) {
      assert.equal(raw.includes(token), false, `Forbidden token ${token} in ${course.id}`);
    }
    const graph = ld['@graph'] as Array<Record<string, unknown>>;
    assert.ok(graph.some((n) => n['@type'] === 'BreadcrumbList'));
    const courseNode = graph.find((n) => n['@type'] === 'Course');
    assert.ok(courseNode, `Missing Course node for ${course.id}`);
    assert.match(String(courseNode.timeRequired), /^P\d+[MW]$/);
  }

  const servicesListLd = buildRouteJsonLd({ page: 'services' });
  assert.ok(servicesListLd);
  assert.equal(
    ((servicesListLd['@graph'] as Array<Record<string, unknown>>).find((n) => n['@type'] === 'ItemList')
      ?.numberOfItems),
    16,
  );

  const coursesListLd = buildRouteJsonLd({ page: 'courses' });
  assert.ok(coursesListLd);
  assert.equal(
    ((coursesListLd['@graph'] as Array<Record<string, unknown>>).find((n) => n['@type'] === 'ItemList')
      ?.numberOfItems),
    15,
  );

  const contactLd = buildRouteJsonLd({ page: 'contact' });
  assert.ok(contactLd);
  assert.ok(
    (contactLd['@graph'] as Array<Record<string, unknown>>).some((n) => n['@type'] === 'ContactPage'),
  );

  assert.equal(buildRouteJsonLd({ page: 'home' }), null);
  assert.equal(buildRouteJsonLd({ page: 'about-admin' }), null);
  assert.equal(buildRouteJsonLd({ page: 'resources-admin' }), null);
});

test('robots directives and social images resolve accurately across public and admin routes', () => {
  assert.equal(getRouteRobots({ page: 'about-admin' }), 'noindex, nofollow');
  assert.equal(getRouteRobots({ page: 'resources-admin' }), 'noindex, nofollow');
  assert.equal(getRouteRobots({ page: 'home' }), 'index, follow');
  assert.equal(getRouteRobots({ page: 'services' }), 'index, follow');
  assert.equal(getRouteRobots({ page: 'service-detail', slug: 'graphic-design' }), 'index, follow');
  assert.equal(getRouteRobots({ page: 'course-detail', slug: 'web-design-development' }), 'index, follow');

  assert.equal(durationLabelToIso('5 Months'), 'P5M');
  assert.equal(durationLabelToIso('6 Weeks'), 'P6W');
  assert.equal(durationLabelToIso('Flexible'), undefined);

  const svcImg = getRouteSocialImage({ page: 'service-detail', slug: 'graphic-design' });
  assert.ok(svcImg.url.startsWith('https://as-creative-hub-website-main.vercel.app/assets/'));
  const crsImg = getRouteSocialImage({ page: 'course-detail', slug: 'graphic-design-creative-design' });
  assert.ok(crsImg.url.startsWith('https://as-creative-hub-website-main.vercel.app/assets/'));
});
