// Regenerates public/sitemap.xml, public/rss.xml and public/robots.txt from
// src/data/allTests.ts so every psychology test gets its own indexable URL.
// Runs before every build (see package.json) so the feeds never drift from
// the test catalog.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allTests } from '../src/data/allTests';

const SITE_URL = 'https://funny.noluga.com';
const SITE_TITLE = '전생 & 심리테스트';
const SITE_DESCRIPTION =
  '무의식 심층 상태, 현실 사회생활력(페르소나), 전생 맞추기, 연애 애착 유형, 내면의 빌런, 부자 DNA 등 흥미진진한 인기 심리테스트 모음';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const testUrl = (id: string): string => `${SITE_URL}/test/${id}`;

const buildSitemap = (): string => {
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    ...allTests.map(
      (test) =>
        `  <url>\n    <loc>${escapeXml(testUrl(test.id))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
};

const buildRss = (): string => {
  const now = new Date().toUTCString();

  const items = allTests.map((test) => {
    const description = test.description || test.subTitle;
    return `    <item>\n      <title>${escapeXml(test.title)}</title>\n      <link>${escapeXml(testUrl(test.id))}</link>\n      <guid isPermaLink="true">${escapeXml(testUrl(test.id))}</guid>\n      <description>${escapeXml(description)}</description>\n    </item>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>${escapeXml(SITE_TITLE)}</title>\n    <link>${SITE_URL}/</link>\n    <description>${escapeXml(SITE_DESCRIPTION)}</description>\n    <language>ko</language>\n    <lastBuildDate>${now}</lastBuildDate>\n${items.join('\n')}\n  </channel>\n</rss>\n`;
};

const buildRobots = (): string =>
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemap());
fs.writeFileSync(path.join(publicDir, 'rss.xml'), buildRss());
fs.writeFileSync(path.join(publicDir, 'robots.txt'), buildRobots());

console.log(`Generated sitemap.xml, rss.xml, robots.txt for ${allTests.length} tests.`);
