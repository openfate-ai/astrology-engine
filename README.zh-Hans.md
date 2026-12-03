<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/hero-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/hero-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/hero-zh-dark.webp">
  <img src="docs/figures/hero-zh.webp" width="100%" alt="OpenFate 西洋占星引擎 v0.3.0。10 个天体、整宫制与等宫制、111 万张星盘库。">
</picture>

<p align="center">
  <a href="https://github.com/openfate-ai/astrology-engine/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/openfate-ai/astrology-engine?style=flat-square&label=release&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="https://github.com/openfate-ai/astrology-engine/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/openfate-ai/astrology-engine/ci.yml?branch=main&style=flat-square&label=tests&labelColor=0e0e0d&color=eaeaea"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://creativecommons.org/licenses/by/4.0/"><img alt="Data: CC BY 4.0" src="https://img.shields.io/badge/data-CC%20BY%204.0-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
  <a href="https://openfate-ai.github.io/astrology-engine/"><img alt="Online reader" src="https://img.shields.io/badge/reader-online-eaeaea?style=flat-square&labelColor=0e0e0d"></a>
</p>

<p align="center"><a href="https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect"><strong>在线读盘</strong></a>　·　<a href="docs/aspects.md">五种相位读盘课</a>　·　<a href="https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0">下载星盘库</a>　·　<a href="#pattern-atlas">36 种占星图形</a>　·　<a href="#developer">开发手册</a>　·　<a href="README.md">繁體中文</a>　·　<a href="README.en.md">English</a></p>

<p align="center"><em>星历来源、宫制与判读规则全部公开：可以查证，可以改写，也可以重算整个星盘库。</em></p>

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/stats-zh-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/stats-zh-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/stats-zh-dark.webp">
  <img src="docs/figures/stats-zh.webp" width="100%" alt="1,111,872 个出生时刻、14,454,336 章繁中解读、5 类主要相位、1900 至 2026 年每小时采样。">
</picture>

从 **1,111,872 个出生时刻**读西洋占星。每张星盘有 **13 章繁体中文解读**，十个天体、上升、天顶各有一章，最后看哪两个天体最接近精确相位。全库共 **14,454,336 章**，可以查宫位、核对夹角，或下载整年全文。想看自己的盘，到 [OpenFate 在线排盘][chart-zh] 输入出生时间即可。

<p><a id="two-houses"></a>
<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/two-houses-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/two-houses-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/two-houses-dark.webp">
  <img src="docs/figures/two-houses.webp" width="100%" alt="《两种宫制》2024 年 4 月 8 日 18:00 UTC，台北座标，上升点 307.735°。金星 4.427° 整宫制落第三宫、等宫制落第二宫；冥王星 301.967° 整宫制落第一宫、等宫制落第十二宫。">
</picture></p>

<details>
<summary><strong>换宫制，金星为什么换了一宫？</strong>　展开说明</summary>

2024 年 4 月 8 日 18:00 UTC，日月的地心视黄经约为 19.386° 和 19.183°，两者相距 **0.203°**。以台北座标（北纬 25.033°、东经 121.5654°）排盘，上升点约在黄经 307.735°。整宫制从水瓶座 0° 起第一宫，等宫制从上升点起第一宫。

| 天体 | 热带黄经 | 整宫制 | 等宫制 |
| --- | ---: | ---: | ---: |
| 金星 | 4.427° | 第三宫 | 第二宫 |
| 冥王星 | 301.967° | 第一宫 | 第十二宫 |

两种算法使用同一组行星位置，改动的是宫头。这个时刻取自日食日，范例计算地心日月夹角；台北座标用来求上升与宫位。[星盘原始数据](examples/eclipse.json) · [十二宫头与逐星对照](examples/houses.json) · [计算方法](docs/method.md)

</details>

<a id="pattern-atlas"></a>

## 36 种占星图形

26 种相位图形、3 种群星条件、7 种全盘分布，都可以在 111 万笔星盘里查。以风筝为例，先找到一个大三角，再看第四颗行星如何与它相连。点开成例能看到六条边的角度和偏差，换一张对照盘就能找到超出容许度的边。

