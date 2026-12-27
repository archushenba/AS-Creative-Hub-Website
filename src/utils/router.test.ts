import assert from 'node:assert/strict';
import test from 'node:test';
import { ABOUT_DROPDOWN_ITEMS } from './aboutNav';
import {
  AppRoute,
  buildContactPath,
  buildCoursePath,
  buildServicePath,
  getCanonicalUrl,
  getRouteDescription,
  getRouteTitle,
  parseRoute,
  routeToPath,
} from './router';

test('parseRoute resolves top-level public routes cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/home/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about'), { page: 'about' });
  assert.deepEqual(parseRoute('/about/admin'), { page: 'about-admin' });
  assert.deepEqual(parseRoute('/inspirations'), { page: 'inspirations' });
  assert.deepEqual(parseRoute('/inspiration/'), { page: 'inspirations' });
  assert.deepEqual(parseRoute('/leadership'), { page: 'leadership' });
  assert.deepEqual(parseRoute('/leadership-team/'), { page: 'leadership' });
  assert.deepEqual(parseRoute('/achievements'), { page: 'achievements' });
  assert.deepEqual(parseRoute('/achievements-milestones/'), { page: 'achievements' });
  assert.deepEqual(parseRoute('/courses'), { page: 'courses' });
  assert.deepEqual(parseRoute('/services/'), { page: 'services' });
  assert.deepEqual(parseRoute('/portfolio'), { page: 'portfolio' });
  assert.deepEqual(parseRoute('/verify'), { page: 'verify' });
  assert.deepEqual(parseRoute('/resources'), { page: 'resources' });
  assert.deepEqual(parseRoute('/contact'), { page: 'contact', subject: undefined });
});

test('parseRoute handles dynamic course and service detail slugs', () => {
  assert.deepEqual(parseRoute('/courses/graphic-design-creative-design'), {
    page: 'course-detail',
    slug: 'graphic-design-creative-design',
  });
  assert.deepEqual(parseRoute('/services/website-development/'), {
    page: 'service-detail',
    slug: 'website-development',
  });
  // Nested extra segments fall back safely to list pages
  assert.deepEqual(parseRoute('/courses/a/b'), { page: 'courses' });
  assert.deepEqual(parseRoute('/services/a/b'), { page: 'services' });
});

test('parseRoute extracts contact subject query parameter', () => {
  const route = parseRoute('/contact', '?subject=Academy%3A%2002.%20Graphic%20Design');
  assert.deepEqual(route, { page: 'contact', subject: 'Academy: 02. Graphic Design' });
});

test('parseRoute falls back to home on unknown paths', () => {
  assert.deepEqual(parseRoute('/unknown-page'), { page: 'home' });
});

test('routeToPath and path builders round-trip properly', () => {
  assert.equal(buildCoursePath('ai-emerging-technology'), '/courses/ai-emerging-technology');
  assert.equal(buildServicePath('3d-digital-art'), '/services/3d-digital-art');
  assert.equal(buildContactPath('Branding & Identity'), '/contact?subject=Branding%20%26%20Identity');
  assert.equal(buildContactPath(), '/contact');
  assert.equal(routeToPath({ page: 'course-detail', slug: 'web-design-development' }), '/courses/web-design-development');
  assert.equal(routeToPath({ page: 'service-detail', slug: 'ai-creations' }), '/services/ai-creations');
  assert.equal(routeToPath({ page: 'contact', subject: 'Video Editing' }), '/contact?subject=Video%20Editing');
});

test('parseRoute handles resource module routes cleanly', () => {
  assert.deepEqual(parseRoute('/resources/premium'), { page: 'resources-premium' });
  assert.deepEqual(parseRoute('/resources/student/'), { page: 'resources-student' });
  assert.deepEqual(parseRoute('/resources/admin'), { page: 'resources-admin' });
  assert.deepEqual(parseRoute('/resources/item/res_123'), {
    page: 'resource-detail',
    id: 'res_123',
  });
  assert.deepEqual(parseRoute('/resources/item/a/b'), { page: 'resources' });
  assert.equal(routeToPath({ page: 'resource-detail', id: 'res_123' }), '/resources/item/res_123');
});

