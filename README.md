<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-zh-dark.webp">
  <img src="docs/figures/hero-zh.webp" width="100%" alt="OpenFate 西洋占星引擎 v0.3.0。10 個天體、整宮制與等宮制、111 萬張星盤庫。">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/astrology-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/astrology-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/astrology-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/astrology-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/astrology-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect"><strong>線上讀盤</strong></a>　·　<a href="docs/aspects.md">五種相位讀盤課</a>　·　<a href="https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0">下載星盤庫</a>　·　<a href="#pattern-atlas">36 種占星圖形</a>　·　<a href="#developer">開發手冊</a>　·　<a href="README.zh-Hans.md">简体中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>星曆來源、宮制與判讀規則全部公開：可以查證，可以改寫，也可以重算整個星盤庫。</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-zh-dark.webp">
  <img src="docs/figures/stats-zh.webp" width="100%" alt="1,111,872 個出生時刻、14,454,336 章繁中解讀、5 類主要相位、1900 至 2026 年每小時取樣。">
</picture>

從 **1,111,872 個出生時刻**讀西洋占星。每張星盤有 **13 章繁體中文解讀**，十個天體、上升、天頂各有一章，最後看哪兩個天體最接近精確相位。全庫共 **14,454,336 章**，可以查宮位、核對夾角，或下載整年全文。想看自己的盤，到 [OpenFate 線上排盤][chart-zh] 輸入出生時間即可。

<p><a id="two-houses"></a>
<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/two-houses-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/two-houses-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/two-houses-dark.webp">
  <img src="docs/figures/two-houses.webp" width="100%" alt="《兩種宮制》2024 年 4 月 8 日 18:00 UTC，台北座標，上升點 307.735°。金星 4.427° 整宮制落第三宮、等宮制落第二宮；冥王星 301.967° 整宮制落第一宮、等宮制落第十二宮。">
</picture></p>

<details>
<summary><strong>換宮制，金星為什麼換了一宮？</strong>　展開說明</summary>

2024 年 4 月 8 日 18:00 UTC，日月的地心視黃經約為 19.386° 和 19.183°，兩者相距 **0.203°**。以台北座標（北緯 25.033°、東經 121.5654°）排盤，上升點約在黃經 307.735°。整宮制從水瓶座 0° 起第一宮，等宮制從上升點起第一宮。

| 天體 | 熱帶黃經 | 整宮制 | 等宮制 |
| --- | ---: | ---: | ---: |
| 金星 | 4.427° | 第三宮 | 第二宮 |
| 冥王星 | 301.967° | 第一宮 | 第十二宮 |

兩種算法使用同一組行星位置，改動的是宮頭。這個時刻取自日食日，範例計算地心日月夾角；台北座標用來求上升與宮位。[星盤原始資料](examples/eclipse.json) · [十二宮頭與逐星對照](examples/houses.json) · [計算方法](docs/method.md)

</details>

<a id="pattern-atlas"></a>

## 36 種占星圖形

26 種相位圖形、3 種群星條件、7 種全盤分布，都能在 111 萬筆星盤裡查。風箏從一個大三角開始，還要找到第四顆行星。打開成例，可以看六條邊各差幾度，再換對照盤，找出先超過容許度的那條邊。

