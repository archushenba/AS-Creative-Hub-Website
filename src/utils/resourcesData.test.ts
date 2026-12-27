import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canAccessResource,
  computeCourseProgress,
  filterResources,
  formatBytes,
  getVideoEmbedUrl,
  isValidHttpsOrRelativeUrl,
  mergeResourceCategories,
  PREMIUM_RESOURCE_CATEGORIES,
  ResourceItemRecord,
  STUDENT_RESOURCE_CATEGORIES,
  validateResourceUploadFile,
} from './resourcesData';

const SAMPLE_ITEMS: ResourceItemRecord[] = [
  {
    id: 'res_1',
    title: 'Brand Identity Master Playbook',
    description: 'Comprehensive typography and grid guide for brand designers.',
    section: 'premium',
    category: 'Premium E-Books',
    fileFormat: 'PDF',
    fileSize: '14.2 MB',
    published: true,
    featured: true,
    downloadCount: 42,
    publishedDate: '2026-12-10',
  },
  {
    id: 'res_2',
    title: 'Photoshop Retouching Practice Pack',
    description: 'Hands-on student assets for graphic design assignments.',
    section: 'student',
    category: 'Assignment Materials',
    courseId: 'graphic-design-creative-design',
    courseTitle: 'Graphic Design & Creative Design',
    fileFormat: 'ZIP',
    fileSize: '86 MB',
    published: true,
    featured: false,
    downloadCount: 19,
    publishedDate: '2026-12-15',
  },
  {
    id: 'res_3',
    title: 'React Routing Recorded Lecture',
    description: 'Recorded walkthrough of SPA routing patterns.',
    section: 'student',
    category: 'Recorded Class Videos',
    courseId: 'web-design-development',
    courseTitle: 'Web Design & Development',
    fileFormat: 'VIDEO',
    fileSize: 'Streaming',
    published: true,
    featured: true,
    downloadCount: 65,
    publishedDate: '2026-12-18',
  },
];

test('defines all 12 official Premium and 12 official Student categories', () => {
  assert.equal(PREMIUM_RESOURCE_CATEGORIES.length, 12);
  assert.equal(STUDENT_RESOURCE_CATEGORIES.length, 12);
  assert.ok(PREMIUM_RESOURCE_CATEGORIES.includes('AI Prompt Collections'));
  assert.ok(STUDENT_RESOURCE_CATEGORIES.includes('Course Completion Guides'));
});

test('mergeResourceCategories appends custom categories without duplicates', () => {
  const merged = mergeResourceCategories('premium', [
    { id: 'c1', name: 'Premium E-Books', section: 'premium' },
    { id: 'c2', name: 'Motion Presets', section: 'premium' },
    { id: 'c3', name: 'Student Only Extra', section: 'student' },
  ]);
  assert.equal(merged.length, 13);
  assert.ok(merged.includes('Motion Presets'));
  assert.ok(!merged.includes('Student Only Extra'));
});

test('validateResourceUploadFile enforces allowed extensions, MIME types, and 25MB cap', () => {
  assert.deepEqual(
    validateResourceUploadFile({ name: 'guide.pdf', size: 1024, type: 'application/pdf' }),
    { ok: true, inferredFormat: 'PDF' },
  );
  assert.deepEqual(
    validateResourceUploadFile({ name: 'assets.zip', size: 2048, type: 'application/zip' }),
    { ok: true, inferredFormat: 'ZIP' },
  );
  assert.equal(
    validateResourceUploadFile({ name: 'script.exe', size: 100, type: 'application/octet-stream' }).ok,
    false,
  );
  assert.equal(
    validateResourceUploadFile({ name: 'huge.pdf', size: 30 * 1024 * 1024, type: 'application/pdf' }).ok,
    false,
  );
  assert.equal(
    validateResourceUploadFile({ name: 'empty.pdf', size: 0, type: 'application/pdf' }).ok,
    false,
  );
});

test('isValidHttpsOrRelativeUrl blocks javascript, data, and protocol-relative URLs', () => {
  assert.equal(isValidHttpsOrRelativeUrl('https://example.com/file.pdf'), true);
  assert.equal(isValidHttpsOrRelativeUrl('/assets/guide.pdf'), true);
  assert.equal(isValidHttpsOrRelativeUrl('http://example.com/insecure.pdf'), false);
  assert.equal(isValidHttpsOrRelativeUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpsOrRelativeUrl('data:text/html,<script>'), false);
  assert.equal(isValidHttpsOrRelativeUrl('//evil.com/file.pdf'), false);
});

test('getVideoEmbedUrl converts safe YouTube and Vimeo links', () => {
  assert.equal(
    getVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  );
  assert.equal(
    getVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
  );
  assert.equal(
    getVideoEmbedUrl('https://vimeo.com/123456789'),
    'https://player.vimeo.com/video/123456789',
  );
  assert.equal(getVideoEmbedUrl('http://youtube.com/watch?v=dQw4w9WgXcQ'), null);
});

test('filterResources filters by section, course, format, search, bookmarks, and sort', () => {
  assert.equal(filterResources(SAMPLE_ITEMS, { section: 'premium' }).length, 1);
  assert.equal(
    filterResources(SAMPLE_ITEMS, {
      section: 'student',
      courseId: 'web-design-development',
    })[0].id,
    'res_3',
  );
  assert.equal(
    filterResources(SAMPLE_ITEMS, {
      search: 'retouching',
    })[0].id,
    'res_2',
  );
  assert.equal(
    filterResources(SAMPLE_ITEMS, {
      bookmarkedOnly: true,
      bookmarkedIds: new Set(['res_1']),
    })[0].id,
    'res_1',
  );
  assert.equal(filterResources(SAMPLE_ITEMS, { sort: 'popular' })[0].id, 'res_3');
});

test('canAccessResource enforces admin, premium membership, and course enrollment checks', () => {
  const premium = SAMPLE_ITEMS[0];
  const studentCourse = SAMPLE_ITEMS[1];

  assert.equal(
    canAccessResource(premium, {
      isAdmin: true,
      hasActivePremium: false,
      studentAccessStatus: 'none',
      enrolledCourseIds: [],
    }).allowed,
    true,
  );
  assert.equal(
    canAccessResource(premium, {
      isAdmin: false,
      hasActivePremium: false,
      studentAccessStatus: 'active',
      enrolledCourseIds: ['graphic-design-creative-design'],
    }).allowed,
    false,
  );
  assert.equal(
    canAccessResource(premium, {
      isAdmin: false,
      hasActivePremium: true,
      studentAccessStatus: 'none',
      enrolledCourseIds: [],
    }).allowed,
    true,
  );
  assert.equal(
    canAccessResource(studentCourse, {
      isAdmin: false,
      hasActivePremium: true,
      studentAccessStatus: 'active',
      enrolledCourseIds: ['web-design-development'],
    }).allowed,
    false,
  );
  assert.equal(
    canAccessResource(studentCourse, {
      isAdmin: false,
      hasActivePremium: false,
      studentAccessStatus: 'active',
      enrolledCourseIds: ['graphic-design-creative-design'],
    }).allowed,
    true,
  );
});

test('computeCourseProgress and formatBytes produce accurate summaries', () => {
  assert.deepEqual(computeCourseProgress(SAMPLE_ITEMS.slice(1), new Set(['res_2'])), {
    completed: 1,
    total: 2,
    percent: 50,
  });
  assert.deepEqual(computeCourseProgress([], new Set()), { completed: 0, total: 0, percent: 0 });
  assert.equal(formatBytes(1536), '1.5 KB');
  assert.equal(formatBytes(2 * 1024 * 1024), '2.0 MB');
});
