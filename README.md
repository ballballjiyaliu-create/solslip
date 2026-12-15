# SolSlip

SolSlip estimates how much a buy might move the price in a Solana liquidity pool. Change the order size or pool depth, compare a single buy with smaller purchases, and export the scenarios as a CSV. All calculations run in your browser. The app cannot connect to a wallet or place an order.

## Setup

1. Download the repository and keep `index.html`, `style.css` and `app.js` together.
2. Open `index.html` in a modern browser. The **Simulated** view runs offline with a fixed conversion of $150 per SOL. No installation, build step or environment variables are required. [`.env.example`](.env.example) documents the setup.
3. Start with the default $500 buy and $50,000 pool. Change the buy to $2,000 and depth to $25,000. Compare the impact bars and select **Export CSV** to download `solslip.csv`.
4. To use a public pool snapshot, select **Pool** or **Token**, enter a Solana pool address or token mint, then click **Fetch snapshot**. If required, enter a CoinGecko Demo key in the optional field. Look for **Snapshot**, the pool address and the UTC fetch time. Fetch again to refresh.

An invalid address or failed pool request returns the app to **Simulated** mode. If only the SOL price is unavailable, choose **USD** to keep using the pool snapshot.

## How Coingecko API is used

[Data by CoinGecko API](https://www.coingecko.com/en/api). The browser requests data directly from `https://api.coingecko.com/api/v3/`. When supplied, the Demo key travels in the `x-cg-demo-api-key` header. Keep keys out of the repository.

| Endpoint | Role |
| --- | --- |
| `onchain/networks/solana/pools/{address}` | Read the selected pool's USD reserve, name and one-hour trade counts. |
| `onchain/networks/solana/tokens/{mint}/pools` | Choose the pool with the highest USD reserve on the returned page. |
| `simple/price?ids=solana&vs_currencies=usd` | Convert a SOL input to USD for comparison with pool depth. |

## How Solana is used

A Solana pool address identifies one liquidity pool. A mint lets the user find a pool for that token. SolSlip uses the pool's onchain reserve data as the depth input and compares recent buy and sell counts for the pool's **base asset**, even when the selected mint is the quote asset. The imbalance label appears when either side accounts for at least 70% of the reported trades by count.

## Reading the estimate

For a buy worth `A` USD and total pool reserves worth `D` USD, a balanced constant-product model puts half the reserves on each side. The estimated output shortfall relative to spot is `A / (D / 2 + A)`. The share of total pool reserves is `A / D`.

The bars compare the impact per purchase for equal parts, assuming **full liquidity recovery between purchases**. Under that assumption, the smallest number of parts meeting a 2% target is `ceil(98 × A / D)`. Consecutive swaps without recovery do not yield the illustrated reduction. Fees, routing, concentrated liquidity and market changes can all affect actual execution.

## Demo screenshots

Both screenshots are frames from the project's English walkthrough, `SolSlip_Demo_EN.mp4`. They show **simulated data**. The captions and highlights are part of the walkthrough.

**00:13 · Default scenario.** A $500 buy in a $50,000 pool gives an estimated 1.96% impact and a $9.80 shortfall.

![Simulated buy with the default amount and depth](demo-baseline.png)

**00:34 · Smaller pool, larger buy.** A $2,000 buy in a $25,000 pool gives an estimated 13.79% impact. Eight $250 purchases would each reach 1.96% under the full-recovery assumption.

![Simulated comparison of one, two, four and eight purchases](demo-splits.png)

## What was built from 1 December 2026 onwards

The hackathon build introduced the browser interface, Solana pool and mint lookup, USD and SOL inputs, the offline simulator, trade-count labels, impact calculations, split comparisons and CSV export. The English walkthrough demonstrates the offline scenarios above.
