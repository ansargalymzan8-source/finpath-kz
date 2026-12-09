// Портфель активтерінің соңғы бағасын және Ұлттық банктің USD/KZT бағамын жинап,
// data/prices.json файлына жазады. GitHub Actions күн сайын іске қосады.
// Node 18+ (сыртқы пакетсіз).
import { writeFile, mkdir } from 'node:fs/promises';

const ASSETS = {
  tesla: 'TSLA',
  apple: 'AAPL',
  nvidia: 'NVDA',
  gold: 'GC=F',
  sp500: '^GSPC',
  nasdaq: '^NDX',
  bitcoin: 'BTC-USD',
  eurusd: 'EURUSD=X'
};

async function yahooClose(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1mo&interval=1d`;
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (FinPath price updater)' } });
  if (!response.ok) throw new Error(`${symbol}: HTTP ${response.status}`);
  const result = (await response.json()).chart.result[0];
  const points = result.timestamp
    .map((time, index) => ({ date: new Date(time * 1000).toISOString().slice(0, 10), close: result.indicators.quote[0].close[index] }))
    .filter((point) => Number.isFinite(point.close));
  const last = points.at(-1);
  const previous = points.at(-2) || last;
  return { priceUsd: Number(last.close.toFixed(4)), previousUsd: Number(previous.close.toFixed(4)), date: last.date, history: points.slice(-30).map((point) => Number(point.close.toFixed(4))) };
}

async function nbkUsdKzt() {
  const response = await fetch('https://nationalbank.kz/rss/rates_all.xml', { headers: { 'User-Agent': 'Mozilla/5.0 (FinPath price updater)' } });
  if (!response.ok) throw new Error(`NBK: HTTP ${response.status}`);
  const xml = await response.text();
  const item = xml.split('<item>').find((chunk) => /<title>USD<\/title>/.test(chunk));
  const rate = Number((item.match(/<description>([\d.,]+)<\/description>/) || [])[1]?.replace(',', '.'));
  const date = (item.match(/<pubDate>([^<]+)<\/pubDate>/) || [])[1];
  if (!Number.isFinite(rate) || rate <= 0) throw new Error('NBK: USD rate not found');
  return { rate, date };
}

const assets = {};
for (const [key, symbol] of Object.entries(ASSETS)) {
  try {
    assets[key] = { symbol, ...(await yahooClose(symbol)) };
  } catch (error) {
    console.error(error.message);
  }
}
// Зерттеу беті үшін тарих: 10 жыл (айлық) және 2 жыл (күндік) жабылу бағалары.
async function yahooSeries(symbol, range, interval) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (FinPath price updater)' } });
  if (!response.ok) throw new Error(`${symbol} ${range}: HTTP ${response.status}`);
  const result = (await response.json()).chart.result[0];
  const closes = result.indicators.adjclose?.[0]?.adjclose || result.indicators.quote[0].close;
  const t = [];
  const c = [];
  result.timestamp.forEach((time, index) => {
    if (Number.isFinite(closes[index]) && closes[index] > 0) {
      t.push(time);
      c.push(Number(closes[index].toFixed(4)));
    }
  });
  return { t, c };
}

await mkdir('data/market', { recursive: true });
for (const [key, symbol] of Object.entries(ASSETS)) {
  try {
    const history = { symbol, long: await yahooSeries(symbol, '10y', '1mo'), daily: await yahooSeries(symbol, '2y', '1d') };
    await writeFile(`data/market/${key}.json`, JSON.stringify(history));
  } catch (error) {
    console.error(error.message);
  }
}

const usd = await nbkUsdKzt();
if (Object.keys(assets).length < 4) throw new Error('Too few prices fetched; keeping the previous file');

await mkdir('data', { recursive: true });
await writeFile('data/prices.json', `${JSON.stringify({ updatedAt: new Date().toISOString(), usdKzt: usd.rate, usdKztDate: usd.date, source: 'Yahoo Finance, Ұлттық банк', assets }, null, 2)}\n`);
console.log(`Saved ${Object.keys(assets).length} assets, USD/KZT ${usd.rate}`);
