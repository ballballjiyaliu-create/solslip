# SolSlip
Open index.html locally or host these four files together on Pages. No build, analytics, wallet or server. Start with synthetic data. Edit the amount or depth, compare bars (relative to one buy), export the scenario. For a snapshot select Pool or Token, paste a Solana address and fetch again to refresh. Token mode picks the highest USD reserve on the returned page. Flow refers to the pool base asset, even for a quote mint. A 70% trade count share flags imbalance, not order book pressure.

[Data by CoinGecko API](https://www.coingecko.com/en/api) via /api/v3/onchain/networks/solana/pools/{address} or tokens/{mint}/pools and /simple/price for SOL. Optional free Demo key sent only in a header to CoinGecko. Browser users can inspect their own requests. Never embed secrets. Missing SOL price leaves USD available. Network, CORS or authentication errors restore labeled synthetic data.

For USD size A and balanced total reserve D, xy=k implies output shortfall versus spot A/(D/2+A). Pool share is A/D. Smallest equal slice count at 2% with full resets is ceil(98A/D). Hypothetical only. No execution quote, price prediction or financial advice.