[打开图鉴](https://openfate-ai.github.io/astrology-engine/atlas/) · [下载年度判格索引](https://github.com/openfate-ai/astrology-engine/releases/tag/patterns-v1.0.0) · [重算全库](atlas/)

**全库只找到 9 笔五芒星。** 1909 年 4 月 8 日 18:30，五颗行星之间的十条边都在 2° 以内。提前一小时，月亮到金星的角距变为 146.400°，超过 144° 边的容许度。其余九条仍成立。[18:30 成例](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T18%3A30%3A00%2B08%3A00) · [17:30 对照](https://openfate-ai.github.io/astrology-engine/atlas/#rule=pentagram&id=1909-04-08T17%3A30%3A00%2B08%3A00)

<a id="contents"></a>

| 章节 | 读什么 |
| :-- | :-- |
| [**01　从一章查回星盘**](#readings) | 每章解读都附规则与盘面引用 |
| [**02　开放星盘库**](#archive) | 1900–2026 年 111 万张盘，按年下载 |
| [**03　开发手册**](#developer) | JavaScript SDK、宫制比较与 MCP |
| [**04　可以拿什么核对**](#verify) | NASA/JPL Horizons 与 Swiss Ephemeris 参考值 |
| [**05　更新纪录**](#changelog) | 每个版本改了什么 |
| [**06　开源范围**](#scope) | 哪些在这个仓库，哪些留在 OpenFate.ai |
| [**07　勘误、贡献与授权**](#credits) | 怎么回报、怎么改规则、怎么引用 |
| [**08　关于与联系**](#about) | 理念、技术组成与相关仓库 |

<a id="readings"></a>

## 01　从一章查回星盘

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 700px)" srcset="docs/figures/rule-trace-small-dark.webp">
  <source media="(max-width: 700px)" srcset="docs/figures/rule-trace-small.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/figures/rule-trace-dark.webp">
  <img src="docs/figures/rule-trace.webp" width="100%" alt="《从一章查回星盘》相位章的规则是 we.aspect.Sun.conjunction.Moon，盘面引用 /aspects/0/bodies 为太阳与月亮，/aspects/0/separation 为 0.0892°。">
</picture>

2024 年 4 月 9 日 02:30，以固定 UTC+8 和台北座标排盘，最紧密的一组是太阳合月亮，两者相距约 0.09°。打开「相位」一章，再展开「盘面依据」，就能核对天体名称、实际夹角与偏差。[打开这一章][aspect] · [五种相位读盘课](docs/aspects.md) · [逐步对读两张盘](corpus/READ_A_CHART.md) · [判读原代码](src/readings.cjs)

<a id="archive"></a>

## 02　开放星盘库

| 版本 | 样本 | 繁中解读 | 年份 | 采样方式 |
| :-- | --: | --: | :-- | :-- |
| **[成稿版 v1.0.0][release]** | **1,111,872** | **14,454,336 章** | 1900–2026 | 每天 24 个时刻，台北座标 |
| [2024 精简索引](data/) | 4,392 | — | 2024 | 每天 12 个时刻，台北座标 |
| 变化 | ×253.2 倍 | 添加 | 1 年扩到 127 年 | 每天笔数加倍 |

数据涵盖 **1900-01-31 至 2026-12-03**。每天取二十四个不同时刻，全期固定同一组座标与时制。每行 JSON 都存有 13 章全文、规则和盘面引用。你可以取用一章，也可以改写公开规则后重制自己的版本。[下载 127 个年度成稿][release] · [下载与重制方法](corpus/) · [完整单盘范例](examples/reading.json)

逐章读回年度压缩档，正文合计 **1,535,733,837 个字符**，含标点与空格。相同盘象可以用到同一段文本。每个年度的实际笔数、压缩档大小和 SHA-256 都能下载核对。[逐年清单](corpus/manifest.json) · [13 个主题的字数统计](corpus/reading-statistics.json)

<details>
<summary>2024 年的精简索引</summary>

2024 年 366 天，每天从 00:30 起取 12 个时刻，固定 UTC+8 与台北座标。每行收日月行星的位置与落宫、上升和天顶，以及实际形成的主要相位。下载原代码后可用 `npm run data` 重制全年。[下载 JSON Lines](data/2024.jsonl.gz) · [字段与署名](data/README.md) · [笔数与 SHA-256](data/manifest.json)

</details>

<a id="developer"></a>

## 03　开发手册

已有 Node.js 20 或更新版本，可以把 SDK 装进自己的项目。

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.3.0/openfate-astrology-engine-0.3.0.tgz
npm install ./openfate-astrology-engine-0.3.0.tgz
```

在项目根目录运行以下 JavaScript。安装独立套件后，把 `require('.')` 换成 `require('@openfate/astrology-engine')`。

```js
const { calculateWesternChart, compareWesternHouses } = require('.');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const chart = calculateWesternChart(input);
console.log(chart.angles, chart.aspects.find(a => a.bodies.join('/') === 'Sun/Moon'));
console.log(compareWesternHouses(input).positions.find(p => p.body === 'Venus'));
```

| 想查什么 | 入口 |
| :-- | :-- |
| 产生全盘 13 章，核对成稿与盘面 | `readWesternChart(chart)`，MCP 提供 `read_western_chapter` |
| 日月及水星至冥王星的黄经、黄纬、星座与顺逆行 | `calculateWesternChart({ datetime })` |
| 上升、天顶与十二宫位 | 加入 `latitude`、`longitude`。未提供地点时保留天体位置，宫位留空 |
| 合、六合、刑、拱、冲 | `aspects` 列出实际夹角、与精确相位的差及两个星位的 JSON Pointer，缺省容许度 6° |
| 同一时刻下两种宫制的差异 | `compareWesternHouses(input)` 回传两组宫头及逐星落宫 |
| 按星盘库 ID 重现一笔成稿 | `readWesternSample(id)` |
| 在 AI 客户端排盘 | `calculate_western_natal_chart`、`compare_western_houses`。[MCP 安装](https://github.com/openfate-ai/openfate-mcp#install) |

<details>
<summary>下载整个项目，跑范例与原始数据</summary>

```sh
git clone https://github.com/openfate-ai/astrology-engine.git
cd astrology-engine
npm ci
npm run example
```

</details>

<a id="verify"></a>

## 04　可以拿什么核对

测试附 NASA/JPL Horizons 的两个时刻、每组 10 个天体，逐一比较地心黄经与黄纬，容许差 0.01°。上升点与天顶另外对照四组 Swiss Ephemeris 数值，涵盖赤道、南半球与北纬 70°。参考数值随程序存放，可脱机重跑。[Horizons 参考值](data/horizons-reference.json) · [角度参考值](data/angles-reference.json) · [重跑核对](test/chart.test.cjs)

公开版使用 Astronomy Engine 2.1.19，时刻须包含 UTC 偏移，采热带黄道、日期真黄道座标系。固定同一个 UTC 时刻，改经纬度会影响宫头，地心行星位置保持一致。[方法与适用范围](docs/method.md) · [第三方来源](NOTICE.md)

<a id="changelog"></a>

## 05　更新纪录

| 日期 | 版本 | 内容 |
| :-- | :-- | :-- |
| 2026‑12‑03 | SDK v0.3.0 | 36 种占星图形 · [Atlas](https://openfate-ai.github.io/astrology-engine/atlas/) |
| 2026‑12‑03 | SDK v0.2.0 | 13 章繁中解读，每章附规则分支与盘面引用；按星盘库 ID 重现已发布章节；在线阅读器 |
| 2026‑12‑03 | 星盘库 v1.0.0 | 1900–2026 年 1,111,872 张盘、14,454,336 章，按年分 127 份 |
| 2026‑12‑03 | SDK v0.1.0 | 第一版：10 个天体、5 类相位、上升与天顶、整宫制与等宫制，2024 年 4,392 笔索引 |

完整纪录见 [Releases](https://github.com/openfate-ai/astrology-engine/releases)。

<a id="scope"></a>

## 06　开源范围

| 在这个仓库 | 留在 OpenFate.ai |
| :-- | :-- |
| 排盘引擎与判读规则（MIT） | 付费完整报告 |
| 星盘库与原创解读（CC BY 4.0） | AI 对话与问答 |
| 在线阅读器与五种相位读盘课 | 帐号、点数与会员 |
| NASA/JPL Horizons 参考值、测试与重制脚本 | 八字、紫微另有仓库 |

<a id="credits"></a>

## 07　勘误、贡献与授权

欢迎提 Issue 与 Pull Request。回报差异时请附时刻与 UTC 偏移、经纬度、宫制，以及预期的度数和你的数据源。送出前请跑 `npm ci` 和 `npm test`。[回报问题][issues] · [CONTRIBUTING.md](CONTRIBUTING.md) · [行为准则](CODE_OF_CONDUCT.md)

代码采 [MIT](LICENSE)，OpenFate 的星盘库、年度索引与原创解读采 [CC BY 4.0][cc]，可商用及改作。请署名 OpenFate、连回本版与授权，并标明改动。

> 数据源：OpenFate《西洋占星星盘库》，[成稿版 v1.0.0][release]，采 [CC BY 4.0][cc] 授权。

<a id="about"></a>

## 08　关于与联系

**理念**　一张星盘的每个度数都该对得上天文数据，每段解读都该查得到是哪个相位、哪条规则。所以星历、规则和整个星盘库都公开，任何人都能重排、挑错、改写。

**技术组成**　JavaScript（CommonJS，附 TypeScript 声明）· Astronomy Engine 2.1.19 · NASA/JPL Horizons 与 Swiss Ephemeris 参考值 · GitHub Pages 静态阅读器 · [OpenFate MCP][mcp]

**相关仓库**　[八字引擎](https://github.com/openfate-ai/bazi-engine) · [紫微引擎](https://github.com/openfate-ai/ziwei-engine) · [占星引擎](https://github.com/openfate-ai/astrology-engine) · [MCP](https://github.com/openfate-ai/openfate-mcp)

**联系**　问题与建议请开 [GitHub Issue][issues]。想排自己的盘，到 [OpenFate 在线排盘][chart-zh]。

[回本页目录](#contents) · [在线读盘][reader] · [繁體中文](README.md) · [English](README.en.md)

[reader]: https://openfate-ai.github.io/astrology-engine/
[aspect]: https://openfate-ai.github.io/astrology-engine/#date=2024-04-09&hour=2&chapter=aspect
[release]: https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0
[issues]: https://github.com/openfate-ai/astrology-engine/issues
[cc]: https://creativecommons.org/licenses/by/4.0/
[mcp]: https://github.com/openfate-ai/openfate-mcp
[chart-zh]: https://openfate.ai/zh-hans/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
[chart-en]: https://openfate.ai/en/astro-chart?utm_source=github&utm_medium=readme&utm_campaign=astrology_engine
