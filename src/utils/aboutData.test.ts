import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_ABOUT_SECTIONS,
  DEFAULT_MILESTONES,
  DEFAULT_TEAM_MEMBERS,
  getInitials,
  mergeAboutSections,
} from './aboutData';
import { ABOUT_DROPDOWN_ITEMS } from './aboutNav';

test('DEFAULT_ABOUT_SECTIONS matches all 17 items from ABOUT_DROPDOWN_ITEMS in exact order', () => {
  const dropdownIds = ABOUT_DROPDOWN_ITEMS.map((item) => item.id);
  const sectionIds = DEFAULT_ABOUT_SECTIONS.map((s) => s.id);
  assert.deepEqual(sectionIds, dropdownIds);
  assert.equal(DEFAULT_ABOUT_SECTIONS.length, 17);
  assert.equal(ABOUT_DROPDOWN_ITEMS.filter((item) => item.kind === 'anchor').length, 14);
  assert.equal(ABOUT_DROPDOWN_ITEMS.filter((item) => item.kind === 'route').length, 3);
  assert.equal(DEFAULT_ABOUT_SECTIONS[15].id, 'contact-community');
  assert.equal(DEFAULT_ABOUT_SECTIONS[15].order, 16);
  assert.equal(DEFAULT_ABOUT_SECTIONS[16].id, 'client-learner-voices');
  assert.equal(DEFAULT_ABOUT_SECTIONS[16].order, 17);
});

test('Our Story excludes mentor names and AS acronym definition', () => {
  const story = DEFAULT_ABOUT_SECTIONS.find((s) => s.id === 'our-story');
  assert.ok(story);
  const combined = `${story.body} ${(story.subheadings ?? []).map((h) => `${h.heading} ${h.body}`).join(' ')}`;
  assert.doesNotMatch(combined, /Mani Annadurai/i);
  assert.doesNotMatch(combined, /Shenbagavalli/i);
  assert.doesNotMatch(combined, /stands for/i);
});

test('Future Goals is explicitly labeled as Aspirations', () => {
  const goals = DEFAULT_ABOUT_SECTIONS.find((s) => s.id === 'future-goals');
  assert.ok(goals);
  assert.equal(goals.badge, 'Aspirations');
});

test('DEFAULT_TEAM_MEMBERS starts with Founder Archana Shenbagavalli M. only', () => {
  assert.equal(DEFAULT_TEAM_MEMBERS.length, 1);
  assert.equal(DEFAULT_TEAM_MEMBERS[0].name, 'Archana Shenbagavalli M.');
  assert.equal(DEFAULT_TEAM_MEMBERS[0].role, 'Founder – AS Creative Hub');
  assert.equal(DEFAULT_TEAM_MEMBERS[0].isFounder, true);
});

test('DEFAULT_MILESTONES covers current (3), ongoing (4), and upcoming (5) groups', () => {
  const current = DEFAULT_MILESTONES.filter((m) => m.group === 'current');
  const ongoing = DEFAULT_MILESTONES.filter((m) => m.group === 'ongoing');
  const upcoming = DEFAULT_MILESTONES.filter((m) => m.group === 'upcoming');
  assert.equal(current.length, 3);
  assert.equal(current[2].status, 'in progress');
  assert.equal(ongoing.length, 4);
  assert.ok(ongoing.every((m) => m.status === 'in progress'));
  assert.equal(upcoming.length, 5);
  assert.ok(upcoming.every((m) => m.status === 'planned'));
});

test('mergeAboutSections applies Firestore overrides cleanly without losing defaults', () => {
  const merged = mergeAboutSections(DEFAULT_ABOUT_SECTIONS, [
    { id: 'core-values', body: 'Integrity and Creativity', published: true },
  ]);
  assert.equal(merged.find((s) => s.id === 'core-values')?.body, 'Integrity and Creativity');
  assert.equal(merged.find((s) => s.id === 'our-history')?.title, 'Our History');
});

test('getInitials generates clean 2-letter uppercase initials', () => {
  assert.equal(getInitials('Archana Shenbagavalli M'), 'AM');
  assert.equal(getInitials('Creative'), 'CR');
  assert.equal(getInitials(''), 'AS');
});
