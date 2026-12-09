const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const port = Number(process.env.PORT || 8766);
const root = __dirname;
const allowedSymbols = new Set(['TSLA', 'AAPL', 'NVDA', 'GC=F', '^GSPC', '^NDX', 'BTC-USD', 'EURUSD=X', 'USDKZT=X']);
const publicFiles = new Map([
  ['/index.html', 'text/html; charset=utf-8'],
  ['/styles.css', 'text/css; charset=utf-8'],
  ['/script.js', 'text/javascript; charset=utf-8'],
  ['/budget-game.js', 'text/javascript; charset=utf-8'],
  ['/academy-quizzes.js', 'text/javascript; charset=utf-8']
]);
const upstreamTimeoutMs = 10000;
const marketCacheTtlMs = 60 * 60 * 1000;
const marketCache = new Map();

function send(response, status, body, contentType = 'text/plain; charset=utf-8', cacheControl = 'no-store') {
  response.writeHead(status, { 'Content-Type': contentType, 'Cache-Control': cacheControl });
  response.end(body);
}

async function handleMarket(request, response, requestUrl) {
  const symbol = requestUrl.searchParams.get('symbol');
  const range = requestUrl.searchParams.get('range');
  const interval = requestUrl.searchParams.get('interval');
  if (!allowedSymbols.has(symbol) || !['10y', '2y'].includes(range) || !['1mo', '1d'].includes(interval)) {
    send(response, 400, JSON.stringify({ error: 'Нарық деректерінің параметрлері жарамсыз.' }), 'application/json; charset=utf-8');
    return;
  }

  const cacheKey = `${symbol}|${range}|${interval}`;
  const cached = marketCache.get(cacheKey);
  if (cached && Date.now() - cached.time < marketCacheTtlMs) {
    send(response, 200, cached.body, 'application/json; charset=utf-8');
    return;
  }

  const upstreamUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}&events=history`;
  try {
    const upstream = await fetch(upstreamUrl, {
      headers: { 'User-Agent': 'FinPath-KZ/1.0' },
      signal: AbortSignal.timeout(upstreamTimeoutMs)
    });
    const body = await upstream.text();
    if (upstream.ok) marketCache.set(cacheKey, { time: Date.now(), body });
    send(response, upstream.status, body, 'application/json; charset=utf-8');
  } catch (error) {
    console.error(`Market data request failed for ${symbol}:`, error);
    send(response, 502, JSON.stringify({ error: 'Нарық деректерін алу мүмкін болмады.' }), 'application/json; charset=utf-8');
  }
}

// Видео браузерге бөліктеп (Range) беріледі, сонда оны айналдыруға болады.
function sendVideo(request, response, filePath) {
  fs.stat(filePath, (error, stats) => {
    if (error) {
      send(response, 404, 'Not found');
      return;
    }
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
    if (!range || (range[1] === '' && range[2] === '')) {
      response.writeHead(200, { 'Content-Type': 'video/mp4', 'Content-Length': stats.size, 'Accept-Ranges': 'bytes' });
      fs.createReadStream(filePath).pipe(response);
      return;
    }
    let start = range[1] === '' ? stats.size - Number(range[2]) : Number(range[1]);
    let end = range[1] === '' || range[2] === '' ? stats.size - 1 : Math.min(Number(range[2]), stats.size - 1);
    start = Math.max(0, start);
    if (start > end || start >= stats.size) {
      response.writeHead(416, { 'Content-Range': `bytes */${stats.size}` });
      response.end();
      return;
    }
    response.writeHead(206, {
      'Content-Type': 'video/mp4',
      'Content-Length': end - start + 1,
      'Content-Range': `bytes ${start}-${end}/${stats.size}`,
      'Accept-Ranges': 'bytes'
    });
    fs.createReadStream(filePath, { start, end }).pipe(response);
  });
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  if (requestUrl.pathname === '/api/market') {
    handleMarket(request, response, requestUrl);
    return;
  }
  if (/^\/videos\/lesson-0[1-7]\.mp4$/.test(requestUrl.pathname)) {
    sendVideo(request, response, path.join(root, requestUrl.pathname));
    return;
  }
  const requestedPath = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
  const contentType = publicFiles.get(requestedPath);
  if (!contentType) {
    send(response, 404, 'Not found');
    return;
  }
  fs.readFile(path.join(root, requestedPath), (error, content) => {
    if (error) {
      console.error(`Failed to read ${requestedPath}:`, error);
      send(response, 500, 'Internal server error');
      return;
    }
    send(response, 200, content, contentType, 'no-cache');
  });
});

const host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => {
  console.log(`FinPath KZ server listening on ${host}:${port}`);
});