[打開圖鑑](https://openfate-ai.github.io/astrology-engine/atlas/) · [下載年度判格索引](https://github.com/openfate-ai/astrology-engine/releases/tag/patterns-v1.0.0) · [重算全庫](atlas/)

**全庫只找到 9 筆五芒星。** 1909 年 4 月 8 日 18:30，月亮、火星、金星、冥王星、木星的十條邊都在 2° 內。往前一小時，月亮到金星變成 146.400°，與 144° 相差 2.400°。其餘九條仍過關。[18:30 成例](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T18%3A30%3A00%2B08%3A00) · [17:30 對照](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T17%3A30%3A00%2B08%3A00)

<a id="contents"></a>

| 章節 | 讀什麼 |
| :-- | :-- |
| [**01　從一章查回星盤**](#readings) | 每章解讀都附規則與盤面引用 |
| [**02　開放星盤庫**](#archive) | 1900–2026 年 111 萬張盤，按年下載 |
| [**03　開發手冊**](#developer) | JavaScript SDK、宮制比較與 MCP |
| [**04　可以拿什麼核對**](#verify) | NASA/JPL Horizons 與 Swiss Ephemeris 參考值 |
| [**05　更新紀錄**](#changelog) | 每個版本改了什麼 |
| [**06　開源範圍**](#scope) | 哪些在這個倉庫，哪些留在 OpenFate.ai |
| [**07　勘誤、貢獻與授權**](#credits) | 怎麼回報、怎麼改規則、怎麼引用 |
| [**08　關於與聯絡**](#about) | 理念、技術組成與相關倉庫 |

<a id="readings"></a>

## 01　從一章查回星盤

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/rule-trace-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/rule-trace-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/rule-trace-dark.webp">
  <img src="docs/figures/rule-trace.webp" width="100%" alt="《從一章查回星盤》相位章的規則是 we.aspect.Sun.conjunction.Moon，盤面引用 /aspects/0/bodies 為太陽與月亮，/aspects/0/separation 為 0.0892°。">
</picture>

2024 年 4 月 9 日 02:30，以固定 UTC+8 和台北座標排盤，最緊密的一組是太陽合月亮，兩者相距約 0.09°。打開「相位」一章，再展開「盤面依據」，就能核對天體名稱、實際夾角與偏差。[打開這一章][aspect] · [五種相位讀盤課](docs/aspects.md) · [逐步對讀兩張盤](corpus/READ_A_CHART.md) · [判讀原始碼](src/readings.cjs)

<a id="archive"></a>

## 02　開放星盤庫

| 版本 | 樣本 | 繁中解讀 | 年份 | 取樣方式 |
| :-- | --: | --: | :-- | :-- |
| **[成稿版 v1.0.0][release]** | **1,111,872** | **14,454,336 章** | 1900–2026 | 每天 24 個時刻，台北座標 |
| [2024 精簡索引](data/) | 4,392 | — | 2024 | 每天 12 個時刻，台北座標 |
| 變化 | ×253.2 倍 | 新增 | 1 年擴到 127 年 | 每天筆數加倍 |

資料涵蓋 **1900-01-31 至 2026-12-03**。每天取二十四個不同時刻，全期固定同一組座標與時制。每行 JSON 都存有 13 章全文、規則和盤面引用。你可以取用一章，也可以改寫公開規則後重製自己的版本。[下載 127 個年度成稿][release] · [下載與重製方法](corpus/) · [完整單盤範例](examples/reading.json)

逐章讀回年度壓縮檔，正文合計 **1,535,733,837 個字元**，含標點與空格。相同盤象可以用到同一段文字。每個年度的實際筆數、壓縮檔大小和 SHA-256 都能下載核對。[逐年清單](corpus/manifest.json) · [13 個主題的字數統計](corpus/reading-statistics.json)

<details>
<summary>2024 年的精簡索引</summary>

2024 年 366 天，每天從 00:30 起取 12 個時刻，固定 UTC+8 與台北座標。每行收日月行星的位置與落宮、上升和天頂，以及實際形成的主要相位。下載原始碼後可用 `npm run data` 重製全年。[下載 JSON Lines](data/2024.jsonl.gz) · [欄位與署名](data/README.md) · [筆數與 SHA-256](data/manifest.json)

</details>

<a id="developer"></a>

## 03　開發手冊

已有 Node.js 20 或更新版本，可以把 SDK 裝進自己的專案。

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.3.0/openfate-astrology-engine-0.3.0.tgz
npm install ./openfate-astrology-engine-0.3.0.tgz
```

在專案根目錄執行以下 JavaScript。安裝獨立套件後，把 `require('.')` 換成 `require('@openfate/astrology-engine')`。

```js
const { calculateWesternChart, compareWesternHouses } = require('.');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const chart = calculateWesternChart(input);
console.log(chart.angles, chart.aspects.find(a => a.bodies.join('/') === 'Sun/Moon'));
console.log(compareWesternHouses(input).positions.find(p => p.body === 'Venus'));
```

| 想查什麼 | 入口 |
| :-- | :-- |
| 產生全盤 13 章，核對成稿與盤面 | `readWesternChart(chart)`，MCP 提供 `read_western_chapter` |
| 日月及水星至冥王星的黃經、黃緯、星座與順逆行 | `calculateWesternChart({ datetime })` |
| 上升、天頂與十二宮位 | 加入 `latitude`、`longitude`。未提供地點時保留天體位置，宮位留空 |
| 合、六合、刑、拱、沖 | `aspects` 列出實際夾角、與精確相位的差及兩個星位的 JSON Pointer，預設容許度 6° |
| 同一時刻下兩種宮制的差異 | `compareWesternHouses(input)` 回傳兩組宮頭及逐星落宮 |
| 按星盤庫 ID 重現一筆成稿 | `readWesternSample(id)` |
| 在 AI 客戶端排盤 | `calculate_western_natal_chart`、`compare_western_houses`。[MCP 安裝](https://github.com/openfate-ai/openfate-mcp#install) |

<details>
<summary>下載整個專案，跑範例與原始資料</summary>

```sh
git clone https://github.com/openfate-ai/astrology-engine.git
cd astrology-engine
npm ci
npm run example
```

</details>

<a id="verify"></a>

## 04　可以拿什麼核對

測試附 NASA/JPL Horizons 的兩個時刻、每組 10 個天體，逐一比較地心黃經與黃緯，容許差 0.01°。上升點與天頂另外對照四組 Swiss Ephemeris 數值，涵蓋赤道、南半球與北緯 70°。參考數值隨程式存放，可離線重跑。[Horizons 參考值](data/horizons-reference.json) · [角度參考值](data/angles-reference.json) · [重跑核對](test/chart.test.cjs)

公開版使用 Astronomy Engine 2.1.19，時刻須包含 UTC 偏移，採熱帶黃道、日期真黃道座標系。固定同一個 UTC 時刻，改經緯度會影響宮頭，地心行星位置保持一致。[方法與適用範圍](docs/method.md) · [第三方來源](NOTICE.md)

<a id="changelog"></a>

## 05　更新紀錄

| 日期 | 版本 | 內容 |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.3.0 | 36 種占星圖形 · [Atlas](https://openfate-ai.github.io/astrology-engine/atlas/) |
| 2026‑12‑03 | SDK v0.2.0 | 13 章繁中解讀，每章附規則分支與盤面引用；按星盤庫 ID 重現已發布章節；線上閱讀器 |
| 2026‑12‑03 | 星盤庫 v1.0.0 | 1900–2026 年 1,111,872 張盤、14,454,336 章，按年分 127 份 |
| 2026‑12‑03 | SDK v0.1.0 | 第一版：10 個天體、5 類相位、上升與天頂、整宮制與等宮制，2024 年 4,392 筆索引 |

完整紀錄見 [Releases](https://github.com/openfate-ai/astrology-engine/releases)。

<a id="scope"></a>

## 06　開源範圍

| 在這個倉庫 | 留在 OpenFate.ai |
| :-- | :-- |
| 排盤引擎與判讀規則（MIT） | 付費完整報告 |
| 星盤庫與原創解讀（CC BY 4.0） | AI 對話與問答 |
| 線上閱讀器與五種相位讀盤課 | 帳號、點數與會員 |
| NASA/JPL Horizons 參考值、測試與重製腳本 | 八字、紫微另有倉庫 |

<a id="credits"></a>

## 07　勘誤、貢獻與授權

歡迎提 Issue 與 Pull Request。回報差異時請附時刻與 UTC 偏移、經緯度、宮制，以及預期的度數和你的資料來源。送出前請跑 `npm ci` 和 `npm test`。[回報問題][issues] · [CONTRIBUTING.md](CONTRIBUTING.md) · [行為準則](CODE_OF_CONDUCT.md)

程式碼採 [MIT](LICENSE)，OpenFate 的星盤庫、年度索引與原創解讀採 [CC BY 4.0][cc]，可商用及改作。請署名 OpenFate、連回本版與授權，並標明改動。

> 資料來源：OpenFate《西洋占星星盤庫》，[成稿版 v1.0.0][release]，採 [CC BY 4.0][cc] 授權。

<a id="about"></a>

## 08　關於與聯絡

**理念**　一張星盤的每個度數都該對得上天文資料，每段解讀都該查得到是哪個相位、哪條規則。所以星曆、規則和整個星盤庫都公開，任何人都能重排、挑錯、改寫。

**技術組成**　JavaScript（CommonJS，附 TypeScript 宣告）· Astronomy Engine 2.1.19 · NASA/JPL Horizons 與 Swiss Ephemeris 參考值 · GitHub Pages 靜態閱讀器 · [OpenFate MCP][mcp]

**相關倉庫**　[八字引擎](https://github.com/openfate-ai/bazi-engine) · [紫微引擎](https://github.com/openfate-ai/ziwei-engine) · [占星引擎](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**聯絡**　問題與建議請開 [GitHub Issue][issues]。想排自己的盤，到 [OpenFate 線上排盤][chart-zh]。

[回本頁目錄](#contents) · [線上讀盤][reader] · [简体中文](README.zh-Hans.md) · [English](README.en.md)

[reader]: https://openfate-ai.github.io/astrology-engine/
[aspect]: https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect
[release]: https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0
[issues]: https://github.com/openfate-ai/astrology-engine/issues
[cc]: https://creativecommons.org/licenses/by/4.0/
[mcp]: https://github.com/openfate-ai/openfate-mcp
[chart-zh]: https://openfate.ai/zh-hant/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
[chart-en]: https://openfate.ai/en/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
