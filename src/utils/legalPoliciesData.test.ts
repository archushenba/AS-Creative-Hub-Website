import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_LEGAL_POLICIES,
  LEGAL_BUSINESS_INFO,
  LEGAL_POLICY_EFFECTIVE_DATE,
  LEGAL_POLICY_LAST_UPDATED,
  LEGAL_POLICY_LINKS,
  PAYMENT_POLICY,
  PRIVACY_POLICY,
  REFUND_AND_CANCELLATION_POLICY,
  SERVICE_DELIVERY_POLICY,
  TERMS_AND_CONDITIONS,
} from './legalPoliciesData';
import { getCanonicalUrl, getRouteDescription, getRouteTitle, parseRoute, routeToPath } from './router';
import { buildRouteJsonLd, getRouteRobots } from './seoCatalog';

test('all five legal policies exist with consistent dates, unique SEO titles, and unique descriptions', () => {
  assert.equal(ALL_LEGAL_POLICIES.length, 5);
  assert.equal(LEGAL_POLICY_LINKS.length, 5);
  assert.equal(LEGAL_POLICY_LAST_UPDATED, 'December 28, 2026');
  assert.equal(LEGAL_POLICY_EFFECTIVE_DATE, 'December 28, 2026');

  const expectedTitles = [
    'AS Creative Hub | Privacy Policy',
    'AS Creative Hub | Terms & Conditions',
    'AS Creative Hub | Payment Policy',
    'AS Creative Hub | Refund & Cancellation Policy',
    'AS Creative Hub | Service Delivery Policy',
  ];

  assert.deepEqual(
    ALL_LEGAL_POLICIES.map((p) => p.seoTitle),
    expectedTitles,
  );
  assert.equal(new Set(ALL_LEGAL_POLICIES.map((p) => p.seoTitle)).size, 5);
  assert.equal(new Set(ALL_LEGAL_POLICIES.map((p) => p.metaDescription)).size, 5);
  assert.equal(new Set(ALL_LEGAL_POLICIES.map((p) => p.path)).size, 5);

  for (const policy of ALL_LEGAL_POLICIES) {
    assert.equal(policy.lastUpdated, 'December 28, 2026');
    assert.equal(policy.effectiveDate, 'December 28, 2026');
    assert.ok(policy.metaDescription.length >= 100 && policy.metaDescription.length <= 165);
    assert.ok(policy.confirmationItems.length >= 1);
  }
});

test('all five legal policies include the required sections and dual-division separation', () => {
  assert.equal(PRIVACY_POLICY.sections?.length, 12);
  assert.equal(TERMS_AND_CONDITIONS.parts?.length, 2);
  assert.equal(TERMS_AND_CONDITIONS.parts?.[0].sections.length, 12);
  assert.equal(TERMS_AND_CONDITIONS.parts?.[1].sections.length, 11);
  assert.equal(PAYMENT_POLICY.sections?.length, 14);
  assert.equal(REFUND_AND_CANCELLATION_POLICY.parts?.length, 2);
  assert.equal(REFUND_AND_CANCELLATION_POLICY.parts?.[0].sections.length, 10);
  assert.equal(REFUND_AND_CANCELLATION_POLICY.parts?.[1].sections.length, 8);
  assert.equal(SERVICE_DELIVERY_POLICY.parts?.length, 2);
  assert.equal(SERVICE_DELIVERY_POLICY.parts?.[0].sections.length, 12);
  assert.equal(SERVICE_DELIVERY_POLICY.parts?.[1].sections.length, 10);

  const privacyText = JSON.stringify(PRIVACY_POLICY);
  assert.ok(privacyText.includes('Name'));
  assert.ok(privacyText.includes('Email Address'));
  assert.ok(privacyText.includes('Phone Number'));
  assert.ok(privacyText.includes('Digital Personal Data Protection Act, 2023'));

  const paymentText = JSON.stringify(PAYMENT_POLICY);
  assert.ok(paymentText.includes('UPI'));
  assert.ok(paymentText.includes('Google Pay'));
  assert.ok(paymentText.includes('PhonePe'));
  assert.ok(paymentText.includes('Bank Transfer'));

  const deliveryText = JSON.stringify(SERVICE_DELIVERY_POLICY);
  assert.ok(deliveryText.includes('PNG'));
  assert.ok(deliveryText.includes('JPG'));
  assert.ok(deliveryText.includes('PDF'));
});

test('legal policies use only verified business details and contain no invented account or tax IDs', () => {
  assert.equal(LEGAL_BUSINESS_INFO.name, 'AS Creative Hub');
  assert.equal(LEGAL_BUSINESS_INFO.location, 'Kovilpatti, Tamil Nadu, India');
  assert.equal(LEGAL_BUSINESS_INFO.email, 'ascreativehub88@gmail.com');
  assert.equal(LEGAL_BUSINESS_INFO.phone, '8072068427');
  assert.equal(LEGAL_BUSINESS_INFO.website, 'https://as-creative-hub.ai.studio/');

  const allText = JSON.stringify(ALL_LEGAL_POLICIES);
  assert.equal(/@okaxis|@ybl|@ibl|@paytm/i.test(allText), false, 'Must not contain invented UPI IDs');
  assert.equal(/\b[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]\b/.test(allText), false, 'Must not contain invented GSTIN');
  assert.equal(/\bIFSC\s*[:=]\s*[A-Z]{4}0[A-Z0-9]{6}\b/i.test(allText), false, 'Must not contain invented IFSC');
});

test('legal policy routes, cross-links, SEO helpers, robots, and JSON-LD resolve cleanly', () => {
  const validPaths = new Set(LEGAL_POLICY_LINKS.map((l) => l.href));

  for (const policy of ALL_LEGAL_POLICIES) {
    const parsed = parseRoute(policy.path);
    assert.equal(parsed.page, policy.slug);
    assert.equal(parseRoute(`${policy.path}/`).page, policy.slug);
    assert.equal(routeToPath(parsed), policy.path);
    assert.equal(getRouteTitle(parsed), policy.seoTitle);
    assert.equal(getRouteDescription(parsed), policy.metaDescription);
    assert.equal(getCanonicalUrl(parsed), `https://as-creative-hub.ai.studio${policy.path}`);
    assert.equal(getRouteRobots(parsed), 'index, follow');

    const ld = buildRouteJsonLd(parsed);
    assert.ok(ld, `Missing JSON-LD for ${policy.path}`);
    const graph = ld['@graph'] as Array<Record<string, unknown>>;
    assert.ok(graph.some((n) => n['@type'] === 'BreadcrumbList'));
    const webPage = graph.find((n) => n['@type'] === 'WebPage');
    assert.ok(webPage, `Missing WebPage node for ${policy.path}`);
    assert.equal(webPage.dateModified, '2026-12-28');

    for (const cross of policy.crossLinks) {
      assert.ok(validPaths.has(cross.href), `Invalid cross-link target: ${cross.href}`);
      assert.notEqual(cross.href, policy.path, `Policy must not cross-link to itself: ${policy.path}`);
    }
  }
});
