# OpenFate 西洋占星引擎

把一個出生時刻排成熱帶黃道星盤。**10 個天體、5 類主要相位、12 宮**，計算在本機完成。每條相位都附兩個黃經的資料位置，整宮制與等宮制可以在同一張盤上對讀。開放索引另收錄 **4,392 筆**固定時刻樣本。

[English](README.en.md) · [五種相位讀盤課](docs/aspects.md) · [看完整星盤](examples/eclipse.json) · [下載年度索引](data/2024.jsonl.gz) · [OpenFate MCP](https://github.com/openfate-ai/openfate-mcp#tools)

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

## 在本機排一張盤

已有 Node.js 20 或更新版本，可以把 SDK 裝進自己的專案。

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.1.0/openfate-astrology-engine-0.1.0.tgz
npm install ./openfate-astrology-engine-0.1.0.tgz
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
| 日月及水星至冥王星的黃經、黃緯、星座與順逆行 | `calculateWesternChart({ datetime })` |
| 上升、天頂與十二宮位 | 加入 `latitude`、`longitude`。未提供地點時保留天體位置，宮位留空。 |
| 合、六合、刑、拱、沖 | `aspects` 列出實際夾角、與精確相位的差及兩個星位的 JSON Pointer。預設容許度 6°。 |
| 同一時刻下兩種宮制的差異 | `compareWesternHouses(input)` 回傳兩組宮頭及逐星落宮。 |
| 在 AI 客戶端排盤 | `calculate_western_natal_chart`、`compare_western_houses`。[MCP 安裝](https://github.com/openfate-ai/openfate-mcp#install) |

## 可以拿什麼核對？

測試附 NASA/JPL Horizons 的兩個時刻、每組 10 個天體，逐一比較地心黃經與黃緯，容許差 0.01°。上升點與天頂另外對照四組 Swiss Ephemeris 數值，涵蓋赤道、南半球與北緯 70°。參考數值隨程式存放，可離線重跑。[Horizons 參考值](data/horizons-reference.json) · [角度參考值](data/angles-reference.json) · [重跑核對](test/chart.test.cjs)

公開版使用 Astronomy Engine 2.1.19，時刻須包含 UTC 偏移，採熱帶黃道、日期真黃道座標系。固定同一個 UTC 時刻，改經緯度會影響宮頭，地心行星位置保持一致。[方法與適用範圍](docs/method.md) · [第三方來源](NOTICE.md)

## 4,392 筆樣本怎麼算？

2024 年 366 天，每天從 00:30 起取 12 個時刻，固定 UTC+8 與上述台北座標。每行收日月行星的位置與落宮、上升和天頂，以及實際形成的主要相位。[下載 JSON Lines](data/2024.jsonl.gz) · [欄位與署名](data/README.md) · [筆數與 SHA-256](data/manifest.json)

程式碼採 [MIT](LICENSE)，OpenFate 的年度索引與原創命例資料採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。回報差異時請附時刻、UTC 偏移、座標、宮制與預期度數。[回報問題](https://github.com/openfate-ai/astrology-engine/issues)
