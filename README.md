# FinPath KZ

## GitHub Pages

The site and its local browser accounts work as static files; no account API, Node.js host, or backend database is needed. Publish `index.html`, `styles.css`, `script.js`, `budget-game.js`, `academy-quizzes.js`, and the `videos/` folder (lesson videos) to GitHub Pages and open the HTTPS Pages URL.

Market data (asset research statistics and the historical compound calculator) comes from `/api/market`, which only the local server provides. On GitHub Pages these features show a message saying the data is available only with `npm start`. TradingView charts still load because they come from TradingView directly.

Accounts, password hashes, portfolios, goals, academy progress, and notes are stored in that browser's local storage. They do not sync to another device or browser. Clearing site data removes them. Passwords are hashed in the browser, but this is not server-side authentication and should not be used to protect sensitive information.

## Optional local server

Requires Node.js 18 or newer. Run `npm start`; the default address is `http://localhost:8766/`. The server listens on `127.0.0.1` only; set `HOST=0.0.0.0` to open it to your local network. It serves only `index.html`, `styles.css`, `script.js`, `budget-game.js`, `academy-quizzes.js`, and `videos/lesson-01.mp4`–`lesson-07.mp4` (with Range support for seeking), and proxies market-data requests (cached for one hour, 10-second upstream timeout). Browser accounts do not depend on this server.
