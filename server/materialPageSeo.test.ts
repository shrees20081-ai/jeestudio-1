import assert from 'node:assert/strict';
import test from 'node:test';
import { JEE_MATERIALS } from '../src/data/jeeMaterialsData.ts';
import {
  buildDynamicSitemapXml,
  injectMaterialPageSeoHtml,
} from './materialPageSeo.ts';

test('buildDynamicSitemapXml includes home, electrostatics guide, static pages, and all materials', () => {
  const xml = buildDynamicSitemapXml(
    'https://jeestudio.onrender.com',
    JEE_MATERIALS.map((m) => ({ slug: m.slug })),
  );

  assert.match(xml, /<loc>https:\/\/jeestudio\.onrender\.com\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/jeestudio\.onrender\.com\/physics\/electrostatics-jee-notes<\/loc>/);
  assert.match(xml, /<loc>https:\/\/jeestudio\.onrender\.com\/materials\/jee-main-2026-january-shift-solved-pyq-pdf<\/loc>/);
  assert.match(xml, /<loc>https:\/\/jeestudio\.onrender\.com\/materials\/calculus-matrices-probability-jee-notes<\/loc>/);
  assert.match(xml, /<loc>https:\/\/jeestudio\.onrender\.com\/about<\/loc>/);
});

test('injectMaterialPageSeoHtml rewrites title, description, canonical, and Schema.org FAQPage + LearningResource', () => {
  const sampleHtml = `<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Default</title><meta name="description" content="Old desc" /><meta property="og:type" content="website" /><meta property="og:title" content="Old" /><meta property="og:description" content="Old" /><meta name="twitter:title" content="Old" /><meta name="twitter:description" content="Old" /><script id="jeestudio-schema-graph" type="application/ld+json">{}</script></head><body></body></html>`;
  const target = JEE_MATERIALS.find((m) => m.slug === 'jee-main-2026-january-shift-solved-pyq-pdf');
  assert.ok(target);

  const injected = injectMaterialPageSeoHtml(sampleHtml, 'https://jeestudio.onrender.com', target);
  assert.match(injected, /<title>JEE Main 2026 January Session Shift 1/);
  assert.match(
    injected,
    /<link rel="canonical" href="https:\/\/jeestudio\.onrender\.com\/materials\/jee-main-2026-january-shift-solved-pyq-pdf" \/>/,
  );
  assert.match(injected, /"@type":"LearningResource"/);
  assert.match(injected, /"@type":"FAQPage"/);
  assert.match(injected, /"@type":"Dataset"/);
});
