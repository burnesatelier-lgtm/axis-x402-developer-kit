# ΛXÏS x402 Developer Integration Kit

Machine-native services for agent operators, financial research developers, and automated QA. No account or API key: pay per call in USDC on Base (eip155:8453) via x402. Catalog: https://axis-edgar-qual.burnesatelier.workers.dev/catalog.json

| Service | Price | Endpoint | Buyer problem |
|---|---:|---|---|
| Artifact Verification | $0.05 | POST https://axis-x402-verify.burnesatelier.workers.dev/verify | Accept agent work only if manifest hashes/presence/duplicates check out — PASS/HOLD |
| EDGAR Filing Report | $0.25 | POST https://axis-edgar-qual.burnesatelier.workers.dev/report | Covenant/debt/liquidity event judgment in an 8-K with evidence excerpts + SHA-256, not an item-code feed |
| Evidence Intelligence | $1.00 | POST https://axis-edgar-qual.burnesatelier.workers.dev/evidence | Deterministic acceptance certificate: presence, duplicates, hash equality, claim–evidence binding |
| EDGAR Watchlist Digest | $2.00 | POST https://axis-edgar-qual.burnesatelier.workers.dev/digest | Up to 10 companies / 90 days / 30 filings; incomplete coverage is never charged |

## Flow
1. POST unpaid → `402` with exact terms (amount, asset, network, payTo, schema).
2. Sign exact USDC authorization with your x402 client; retry with payment header.
3. `200` + result + `PAYMENT-RESPONSE` settlement receipt. Replay is rejected, no double charge. Malformed Evidence input → 422, never charged.

Reference-client note: default spend cap is $1/call — raise it explicitly for the $2 digest (`client.spendControls` / max amount), never split payments to evade buyer controls.

## Examples
See `examples/*.json` (request + sample response + limitations) and `example.mjs`. Sample outputs are real; settlement txs in examples are **self-settlement proofs**, not external revenue. EDGAR is event detection, not investment advice. Verification does not certify factual truth or quality.

Discovery: CDP Bazaar (4 resources), Agent402, 402 Index — search buyer terms: "pass hold deliverable acceptance", "covenant modification 8-K evidence", "evidence certificate claim binding", "watchlist digest covenant".
