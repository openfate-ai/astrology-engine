<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-zh-dark.webp">
  <img src="docs/figures/hero-zh.webp" width="100%" alt="OpenFate 西洋占星引擎 v0.2.0。10 個天體、整宮制與等宮制、111 萬張星盤庫。">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/astrology-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/astrology-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/astrology-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/astrology-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/astrology-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="README.md">繁體中文</a>　·　<a href="README.zh-Hans.md">简体中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>星曆來源、宮制與判讀規則全部公開：可以查證，可以改寫，也可以重算整個星盤庫。</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-zh-dark.webp">
  <img src="docs/figures/stats-zh.webp" width="100%" alt="1,111,872 個出生時刻、14,454,336 章繁中解讀、5 類主要相位、1900 至 2026 年每小時取樣。">
</picture>

從 **1,111,872 個出生時刻**讀西洋占星。每張星盤有 **13 章繁體中文解讀**，十個天體、上升、天頂各有一章，最後看哪兩個天體最接近精確相位。全庫共 **14,454,336 章**，可以查宮位、核對夾角，或下載整年全文。

[讀日食前後的星盤](https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect) · [下載 127 個年度成稿](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0) · [五種相位讀盤課](docs/aspects.md) · [逐步對讀兩張盤](corpus/READ_A_CHART.md) · [判讀原始碼](src/readings.cjs) · [English](README.en.md)

<picture>
  <source media="(max-width: 670px)" srcset="docs/chart-small.webp">
  <img width="100%" src="docs/chart.webp" alt="2024 年 4 月 8 日 18:00 UTC，日月相距約 0.203 度。同一時刻採台北座標，金星整宮制落第三宮，等宮制落第二宮。">
</picture>

## 換宮制，金星為什麼換了一宮？

2024 年 4 月 8 日 18:00 UTC，日月的地心視黃經約為 19.386° 和 19.183°，兩者相距 **0.203°**。以台北座標（北緯 25.033°、東經 121.5654°）排盤，上升點約在黃經 307.735°。整宮制從水瓶座 0° 起第一宮，等宮制從上升點起第一宮。

| 天體 | 熱帶黃經 | 整宮制 | 等宮制 |
| --- | ---: | ---: | ---: |
| 金星 | 4.427° | 第三宮 | 第二宮 |
| 冥王星 | 301.967° | 第一宮 | 第十二宮 |

兩種算法使用同一組行星位置，改動的是宮頭。這個時刻取自日食日，範例計算地心日月夾角；台北座標用來求上升與宮位。[星盤原始資料](examples/eclipse.json) · [十二宮頭與逐星對照](examples/houses.json) · [計算方法](docs/method.md)

## 從一章解讀查回星盤

2024 年 4 月 9 日 02:30，以固定 UTC+8 和台北座標排盤，最緊密的一組是太陽合月亮，兩者相距約 0.09°。打開「相位」一章，再展開盤面依據，就能核對天體名稱、實際夾角與偏差。[打開這一章](https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect)

資料涵蓋 **1900-01-31 至 2026-12-03**。每天取二十四個不同時刻，全期固定同一組座標與時制。每行 JSON 都存有 13 章全文、規則和盤面引用。你可以取用一章，也可以改寫公開規則後重製自己的版本。[下載與重製方法](corpus/) · [完整單盤範例](examples/reading.json)

逐章讀回年度壓縮檔，正文合計 **1,535,733,837 個字元**，含標點與空格。相同盤象可以用到同一段文字。每個年度的實際筆數、壓縮檔大小和 SHA-256 都能下載核對。[逐年清單](corpus/manifest.json) · [13 個主題的字數統計](corpus/reading-statistics.json)

## 在本機排一張盤