test('getRouteTitle returns descriptive titles for every route type', () => {
  assert.match(getRouteTitle({ page: 'home' }), /AS Creative Hub/);
  assert.match(getRouteTitle({ page: 'inspirations' }), /Our Inspirations/);
  assert.match(getRouteTitle({ page: 'leadership' }), /Leadership & Team/);
  assert.match(getRouteTitle({ page: 'achievements' }), /Achievements & Milestones/);
  assert.match(getRouteTitle({ page: 'courses' }), /Courses/);
  assert.match(getRouteTitle({ page: 'services' }), /Services/);
  assert.match(getRouteTitle({ page: 'verify' }), /Verify Certificate/);
  assert.match(getRouteTitle({ page: 'resources-premium' }), /Premium Creative Resources/);
  assert.match(getRouteTitle({ page: 'resources-student' }), /Student Course Materials/);
});

test('ABOUT_DROPDOWN_ITEMS contains all 17 exact items in exact order', () => {
  assert.deepEqual(
    ABOUT_DROPDOWN_ITEMS.map((item) => item.label),
    [
      'About AS Creative Hub',
      'Our Inspiration',
      'Leadership & Team',
      'Achievements & Milestones',
      'Our History',
      'Our Story',
      'Mission & Vision',
      'Philosophy',
      'Core Values',
      'Why Choose Us',
      'Objectives',
      'What Makes Us Different',
      'Our Approach',
      'Future Goals',
      'Our Commitment',
      'Our Contact & Community',
      'Client & Learner Voices',
    ],
  );
  assert.equal(ABOUT_DROPDOWN_ITEMS.filter((i) => i.kind === 'route').length, 3);
  assert.equal(ABOUT_DROPDOWN_ITEMS.filter((i) => i.kind === 'anchor').length, 14);
  assert.equal(routeToPath({ page: 'leadership' }), '/leadership');
  assert.equal(routeToPath({ page: 'achievements' }), '/achievements');
  assert.equal(routeToPath({ page: 'about-admin' }), '/about/admin');
});

test('getRouteDescription returns non-empty branded descriptions for About routes', () => {
  assert.match(getRouteDescription({ page: 'about' }), /Kovilpatti/);
  assert.match(getRouteDescription({ page: 'leadership' }), /Archana Shenbagavalli M/);
  assert.match(getRouteDescription({ page: 'achievements' }), /2026/);
  assert.match(getRouteDescription({ page: 'inspirations' }), /AS Creative Hub/);
});

test('public routes have unique SEO titles, unique descriptions, and clean canonical URLs', () => {
  assert.equal(
    getRouteTitle({ page: 'home' }),
    'AS Creative Hub – Digital Services & Professional Courses',
  );
  const homeDesc = getRouteDescription({ page: 'home' });
  for (const kw of [
    'AS Creative Hub',
    'Kovilpatti',
    'Tamil Nadu',
    'Digital Services',
    'Graphic Design',
    'Web Development',
    'Video Editing',
    'Professional Courses',
    'Skill Development',
  ]) {
    assert.ok(homeDesc.includes(kw), `Expected homepage meta description to include "${kw}"`);
  }

  const publicRoutes: AppRoute[] = [
    { page: 'home' },
    { page: 'about' },
    { page: 'inspirations' },
    { page: 'leadership' },
    { page: 'achievements' },
    { page: 'courses' },
    { page: 'course-detail', slug: 'graphic-design-creative-design' },
    { page: 'services' },
    { page: 'service-detail', slug: 'website-development' },
    { page: 'portfolio' },
    { page: 'verify' },
    { page: 'resources' },
    { page: 'resources-premium' },
    { page: 'resources-student' },
    { page: 'contact' },
  ];

  const titles = publicRoutes.map((r) => getRouteTitle(r));
  const descs = publicRoutes.map((r) => getRouteDescription(r));
  assert.equal(new Set(titles).size, publicRoutes.length, 'Every public route title must be unique');
  assert.equal(new Set(descs).size, publicRoutes.length, 'Every public route description must be unique');

  assert.match(getRouteTitle({ page: 'contact' }), /Contact AS Creative Hub/);
  assert.match(getRouteDescription({ page: 'contact' }), /Kovilpatti/);
  assert.equal(
    getCanonicalUrl({ page: 'contact', subject: 'Video Editing' }),
    'https://as-creative-hub.ai.studio/contact',
  );
  assert.equal(getCanonicalUrl({ page: 'home' }), 'https://as-creative-hub.ai.studio/');
});
