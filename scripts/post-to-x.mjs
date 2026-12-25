import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const POSTS_PATH = path.join(ROOT, 'src/data/posts.json');
const SOCIAL_DIR = path.join(ROOT, 'public/social');
const HISTORY_PATH = path.join(SOCIAL_DIR, 'x-history.json');
const QUEUE_PATH = path.join(SOCIAL_DIR, 'x-queue.json');
const LATEST_TXT_PATH = path.join(SOCIAL_DIR, 'latest-x-post.txt');
const SITE_URL = 'https://businesswalaravindraprajapat-del.github.io/wealthai-3d';

function rfc3986(str) {
  return encodeURIComponent(String(str)).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

function buildOAuthHeader({ method, url, apiKey, apiSecret, accessToken, accessTokenSecret }) {
  const oauth = {
    oauth_consumer_key: apiKey,
    oauth_nonce: crypto.randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: accessToken,
    oauth_version: '1.0'
  };

  const paramString = Object.keys(oauth)
    .sort()
    .map((k) => `${rfc3986(k)}=${rfc3986(oauth[k])}`)
    .join('&');

  const baseString = `${method.toUpperCase()}&${rfc3986(url)}&${rfc3986(paramString)}`;
  const signingKey = `${rfc3986(apiSecret)}&${rfc3986(accessTokenSecret)}`;
  oauth.oauth_signature = crypto.createHmac('sha1', signingKey).update(baseString).digest('base64');

  return (
    'OAuth ' +
    Object.keys(oauth)
      .sort()
      .map((k) => `${rfc3986(k)}="${rfc3986(oauth[k])}"`)
      .join(', ')
  );
}

function formatTweet(post) {
  const tags =
    post.category === 'ai_income'
      ? '#AI #Automation #WealthAI3D'
      : post.category === 'money_smart'
        ? '#PersonalFinance #India #WealthAI3D'
        : '#SIP #Investing #WealthAI3D';
  const url = `${SITE_URL}/#/guide/${post.slug}`;

  const titleEn = post.titleEn.length > 78 ? `${post.titleEn.slice(0, 75)}...` : post.titleEn;
  const titleHi = post.titleHi.length > 68 ? `${post.titleHi.slice(0, 65)}...` : post.titleHi;
  const body = `🚀 ${titleEn}\n\n🇮🇳 ${titleHi}\n\nInteractive 3D calculator + Quiz (Free):`;
  const text = `${body}\n${url}\n\n${tags}`;
  // Safety trim if Devanagari/punctuation ever runs long (X counts URL as 23 chars)
  const effectiveLen = text.length - url.length + 23;
  if (effectiveLen <= 278) return { text, url, tags };
  const shortText = `🚀 ${titleEn}\n\n🇮🇳 ${titleHi.slice(0, 42)}...\n${url}\n\n${tags}`;
  return { text: shortText, url, tags };
}

async function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

async function postToX(text) {
  const apiKey = process.env.X_API_KEY;
  const apiSecret = process.env.X_API_SECRET;
  const accessToken = process.env.X_ACCESS_TOKEN;
  const accessTokenSecret = process.env.X_ACCESS_TOKEN_SECRET;
  if (!apiKey || !apiSecret || !accessToken || !accessTokenSecret) {
    return { status: 'skipped_no_credentials' };
  }

  const endpoint = 'https://api.x.com/2/tweets';
  const authHeader = buildOAuthHeader({ method: 'POST', url: endpoint, apiKey, apiSecret, accessToken, accessTokenSecret });
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error('X API error:', res.status, JSON.stringify(data));
    return { status: 'error', httpStatus: res.status, error: data };
  }
  const tweetId = data?.data?.id;
  return { status: 'posted', tweetId, tweetUrl: tweetId ? `https://x.com/i/web/status/${tweetId}` : null };
}

async function main() {
  await fs.mkdir(SOCIAL_DIR, { recursive: true });
  const posts = await readJsonSafe(POSTS_PATH, []);
  const history = await readJsonSafe(HISTORY_PATH, { postedSlugs: [], log: [] });
  if (!posts.length) {
    console.log('No posts found to tweet.');
    return;
  }

  // Always rebuild ready-to-post 7-day X content pack with 1-click intent links
  const xQueue = posts.slice(0, 7).map((p) => {
    const { text, url } = formatTweet(p);
    return {
      slug: p.slug,
      publishedAt: p.publishedAt,
      category: p.category,
      text,
      url,
      intentUrl: `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`
    };
  });
  await fs.writeFile(QUEUE_PATH, `${JSON.stringify(xQueue, null, 2)}\n`, 'utf8');

  // Pick newest un-tweeted post
  const postedSet = new Set(history.postedSlugs || []);
  const target = posts.find((p) => !postedSet.has(p.slug)) || posts[0];
  const { text, url } = formatTweet(target);
  await fs.writeFile(LATEST_TXT_PATH, `${text}\n`, 'utf8');

  console.log('--- Prepared X Post ---\n' + text + '\n-----------------------');
  console.log('1-Click Intent URL:', `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`);

  if (process.argv.includes('--dry-run')) {
    console.log('Dry-run complete (no X API call made).');
    return;
  }

  if (postedSet.has(target.slug)) {
    console.log(`Post "${target.slug}" already tweeted. Skipping duplicate.`);
    return;
  }

  const result = await postToX(text);
  if (result.status === 'posted') {
    history.postedSlugs = [target.slug, ...(history.postedSlugs || [])].slice(0, 200);
    history.log = [{ slug: target.slug, url, tweetId: result.tweetId, tweetUrl: result.tweetUrl, postedAt: new Date().toISOString() }, ...(history.log || [])].slice(0, 50);
    await fs.writeFile(HISTORY_PATH, `${JSON.stringify(history, null, 2)}\n`, 'utf8');
    console.log(`SUCCESS! Posted live to X: ${result.tweetUrl || result.tweetId}`);
  } else if (result.status === 'skipped_no_credentials') {
    console.log('X API secrets not set yet (X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_TOKEN_SECRET). Saved ready-to-post copy to public/social/latest-x-post.txt & x-queue.json.');
  } else {
    console.warn('X posting did not succeed this run — site deploy continues safely.');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
