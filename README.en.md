<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-en-dark.webp">
  <img src="docs/figures/hero-en.webp" width="100%" alt="OpenFate Western Astrology Engine v0.3.0. Ten bodies, Whole Sign and Equal houses, 1.11 million charts.">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/astrology-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/astrology-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/astrology-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/astrology-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/astrology-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect"><strong>Read a chart</strong></a>　·　<a href="docs/aspects.md">Five-aspect lesson</a>　·　<a href="https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0">Download the corpus</a>　·　<a href="#pattern-atlas">36 Western chart patterns</a>　·　<a href="#developer">Developer guide</a>　·　<a href="README.md">繁體中文</a>　·　<a href="README.zh-Hans.md">简体中文</a></p>

<p align="center"><em>Every ephemeris source, house system and reading rule is public: check it, change it, and rebuild the whole corpus.</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-en-dark.webp">
  <img src="docs/figures/stats-en.webp" width="100%" alt="1,111,872 birth moments, 14,454,336 reading chapters, 5 major aspects, sampled hourly from 1900 to 2026.">
</picture>

Explore **1,111,872 distinct hourly Western natal charts**, each with **thirteen Traditional Chinese chapters** on the ten bodies, the Ascendant, the Midheaven and the closest major aspect: **14,454,336 chapters** from January 31, 1900 through December 3, 2026. Each chapter includes its rule and pointers to its chart evidence. To chart your own birth time, use [OpenFate][chart-en].

<p><a id="two-houses"></a>
<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/two-houses-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/two-houses-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/two-houses-dark.webp">
  <img src="docs/figures/two-houses.webp" width="100%" alt="Two house systems. 18:00 UTC on April 8, 2024, Taipei, Ascendant 307.735°. Venus (4.427°) is in house 3 under Whole Sign and house 2 under Equal; Pluto (301.967°) moves from house 1 to house 12.">
</picture></p>

<details>
<summary><strong>One sky, two house systems</strong>　Read the explanation</summary>

At 18:00 UTC on April 8, 2024 the geocentric Sun and Moon were at tropical longitudes 19.386° and 19.183°, **0.203°** apart. For the Taipei coordinates (25.033° N, 121.5654° E), the Ascendant was 307.735°. Whole Sign starts house one at 300°. Equal starts at the Ascendant.

| Body | Tropical longitude | Whole Sign | Equal |
| --- | ---: | ---: | ---: |
| Venus | 4.427° | house 3 | house 2 |
| Pluto | 301.967° | house 1 | house 12 |

The celestial longitudes in both charts are identical; only the cusps move. [Full chart](examples/eclipse.json) · [Both sets of cusps](examples/houses.json) · [Method](docs/method.md)

</details>

<a id="pattern-atlas"></a>

## 36 Western chart patterns

Choose from 26 aspect figures, three stellium or conjunction rules and seven whole-chart distributions. A Kite links a Grand Trine to a fourth planet. The atlas shows the six angles, the allowed orbs and the first edge that fails on a comparison chart.

