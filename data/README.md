# 2024 西洋星盤索引 · Public chart index

[下載 4,392 筆 JSON Lines](2024.jsonl.gz) · [筆數與 SHA-256](manifest.json)

2024 年 366 天，每天取 12 個 UTC+8 民用時刻，地點固定北緯 25.033°、東經 121.5654°。採整宮制及 6° 容許度。這是一個固定地點的合成取樣。它可以比較時間變動，不能用來推估世界人口的星盤分布。

```sh
npm ci
npm run data
gzip -dc data/2024.jsonl.gz | head -1
```

`id` is the civil timestamp with its offset. `asc` and `mc` are angular longitudes. `positions` stores [body, longitude, house] and `aspects` stores [body A, body B, type, orb from exact] tuples. The index rounds output angles to six decimal places after calculating house membership and aspect matches. The SDK keeps full floating-point values. The SHA-256 of uncompressed UTF-8 JSON Lines is the canonical content digest.

To refresh the [JPL reference](horizons-reference.json), run `python3 scripts/fetch-reference.py`. It queries JPL once per body. The ordinary regression suite uses the saved responses and does not need network access. [Reference methods](../docs/method.md)

## Reuse

The synthetic year index and OpenFate's original chart examples use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit OpenFate, link to the source and license, and note changes. Code and original documentation use [MIT](../LICENSE). The separate JPL and Swiss Ephemeris reference measurements retain their source attribution.

Attribution: OpenFate, *Western natal chart index*, edition 2024.1. [Source](https://github.com/openfate-ai/astrology-engine/tree/v0.1.0/data).
