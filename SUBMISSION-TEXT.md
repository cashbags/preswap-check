# PreSwap Check — Superteam Earn submission text (paste-ready)

Track: Long Tail: Consumer Apps with CoinGecko Data
Deadline: 15 Dec 2026 23:59 UTC (16 Dec 2026 06:59 WIB)

## Link to Your Submission
```
https://corruptors.github.io/preswap-check/
```

## Tweet Link
```
[post the X draft below with docs/demo.mp4 attached, paste tweet link]
```

## Public GitHub repository
```
https://github.com/corruptors/preswap-check
```

## Demo video (up to 3 minutes)
```
[upload docs/demo.mp4 (69s, portrait) to YouTube/Loom/X, paste public link]
```
Repo copy: https://github.com/corruptors/preswap-check/blob/main/docs/demo.mp4

## Project name and one-line pitch
```
PreSwap Check — check before you swap: paste any Solana token and get a plain-language safety verdict in 5 seconds, no wallet connect.
```

## What role does CoinGecko API play in your project?
```
CoinGecko onchain data is the whole product. Any ticker or token name a user pastes is resolved live through CoinGecko/GeckoTerminal pool search on Solana (deepest exact-match pool wins over copycat tickers), then token info (mint/freeze authority, holder distribution, logo) and deepest-pool data (liquidity, 24h volume, price, pool age) drive a transparent 0-100 safety score with plain-language red flags: Looks Good, Caution or High risk. Every verdict is attributed "Data by CoinGecko" and links back to GeckoTerminal so anyone can verify the numbers. No API key ships in the frontend or repo: live data uses CoinGecko's public GeckoTerminal onchain API, with an optional server-side proxy for an Analyst key.
```

## How does your app use Solana?
```
Every check runs on Solana mainnet onchain data: token security (mint/freeze authority), holder concentration, and DEX pool liquidity for any Solana mint, ticker or name. It sits in the moment before a Solana swap — the user pastes what they were about to buy and sees whether the pool is deep enough to exit, whether supply can still be inflated, and whether a few wallets control the token. Watched Solana tokens are re-checked for liquidity drops, authority changes and score moves. Verify links go to GeckoTerminal and Solscan. No wallet connection or signing is ever requested.
```

## Team members' X handles
```
@damaidams
```

## Any feedback on building with CoinGecko API?
```
The onchain token-info, pools, and pool-search endpoints made a consumer safety check possible in one screen: security fields, holder distribution, and logos in one place, and search that resolves any ticker a friend sends you to the deepest Solana pool instead of a copycat. Two friction points: public GeckoTerminal rate limits from mobile IPs caused intermittent fallbacks, and keeping an Analyst key out of a client app needs a proxy, so a documented mobile/web proxy pattern or higher public limits for hackathons would help. Attribution guidance was clear.
```

## Anything Else?
```
PreSwap Check is built for people who are not traders: someone sends you a token, you paste it, and in about 5 seconds you read Looks Good, Caution or High risk with the reasons in plain words — mint authority, freeze, liquidity, holder concentration, pool age. Eight one-tap chips (SOL, BONK, SKR, WIF, USDC, JUP, GTA6, MET), a 3-step How it works guide, Compare for choosing between two tokens, and a Watchlist Monitor that flags liquidity drops >30%, authority changes and score moves >=10 on re-check. Every number is fetched live at tap time and traceable to its source; if CoinGecko is unreachable from the client, price/liquidity fall back to DexScreener/Jupiter and the verdict says so — never mock data labelled live. Scoring engine is shared with TailCheck (Seeker track) and Longtail Guard (AI Agents track). Built solo by Damai Darmawan. Not financial advice.
Live demo: https://corruptors.github.io/preswap-check/
Repo: https://github.com/corruptors/preswap-check
Demo video: docs/demo.mp4 in repo
```

## X post draft (attach docs/demo.mp4)
```
PreSwap Check is live 🛡️

Check before you swap.

Paste any Solana token a friend sends you. Get a plain-language verdict in 5 seconds: Looks Good, Caution or High risk. No wallet connect, nothing to sign.

Built with @coingecko onchain data for the @SuperteamEarn Long Tail Consumer Apps track: mint/freeze authority, liquidity, holders, pool age → 0–100 safety score, every number traceable.

Try it: https://corruptors.github.io/preswap-check/
Repo: https://github.com/corruptors/preswap-check

#Solana #CoinGecko #Superteam #LongTail #PreSwapCheck #ConsumerApps #Web3
```
