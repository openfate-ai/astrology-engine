<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-en-dark.webp">
  <img src="docs/figures/hero-en.webp" width="100%" alt="OpenFate Western Astrology Engine v0.2.0. Ten bodies, Whole Sign and Equal houses, 1.11 million charts.">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/astrology-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/astrology-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/astrology-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/astrology-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/astrology-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="README.md">繁體中文</a>　·　<a href="README.zh-Hans.md">简体中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>Every ephemeris source, house system and reading rule is public: check it, change it, and rebuild the whole corpus.</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-en-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-en-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-en-dark.webp">
  <img src="docs/figures/stats-en.webp" width="100%" alt="1,111,872 birth moments, 14,454,336 reading chapters, 5 major aspects, sampled hourly from 1900 to 2026.">
</picture>

Explore 1,111,872 distinct hourly Western natal charts with thirteen Traditional Chinese chapters on the ten bodies, the Ascendant, the Midheaven and the closest major aspect. The 127 annual downloads contain **14,454,336 full chapters** from January 31, 1900 through December 3, 2026. Each chapter includes its rule and pointers to its chart evidence.

[Read a worked chart](https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect) · [Download the annual files](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0) · [Worked comparison in Chinese](corpus/READ_A_CHART.md) · [Reproduce the edition](corpus/) · [繁體中文](README.md)

<picture><source media="(max-width: 670px)" srcset="docs/chart-small.webp"><img width="100%" src="docs/chart.webp" alt="At 18:00 UTC on April 8, 2024, the Sun and Moon were 0.203 degrees apart. At the Taipei coordinates Venus moves from house 3 to house 2 when switching from Whole Sign to Equal houses."></picture>

## One sky, two house systems

At 18:00 UTC on April 8, 2024 the geocentric Sun and Moon were at tropical longitudes 19.386° and 19.183°. For the Taipei coordinates (25.033° N, 121.5654° E), the Ascendant was 307.735°. Whole Sign starts house one at 300°. Equal starts at the Ascendant. This changes Venus (4.427°) from house three to two and Pluto (301.967°) from house one to twelve. The celestial longitudes in both charts are identical. [Full chart](examples/eclipse.json) · [Both sets of cusps](examples/houses.json)

Call `readWesternChart(chart)` on a chart calculated with both coordinates. The edition samples 24 distinct hours per day with a fixed +08:00 offset, Taipei coordinates, Whole Sign houses and a 6° orb. [Full example](examples/reading.json)

The published chapter bodies contain **1,535,733,837 Unicode code points**, including punctuation and whitespace. Similar placements can share text. [SHA-256 and counts by year](corpus/manifest.json) · [Text lengths by topic](corpus/reading-statistics.json)

## Run locally

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.2.0/openfate-astrology-engine-0.2.0.tgz
npm install ./openfate-astrology-engine-0.2.0.tgz
```

To run the examples with their original fixtures, clone the repository.

```sh
git clone https://github.com/openfate-ai/astrology-engine.git
cd astrology-engine
npm ci
npm run example
```

```js
const { calculateWesternChart, compareWesternHouses } = require('.');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
console.log(calculateWesternChart(input).aspects);
console.log(compareWesternHouses(input).positions);
```

Use a Gregorian date in 1900–2099, a time, and an explicit UTC offset. Without coordinates the SDK returns planetary positions and aspects with no houses or angles. The five major aspects use a uniform 6° orb by default. Each match reports the measured separation, deviation from exactitude and two JSON Pointers. [Calculation conventions](docs/method.md) · [TypeScript declarations](src/index.d.ts)

Use `calculate_western_natal_chart` and `compare_western_houses` from the [OpenFate MCP server](https://github.com/openfate-ai/openfate-mcp#tools). The SDK and MCP calculate locally without an API key.

## Reference measurements and archive

The offline suite checks longitude and latitude for ten bodies at two NASA/JPL Horizons epochs, and the Ascendant and Midheaven at four Swiss Ephemeris reference locations. The angular tolerance for these fixtures is 0.01°. [Horizons reference](data/horizons-reference.json) · [Angle reference](data/angles-reference.json) · [Regression cases](test/chart.test.cjs)

The fixed 2024 archive samples twelve times per day at one location. Run `npm run data` to reproduce it, `npm test` to check the contracts and `npm run build` to check the TypeScript declarations and npm package. [Annual index](data/2024.jsonl.gz) · [Manifest](data/manifest.json)

The code uses [MIT](LICENSE). OpenFate's synthetic chart data uses [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Third-party notices](NOTICE.md)

## Dataset at a glance

| Edition | Samples | Reading chapters | Years | Sampling |
| :-- | --: | --: | :-- | :-- |
| **[v1.0.0](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0)** | **1,111,872** | **14,454,336** | 1900–2026 | 24 moments a day, Taipei |
| [2024 index](data/) | 4,392 | — | 2024 | 12 moments a day, Taipei |
| Change | ×253.2 | new | 1 year → 127 years | twice as many per day |

## Changelog

| Date | Version | What changed |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.2.0 | Thirteen Traditional Chinese chapters with rule branch and chart pointers; reproduce published chapters by corpus ID; online reader |
| 2026‑12‑03 | Corpus v1.0.0 | 1,111,872 charts and 14,454,336 chapters, 1900–2026, in 127 annual files |
| 2026‑12‑03 | SDK v0.1.0 | First release: ten bodies, five aspects, angles, Whole Sign and Equal houses, and a 4,392-row 2024 index |

Full history: [Releases](https://github.com/openfate-ai/astrology-engine/releases).

## Open-source scope

| In this repository | Stays on OpenFate.ai |
| :-- | :-- |
| Chart engine and reading rules (MIT) | Paid full reports |
| Corpus and original readings (CC BY 4.0) | AI chat and Q&A |
| Online reader and the five-aspect lesson | Accounts, points and membership |
| NASA/JPL Horizons references, tests and rebuild scripts | Other systems such as Bazi have their own repositories |

## Contributing

Issues and pull requests are welcome. When you report a discrepancy, include the instant and UTC offset, latitude and longitude, house system, the degree you expected and your source. Run `npm ci` and `npm test` before opening a pull request. Details: [CONTRIBUTING.md](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

## About and contact

**Mission**　Every degree in a chart should match astronomical data, and every paragraph should point to the aspect and rule behind it. So the ephemeris, the rules and the whole corpus are public, for anyone to recompute, challenge or rewrite.

**Stack**　JavaScript (CommonJS with TypeScript declarations) · Astronomy Engine 2.1.19 · NASA/JPL Horizons and Swiss Ephemeris references · static reader on GitHub Pages · [OpenFate MCP](https://github.com/openfate-ai/openfate-mcp)

**Related**　[Bazi engine](https://github.com/openfate-ai/bazi-engine) · [Zi Wei engine](https://github.com/openfate-ai/ziwei-engine) · [Astrology engine](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**Contact**　Questions and suggestions: open a [GitHub issue](https://github.com/openfate-ai/astrology-engine/issues). To chart your own birth time, use [OpenFate](https://openfate.ai/en/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine).