已有 Node.js 20 或更新版本，可以把 SDK 裝進自己的專案。

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.2.0/openfate-astrology-engine-0.2.0.tgz
npm install ./openfate-astrology-engine-0.2.0.tgz
```

要查看下方範例與原始資料，可下載整個專案。

```sh
git clone https://github.com/openfate-ai/astrology-engine.git
cd astrology-engine
npm ci
npm run example
```

在專案根目錄可直接呼叫 SDK。安裝獨立套件後，把 `require('.')` 換成 `require('@openfate/astrology-engine')`。

```js
const { calculateWesternChart, compareWesternHouses } = require('.');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const chart = calculateWesternChart(input);
console.log(chart.angles, chart.aspects.find(a => a.bodies.join('/') === 'Sun/Moon'));
console.log(compareWesternHouses(input).positions.find(p => p.body === 'Venus'));
```

| 想查什麼 | 入口 |
| --- | --- |
| 產生全盤 13 章，核對成稿與盤面 | `readWesternChart(chart)`，MCP 提供 `read_western_chapter` |
| 日月及水星至冥王星的黃經、黃緯、星座與順逆行 | `calculateWesternChart({ datetime })` |
| 上升、天頂與十二宮位 | 加入 `latitude`、`longitude`。未提供地點時保留天體位置，宮位留空。 |
| 合、六合、刑、拱、沖 | `aspects` 列出實際夾角、與精確相位的差及兩個星位的 JSON Pointer。預設容許度 6°。 |
| 同一時刻下兩種宮制的差異 | `compareWesternHouses(input)` 回傳兩組宮頭及逐星落宮。 |
| 在 AI 客戶端排盤 | `calculate_western_natal_chart`、`compare_western_houses`。[MCP 安裝](https://github.com/openfate-ai/openfate-mcp#install) |

## 可以拿什麼核對？

測試附 NASA/JPL Horizons 的兩個時刻、每組 10 個天體，逐一比較地心黃經與黃緯，容許差 0.01°。上升點與天頂另外對照四組 Swiss Ephemeris 數值，涵蓋赤道、南半球與北緯 70°。參考數值隨程式存放，可離線重跑。[Horizons 參考值](data/horizons-reference.json) · [角度參考值](data/angles-reference.json) · [重跑核對](test/chart.test.cjs)

公開版使用 Astronomy Engine 2.1.19，時刻須包含 UTC 偏移，採熱帶黃道、日期真黃道座標系。固定同一個 UTC 時刻，改經緯度會影響宮頭，地心行星位置保持一致。[方法與適用範圍](docs/method.md) · [第三方來源](NOTICE.md)

## 2024 年的精簡索引

2024 年 366 天，每天從 00:30 起取 12 個時刻，固定 UTC+8 與上述台北座標。每行收日月行星的位置與落宮、上升和天頂，以及實際形成的主要相位。[下載 JSON Lines](data/2024.jsonl.gz) · [欄位與署名](data/README.md) · [筆數與 SHA-256](data/manifest.json)

程式碼採 [MIT](LICENSE)，OpenFate 的年度索引與原創命例資料採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。回報差異時請附時刻、UTC 偏移、座標、宮制與預期度數。[回報問題](https://github.com/openfate-ai/astrology-engine/issues)

## 資料集一覽

| 版本 | 樣本 | 繁中解讀 | 年份 | 取樣方式 |
| :-- | --: | --: | :-- | :-- |
| **[成稿版 v1.0.0](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0)** | **1,111,872** | **14,454,336 章** | 1900–2026 | 每天 24 個時刻，台北座標 |
| [2024 精簡索引](data/) | 4,392 | — | 2024 | 每天 12 個時刻，台北座標 |
| 變化 | ×253.2 倍 | 新增 | 1 年擴到 127 年 | 每天筆數加倍 |

## 更新紀錄

| 日期 | 版本 | 內容 |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.2.0 | 13 章繁中解讀，每章附規則分支與盤面引用；按星盤庫 ID 重現已發布章節；線上閱讀器 |
| 2026‑12‑03 | 星盤庫 v1.0.0 | 1900–2026 年 1,111,872 張盤、14,454,336 章，按年分 127 份 |
| 2026‑12‑03 | SDK v0.1.0 | 第一版：10 個天體、5 類相位、上升與天頂、整宮制與等宮制，2024 年 4,392 筆索引 |

完整紀錄見 [Releases](https://github.com/openfate-ai/astrology-engine/releases)。

## 開源範圍

| 在這個倉庫 | 留在 OpenFate.ai |
| :-- | :-- |
| 排盤引擎與判讀規則（MIT） | 付費完整報告 |
| 星盤庫與原創解讀（CC BY 4.0） | AI 對話與問答 |
| 線上閱讀器與五種相位讀盤課 | 帳號、點數與會員 |
| NASA/JPL Horizons 參考值、測試與重製腳本 | 八字等其他系統另有倉庫 |

## 參與貢獻

歡迎提 Issue 與 Pull Request。回報差異時請附時刻與 UTC 偏移、經緯度、宮制，以及預期的度數和你的資料來源。送出前請跑 `npm ci` 和 `npm test`。詳見 [CONTRIBUTING.md](CONTRIBUTING.md) · [行為準則](CODE_OF_CONDUCT.md)

## 關於與聯絡

**理念**　一張星盤的每個度數都該對得上天文資料，每段解讀都該查得到是哪個相位、哪條規則。所以星曆、規則和整個星盤庫都公開，任何人都能重排、挑錯、改寫。

**技術組成**　JavaScript（CommonJS，附 TypeScript 宣告）· Astronomy Engine 2.1.19 · NASA/JPL Horizons 與 Swiss Ephemeris 參考值 · GitHub Pages 靜態閱讀器 · [OpenFate MCP](https://github.com/openfate-ai/openfate-mcp)

**相關倉庫**　[八字引擎](https://github.com/openfate-ai/bazi-engine) · [紫微引擎](https://github.com/openfate-ai/ziwei-engine) · [占星引擎](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**聯絡**　問題與建議請開 [GitHub Issue](https://github.com/openfate-ai/astrology-engine/issues)。想排自己的盤，到 [OpenFate 線上排盤](https://openfate.ai/zh-hant/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine)。
