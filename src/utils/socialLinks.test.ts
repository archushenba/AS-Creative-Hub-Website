import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildOrganizationJsonLd,
  buildVerifiedSameAs,
  isValidOptionalHttpsUrl,
  normalizeSocialUrl,
  resolveSocialLinks,
} from './socialLinks';

test('normalizeSocialUrl accepts valid HTTPS URLs and rejects unsafe or malformed strings', () => {
  assert.equal(
    normalizeSocialUrl('  https://www.youtube.com/@ASCreativeHub-s7k  '),
    'https://www.youtube.com/@ASCreativeHub-s7k',
  );
  assert.equal(normalizeSocialUrl('http://example.com/profile'), '');
  assert.equal(normalizeSocialUrl('javascript:alert(1)'), '');
  assert.equal(normalizeSocialUrl('data:text/html,hi'), '');
  assert.equal(normalizeSocialUrl('/relative/path'), '');
  assert.equal(normalizeSocialUrl('not-a-url'), '');
  assert.equal(normalizeSocialUrl('   '), '');
});

test('isValidOptionalHttpsUrl allows blank values or valid HTTPS URLs only', () => {
  assert.equal(isValidOptionalHttpsUrl(''), true);
  assert.equal(isValidOptionalHttpsUrl('   '), true);
  assert.equal(isValidOptionalHttpsUrl('https://www.instagram.com/as_creative_hub88'), true);
  assert.equal(isValidOptionalHttpsUrl('http://instagram.com/test'), false);
  assert.equal(isValidOptionalHttpsUrl('javascript:void(0)'), false);
});

test('resolveSocialLinks returns verified defaults in Instagram, YouTube, Facebook, LinkedIn order', () => {
  const links = resolveSocialLinks(null);
  assert.deepEqual(
    links.map((l) => l.id),
    ['instagram', 'youtube', 'facebook', 'linkedin'],
  );
  assert.ok(links.every((l) => l.url.startsWith('https://')));
});

test('resolveSocialLinks omits platforms explicitly cleared or invalid in CMS settings', () => {
  const links = resolveSocialLinks({
    instagramUrl: '',
    youtubeUrl: 'http://insecure.example.com/yt',
    facebookUrl: 'https://www.facebook.com/share/1FsJNuVQ19/',
    linkedinUrl: 'https://www.linkedin.com/in/as-creative-hub-322957441',
  });
  assert.deepEqual(
    links.map((l) => l.id),
    ['facebook', 'linkedin'],
  );
});

test('buildVerifiedSameAs and buildOrganizationJsonLd include only valid HTTPS profile URLs', () => {
  const sameAs = buildVerifiedSameAs({
    instagramUrl: '',
    youtubeUrl: 'https://www.youtube.com/@ASCreativeHub-s7k',
    facebookUrl: 'javascript:alert(1)',
    linkedinUrl: '',
  });
  assert.ok(sameAs.includes('https://www.youtube.com/@ASCreativeHub-s7k'));
  assert.ok(!sameAs.some((u) => u.includes('javascript:') || u.includes('instagram.com')));

  const schema = buildOrganizationJsonLd({
    brandName: 'AS Creative Hub',
    instagramUrl: 'https://www.instagram.com/as_creative_hub88',
    youtubeUrl: '',
    facebookUrl: '',
    linkedinUrl: '',
  });
  const org = schema['@graph'][0] as Record<string, unknown>;
  assert.equal(org['@type'], 'Organization');
  assert.equal(org.name, 'AS Creative Hub');
  assert.equal(org.url, 'https://as-creative-hub.ai.studio/');
  assert.equal(org.foundingDate, '2026');
  assert.equal(org.slogan, 'Learn • Create • Grow');
  assert.equal(
    org.alternateName,
    'AS Creative Hub – Digital Services & Professional Skill Development Academy',
  );
  assert.equal(
    org.description,
    'AS Creative Hub in Kovilpatti offers digital services, graphic design, web development, video editing, AI solutions and professional online skill development courses.',
  );
  const catalog = org.hasOfferCatalog as { itemListElement: { name: string }[] };
  assert.deepEqual(
    catalog.itemListElement.map((e) => e.name),
    ['Digital Services', 'Professional Courses & Skill Development'],
  );
  assert.ok(Array.isArray(org.sameAs));
  assert.ok((org.sameAs as string[]).every((u) => u.startsWith('https://')));

  const website = schema['@graph'].find(
    (node) => (node as Record<string, unknown>)['@type'] === 'WebSite',
  ) as Record<string, unknown> | undefined;
  assert.ok(website, 'Expected WebSite schema node in @graph');
  assert.equal(website.name, 'AS Creative Hub');
  assert.equal(website.url, 'https://as-creative-hub.ai.studio/');
});
