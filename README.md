# PreSwap Check

**Check before you swap. Paste any Solana token, get a plain-language safety verdict in about 5 seconds.**

Long Tail hackathon entry — **Consumer App track** (Superteam Earn × CoinGecko). Deadline 15 Dec 2026 23:59 UTC.

**Live demo:** https://corruptors.github.io/preswap-check/ · **Repo:** https://github.com/corruptors/preswap-check · **Demo video (69s):** [docs/demo.mp4](docs/demo.mp4)

PreSwap Check is for everyday Solana users, not traders with a terminal. A friend sends a token, a post hypes a ticker, a swap screen shows a name you have never seen — before any money moves, paste the mint, ticker or token name here. The app reads live CoinGecko onchain data and answers in plain words: **Looks Good**, **Caution** or **High risk**, with a 0–100 score and the reasons spelled out. No wallet connect, no sign-up, nothing to sign.

## What it does
- **Pre-swap verdict** — any mint, ticker or token name in; score gauge, verdict, price, liquidity, 24h volume, pool age, mint/freeze authority and top-10 holder share out
- **Plain-language red flags** — "Mint authority still active — supply can be inflated", not raw contract fields
- **CoinGecko at the core** — token info (mint/freeze authority, holder distribution, logo), deepest-pool liquidity, volume, price and pool age; any ticker or name resolved live through CoinGecko/GeckoTerminal pool search on Solana, deepest exact-match pool wins over copycats; attributed in every verdict ("Data by CoinGecko")
- **Watchlist Monitor** — add a token from its verdict (saved in your browser); re-checks flag liquidity drops >30%, authority changes and score moves ≥10
- **Compare** — two tokens side by side with a grounded verdict, for choosing between them before a swap
- **Verify links** — every verdict links to GeckoTerminal (CoinGecko) and Solscan
- **Labelled fallbacks** — if CoinGecko is unreachable from the client, DexScreener/Jupiter refresh price/liquidity and the verdict says so; never mock data labelled live

## Run it
```bash
npm start          # http://localhost:8787
npm test           # unit tests (7)
npm run live       # live endpoint test: BONK, SKR, GTA6 verdicts
```
No build step, no dependencies. `index.html` + `src/agent.mjs` run as-is on any static host.

## API key safety
No CoinGecko key ships in the frontend or repo. Live data uses CoinGecko's public GeckoTerminal onchain API. For Analyst-plan capacity, `server.mjs` proxies `/api/coingecko/*` and injects `COINGECKO_API_KEY` server-side only (see `.env.example`).

## CoinGecko endpoints used
- `GET /search/pools?query={ticker}&network=solana&include=base_token,quote_token` — any-ticker/name resolution to a Solana mint
- `GET /networks/solana/tokens/{address}/info` — security, holders, identity
- `GET /networks/solana/tokens/{address}/pools` — deepest pool liquidity/volume/age
- `GET /networks/solana/tokens/{address}` — identity fallback

## Architecture
`src/agent.mjs` (resolve → fetch → verdict → watch-diff) · `src/verdict.mjs` (scoring engine shared with TailCheck Seeker and Longtail Guard) · `index.html` (consumer UI) · `server.mjs` (static + optional key proxy).

Built by Damai Darmawan. Not financial advice.
