import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const POSTS_PATH = path.join(ROOT, 'src/data/posts.json');
const QUEUE_PATH = path.join(ROOT, 'src/data/upcoming_queue.json');
const VALID_MODELS = ['compound', 'sip_race', 'inflation', 'portfolio', 'ai_funnel', 'debt'];
const VALID_CATS = ['investing', 'ai_income', 'money_smart'];

function todayISO() { return new Date().toISOString().slice(0, 10); }

async function generateWithGemini(existingTitles) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const prompt = `Create 1 brand-new unique educational blog post for WealthAI 3D (India personal finance, investing, SIP, tax, or AI automation income) in BOTH simple English and easy Hindi (Devanagari).
Avoid duplicating: ${existingTitles.slice(0, 20).join(' | ')}.
Use modelType from: ${VALID_MODELS.join(', ')}. Use category from: ${VALID_CATS.join(', ')}.
Add a brief educational disclaimer (not SEBI investment advice). Return STRICT valid JSON only matching:
{"slug":"...","category":"investing","modelType":"compound","modelConfig":{"primaryColor":"#10b981","accentColor":"#f59e0b"},"readMinutes":5,"titleEn":"...","titleHi":"...","subtitleEn":"...","subtitleHi":"...","excerptEn":"...","excerptHi":"...","analogyEn":"...","analogyHi":"...","sections":[{"headingEn":"1. ...","headingHi":"1. ...","bodyEn":"...","bodyHi":"..."}],"steps":[{"titleEn":"...","titleHi":"...","descEn":"...","descHi":"...","paramA":0.6}],"takeawaysEn":["..."],"takeawaysHi":["..."],"quiz":{"questionEn":"...","questionHi":"...","optionsEn":["A","B","C","D"],"optionsHi":["क","ख","ग","घ"],"correctIndex":0,"explainEn":"...","explainHi":"..."}}`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0.85 } })
  });
  if (!res.ok) return null;
  const data = await res.json();
  const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!txt) return null;
  const parsed = JSON.parse(txt.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim());
  if (!parsed?.titleEn || !parsed?.titleHi || !parsed?.slug) return null;
  if (!VALID_MODELS.includes(parsed.modelType)) parsed.modelType = 'compound';
  if (!VALID_CATS.includes(parsed.category)) parsed.category = 'investing';
  return parsed;
}

async function main() {
  const posts = JSON.parse(await fs.readFile(POSTS_PATH, 'utf8'));
  const queue = JSON.parse(await fs.readFile(QUEUE_PATH, 'utf8'));
  const today = todayISO();
  const existingSlugs = new Set(posts.map((p) => p.slug));

  let next = null;
  let fromQueue = false;
  try { next = await generateWithGemini(posts.map((p) => p.titleEn)); } catch { /* fallback */ }
  if (!next && queue.length > 0) { next = queue.shift(); fromQueue = true; }
  if (!next) { console.log('Queue empty and no GEMINI_API_KEY configured.'); return; }

  const slug = existingSlugs.has(next.slug) ? `${next.slug}-${today}` : next.slug;
  posts.unshift({ ...next, slug, publishedAt: today });
  await fs.writeFile(POSTS_PATH, `${JSON.stringify(posts, null, 2)}\n`, 'utf8');
  if (fromQueue) await fs.writeFile(QUEUE_PATH, `${JSON.stringify(queue, null, 2)}\n`, 'utf8');
  console.log(`Published daily WealthAI post: "${next.titleEn}" (${slug}) [source=${fromQueue ? 'queue' : 'gemini'}]`);
}

main().catch((e) => { console.error(e); process.exit(1); });
