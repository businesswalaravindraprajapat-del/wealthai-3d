import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_URL = 'https://businesswalaravindraprajapat-del.github.io/wealthai-3d';
const POSTS_PATH = path.join(ROOT, 'src/data/posts.json');
const PUBLIC_DIR = path.join(ROOT, 'public');

function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

async function main() {
  const posts = JSON.parse(await fs.readFile(POSTS_PATH, 'utf8'));
  const today = new Date().toISOString().slice(0, 10);
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  const staticUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${SITE_URL}/#/partner`, priority: '0.85', changefreq: 'weekly' },
    { loc: `${SITE_URL}/#/studio`, priority: '0.7', changefreq: 'weekly' },
    { loc: `${SITE_URL}/#/about`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${SITE_URL}/#/legal`, priority: '0.5', changefreq: 'monthly' }
  ];
  const postUrls = posts.map((p) => ({
    loc: `${SITE_URL}/#/guide/${p.slug}`,
    lastmod: p.publishedAt || today,
    priority: '0.9',
    changefreq: 'weekly'
  }));

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...staticUrls, ...postUrls]
    .map((u) => `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${u.lastmod || today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap, 'utf8');

  const rssItems = posts.slice(0, 25).map((p) => `    <item>\n      <title>${esc(`${p.titleEn} | ${p.titleHi}`)}</title>\n      <link>${esc(`${SITE_URL}/#/guide/${p.slug}`)}</link>\n      <guid isPermaLink="false">${esc(p.slug)}</guid>\n      <pubDate>${new Date(`${p.publishedAt || today}T07:00:00Z`).toUTCString()}</pubDate>\n      <category>${esc(p.category)}</category>\n      <description>${esc(`${p.excerptEn} — ${p.excerptHi}`)}</description>\n    </item>`).join('\n');
  const feed = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>WealthAI 3D — Money, SIP Investing &amp; AI Automation</title>\n    <link>${SITE_URL}/</link>\n    <description>Daily interactive 3D personal finance and AI guides in easy Hindi &amp; English.</description>\n    <language>en-IN</language>\n    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${rssItems}\n  </channel>\n</rss>\n`;
  await fs.writeFile(path.join(PUBLIC_DIR, 'feed.xml'), feed, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, 'utf8');

  const adsPath = path.join(PUBLIC_DIR, 'ads.txt');
  try { await fs.access(adsPath); } catch {
    await fs.writeFile(adsPath, '# WealthAI 3D ads.txt\n# After Google AdSense approval, uncomment and add your real Publisher ID:\n# google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n', 'utf8');
  }
  console.log(`Generated WealthAI SEO: sitemap.xml (${staticUrls.length + postUrls.length} URLs), feed.xml (${Math.min(25, posts.length)} items)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