[Explore the atlas](https://openfate-ai.github.io/astrology-engine/atlas/) · [Download the annual pattern indexes](https://github.com/openfate-ai/astrology-engine/releases/tag/patterns-v1.0.0) · [Reproduce the counts](atlas/)

**Only nine sampled hours form a pentagram.** On 8 April 1909 at 18:30 UTC+8, all ten links between the Moon, Mars, Venus, Pluto and Jupiter fall within 2°. One hour earlier, the Moon–Venus separation is 146.400°, 2.400° from the required 144°. The other nine links still pass. [18:30 match](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T18%3A30%3A00%2B08%3A00) · [17:30 comparison](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T17%3A30%3A00%2B08%3A00)

<a id="contents"></a>

| Section | What you will find |
| :-- | :-- |
| [**01　From a chapter back to the chart**](#readings) | Every chapter carries its rule and chart pointers |
| [**02　Open corpus**](#archive) | 1.11M charts, 1900–2026, by year |
| [**03　Developer guide**](#developer) | JavaScript SDK, house comparison and MCP |
| [**04　Reference measurements**](#verify) | NASA/JPL Horizons and Swiss Ephemeris checks |
| [**05　Changelog**](#changelog) | What each release changed |
| [**06　Open-source scope**](#scope) | What lives here and what stays on OpenFate.ai |
| [**07　Corrections, contributing and licensing**](#credits) | How to report, change rules and cite |
| [**08　About and contact**](#about) | Mission, stack and related repositories |

<a id="readings"></a>

## 01　From a chapter back to the chart

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/rule-trace-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/rule-trace-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/rule-trace-dark.webp">
  <img src="docs/figures/rule-trace.webp" width="100%" alt="Rule trace. The aspect chapter uses rule we.aspect.Sun.conjunction.Moon and points to /aspects/0/bodies (Sun, Moon) and /aspects/0/separation (0.0892°).">
</picture>

At 02:30 on April 9, 2024 (fixed +08:00, Taipei), the tightest aspect is the Sun conjunct the Moon, about 0.09° apart. Call `readWesternChart(chart)` to reproduce the thirteen chapters. Each one names its rule branch and lists JSON Pointers into the chart, so a paragraph can be traced to the bodies and separation it read. [Open this chapter][aspect] · [Five-aspect lesson](docs/aspects.md) · [Full example](examples/reading.json) · [Reading rules](src/readings.cjs)

<a id="archive"></a>

## 02　Open corpus

| Edition | Samples | Reading chapters | Years | Sampling |
| :-- | --: | --: | :-- | :-- |
| **[v1.0.0][release]** | **1,111,872** | **14,454,336** | 1900–2026 | 24 moments a day, Taipei |
| [2024 index](data/) | 4,392 | — | 2024 | 12 moments a day, Taipei |
| Change | ×253.2 | new | 1 year → 127 years | twice as many per day |

The edition samples 24 distinct hours per day with a fixed +08:00 offset, Taipei coordinates, Whole Sign houses and a 6° orb. Every JSON line stores the 13 full chapters, their rules and chart pointers. [Download the 127 annual files][release] · [Reproduce the edition](corpus/)

The published chapter bodies contain **1,535,733,837 Unicode code points**, including punctuation and whitespace. Similar placements can share text. [SHA-256 and counts by year](corpus/manifest.json) · [Text lengths by topic](corpus/reading-statistics.json)

<details>
<summary>The 2024 index</summary>

The fixed 2024 archive samples twelve times per day at one location. Each row records body positions and houses, the angles and the major aspects formed. Run `npm run data` to reproduce it. [Annual index](data/2024.jsonl.gz) · [Dataset and attribution](data/README.md) · [Manifest](data/manifest.json)

</details>

<a id="developer"></a>

## 03　Developer guide

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.3.0/openfate-astrology-engine-0.3.0.tgz
npm install ./openfate-astrology-engine-0.3.0.tgz
```

Run this from the repository root. After installing the package, replace `require('.')` with `require('@openfate/astrology-engine')`.

```js
const { calculateWesternChart, compareWesternHouses } = require('.');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const chart = calculateWesternChart(input);
console.log(chart.angles, chart.aspects.find(a => a.bodies.join('/') === 'Sun/Moon'));
console.log(compareWesternHouses(input).positions.find(p => p.body === 'Venus'));
```

| If you want to… | Call |
| :-- | :-- |
| Generate all 13 chapters and check them against the chart | `readWesternChart(chart)`; MCP: `read_western_chapter` |
| Longitude, latitude, sign and retrograde state for the Sun, Moon and Mercury–Pluto | `calculateWesternChart({ datetime })` |
| Ascendant, Midheaven and twelve houses | Add `latitude` and `longitude`. Without a place, houses and angles stay empty |
| Conjunction, sextile, square, trine, opposition | `aspects` lists separation, deviation from exact and two JSON Pointers; default orb 6° |
| Compare two house systems at one moment | `compareWesternHouses(input)` returns both sets of cusps and each body's house |
| Reproduce a published chapter by corpus ID | `readWesternSample(id)` |
| Call it from an AI client | `calculate_western_natal_chart`, `compare_western_houses`. [MCP install](https://github.com/openfate-ai/openfate-mcp#install) |

The SDK and MCP calculate locally without an API key and include TypeScript declarations. [Declarations](src/index.d.ts)

<details>
<summary>Clone the repository and run the examples</summary>

```sh
git clone https://github.com/openfate-ai/astrology-engine.git
cd astrology-engine
npm ci
npm run example
```

</details>

<a id="verify"></a>

## 04　Reference measurements

The offline suite checks longitude and latitude for ten bodies at two NASA/JPL Horizons epochs, and the Ascendant and Midheaven at four Swiss Ephemeris reference locations, including the equator, the southern hemisphere and 70° N. The angular tolerance is 0.01°. [Horizons reference](data/horizons-reference.json) · [Angle reference](data/angles-reference.json) · [Regression cases](test/chart.test.cjs)

The public profile uses Astronomy Engine 2.1.19, requires an explicit UTC offset and uses the tropical zodiac in true ecliptic-of-date coordinates. At a fixed UTC instant, changing the coordinates moves the cusps while geocentric positions stay the same. [Method and scope](docs/method.md) · [Third-party notices](NOTICE.md)

<a id="changelog"></a>

## 05　Changelog

| Date | Version | What changed |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.3.0 | 36 Western chart patterns · [Atlas](https://openfate-ai.github.io/astrology-engine/atlas/) |
| 2026‑12‑03 | SDK v0.2.0 | Thirteen Traditional Chinese chapters with rule branch and chart pointers; reproduce published chapters by corpus ID; online reader |
| 2026‑12‑03 | Corpus v1.0.0 | 1,111,872 charts and 14,454,336 chapters, 1900–2026, in 127 annual files |
| 2026‑12‑03 | SDK v0.1.0 | First release: ten bodies, five aspects, angles, Whole Sign and Equal houses, and a 4,392-row 2024 index |

Full history: [Releases](https://github.com/openfate-ai/astrology-engine/releases).

<a id="scope"></a>

## 06　Open-source scope

| In this repository | Stays on OpenFate.ai |
| :-- | :-- |
| Chart engine and reading rules (MIT) | Paid full reports |
| Corpus and original readings (CC BY 4.0) | AI chat and Q&A |
| Online reader and the five-aspect lesson | Accounts, points and membership |
| NASA/JPL Horizons references, tests and rebuild scripts | Bazi and Zi Wei live in their own repositories |

<a id="credits"></a>

## 07　Corrections, contributing and licensing

Issues and pull requests are welcome. When you report a discrepancy, include the instant and UTC offset, latitude and longitude, house system, the degree you expected and your source. Run `npm ci` and `npm test` before opening a pull request. [Report an issue][issues] · [CONTRIBUTING.md](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

The code uses [MIT](LICENSE). OpenFate's corpus, annual index and original readings use [CC BY 4.0][cc], which permits commercial reuse and adaptation. Credit OpenFate, link to the source and license, and identify any changes.

<a id="about"></a>

## 08　About and contact

**Mission**　Every degree in a chart should match astronomical data, and every paragraph should point to the aspect and rule behind it. So the ephemeris, the rules and the whole corpus are public, for anyone to recompute, challenge or rewrite.

**Stack**　JavaScript (CommonJS with TypeScript declarations) · Astronomy Engine 2.1.19 · NASA/JPL Horizons and Swiss Ephemeris references · static reader on GitHub Pages · [OpenFate MCP][mcp]

**Related**　[Bazi engine](https://github.com/openfate-ai/bazi-engine) · [Zi Wei engine](https://github.com/openfate-ai/ziwei-engine) · [Astrology engine](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**Contact**　Questions and suggestions: open a [GitHub issue][issues]. To chart your own birth time, use [OpenFate][chart-en].

[Back to contents](#contents) · [Read a chart][reader] · [繁體中文](README.md) · [简体中文](README.zh-Hans.md)

[reader]: https://openfate-ai.github.io/astrology-engine/
[aspect]: https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect
[release]: https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0
[issues]: https://github.com/openfate-ai/astrology-engine/issues
[cc]: https://creativecommons.org/licenses/by/4.0/
[mcp]: https://github.com/openfate-ai/openfate-mcp
[chart-zh]: https://openfate.ai/zh-hant/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
[chart-en]: https://openfate.ai/en/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
