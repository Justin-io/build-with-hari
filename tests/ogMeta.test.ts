import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_SITE_ORIGIN,
  resolveRequestOrigin,
  rewriteHtmlOrigin,
} from '../src/server/ogMeta';

test('public/og-offer-preview.jpg is a valid baseline JPEG strictly under WhatsApp 300KB limit', () => {
  const imgPath = path.resolve(process.cwd(), 'public/og-offer-preview.jpg');
  assert.ok(fs.existsSync(imgPath), 'Expected public/og-offer-preview.jpg to exist');

  const stat = fs.statSync(imgPath);
  assert.ok(stat.size > 10_000, 'Image should not be empty or truncated');
  assert.ok(
    stat.size < 300 * 1024,
    `WhatsApp drops OG images over 300KB; got ${Math.round(stat.size / 1024)}KB`
  );

  // Verify JPEG magic header (FF D8 FF)
  const buf = fs.readFileSync(imgPath);
  assert.equal(buf[0], 0xff);
  assert.equal(buf[1], 0xd8);
  assert.equal(buf[2], 0xff);
});

test('index.html places WhatsApp OpenGraph image tags within the first 4KB of head', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  const first4Kb = html.slice(0, 4096);

  assert.ok(first4Kb.includes('property="og:image"'));
  assert.ok(first4Kb.includes('property="og:image:secure_url"'));
  assert.ok(first4Kb.includes('property="og:image:type" content="image/jpeg"'));
  assert.ok(first4Kb.includes('property="og:image:width" content="1200"'));
  assert.ok(first4Kb.includes('property="og:image:height" content="900"'));
  assert.ok(first4Kb.includes('itemprop="image"'));
  assert.ok(first4Kb.includes('/og-offer-preview.jpg?v=2'));
});

test('resolveRequestOrigin handles Cloud Run proxy headers and rewriteHtmlOrigin updates OG tags', () => {
  const cloudRunOrigin = resolveRequestOrigin({
    protocol: 'http',
    headers: {
      'x-forwarded-proto': 'https',
      'x-forwarded-host': 'ais-pre-2gw7tohcptwfacdtfk6kwn-330599699264.asia-east1.run.app',
    },
  });
  assert.equal(
    cloudRunOrigin,
    'https://ais-pre-2gw7tohcptwfacdtfk6kwn-330599699264.asia-east1.run.app'
  );

  const sampleHtml = `<meta property="og:image" content="${DEFAULT_SITE_ORIGIN}/og-offer-preview.jpg?v=2" />`;
  const rewritten = rewriteHtmlOrigin(sampleHtml, cloudRunOrigin);
  assert.equal(
    rewritten,
    '<meta property="og:image" content="https://ais-pre-2gw7tohcptwfacdtfk6kwn-330599699264.asia-east1.run.app/og-offer-preview.jpg?v=2" />'
  );
});
