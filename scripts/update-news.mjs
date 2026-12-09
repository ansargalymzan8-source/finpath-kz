// Инвестиция/нарық және қаржылық алаяқтық туралы жаңалықтарды RSS арналарынан жинап,
// data/news.json файлына жазады. Ескі жаңалықтар 45 күн сақталады (архив).
// Тек тақырып, қысқа үзінді және түпнұсқа сілтеме сақталады.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const FEEDS = [
  { url: 'https://inbusiness.kz/kz/rss', source: 'inbusiness.kz', lang: 'kk' },
  { url: 'https://kaz.tengrinews.kz/news.rss', source: 'Tengrinews', lang: 'kk' },
  { url: 'https://sputnik.kz/export/rss2/archive/index.xml', source: 'Sputnik Қазақстан', lang: 'kk' },
  { url: 'https://inbusiness.kz/ru/rss', source: 'inbusiness.kz', lang: 'ru' },
  { url: 'https://lsm.kz/rss', source: 'LS', lang: 'ru' },
  { url: 'https://tengrinews.kz/news.rss', source: 'Tengrinews', lang: 'ru' },
  { url: 'https://ru.sputnik.kz/export/rss2/archive/index.xml', source: 'Sputnik Казахстан', lang: 'ru' },
  { url: 'https://feeds.finance.yahoo.com/rss/2.0/headline?s=TSLA,AAPL,NVDA,BTC-USD,^GSPC&region=US&lang=en-US', source: 'Yahoo Finance', lang: 'en', allInvesting: true }
];

const FRAUD = /мошен|алаяқ|пирамид|фишинг|обман|аферист|алдап|алданып|(?:^|[^а-яәғқңөұүһі])скам|лохотрон|fraud|scam|ponzi|phishing/i;
const INVEST = /(?:^|[^а-яәғқңөұүһі])акци[ияйя]|бирж|инвест|фондов|облигац|нефт[ьи]? |brent|курс (тенге|доллар|валют)|теңге бағам|валют(а|ы|н)|криптовал|биткоин|bitcoin|нацбанк|ұлттық банк|базов(ая|ую) ставк|базалық мөлшерлеме|депозит|инфляц|ipo|дивиденд|stock|market|shares|nasdaq|s&p|earnings/i;
const KEEP_DAYS = 45;
const MAX_ITEMS = 240;

const decode = (text) => text
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')
  .trim();

const pick = (chunk, tag) => {
  const match = chunk.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return match ? decode(match[1]) : '';
};

const shorten = (text, max) => (text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text);

async function readFeed(feed) {
  const response = await fetch(feed.url, { headers: { 'User-Agent': 'Mozilla/5.0 (FinPath news collector)' }, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`${feed.url}: HTTP ${response.status}`);
  const xml = await response.text();
  return xml.split(/<item[\s>]/).slice(1).map((chunk) => {
    const title = pick(chunk, 'title');
    const link = pick(chunk, 'link');
    const summary = shorten(pick(chunk, 'description'), 240);
    const date = new Date(pick(chunk, 'pubDate') || Date.now());
    const text = `${title} ${summary}`;
    const topic = FRAUD.test(title) ? 'fraud' : feed.allInvesting || INVEST.test(title) ? 'invest' : null;
    if (!topic || !title || !/^https?:\/\//.test(link)) return null;
    return { id: link, title: shorten(title, 200), summary, link, source: feed.source, lang: feed.lang, topic, date: Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString() };
  }).filter(Boolean);
}

let archive = [];
try {
  archive = JSON.parse(await readFile('data/news.json', 'utf8')).items || [];
} catch {
  archive = [];
}

const fresh = [];
for (const feed of FEEDS) {
  try {
    fresh.push(...(await readFeed(feed)));
  } catch (error) {
    console.error(error.message);
  }
}

const byLink = new Map();
[...archive, ...fresh].forEach((item) => byLink.set(item.link, item));
const cutoff = Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000;
const items = [...byLink.values()]
  .filter((item) => new Date(item.date).getTime() >= cutoff)
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, MAX_ITEMS);

if (!items.length) throw new Error('No news collected; keeping the previous file');
await mkdir('data', { recursive: true });
await writeFile('data/news.json', `${JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 1)}\n`);
console.log(`News: ${fresh.length} fresh, ${items.length} kept (${items.filter((item) => item.topic === 'fraud').length} fraud)`);
