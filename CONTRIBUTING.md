# 參與貢獻 · Contributing

[繁體中文](#繁體中文) · [English](#english)

## 繁體中文

謝謝你願意幫忙。這個倉庫收三種貢獻：排盤差異、解讀規則修改、文件與範例。

### 1. 回報排盤差異

請開 [Issue](https://github.com/openfate-ai/astrology-engine/issues)，附上能重現的資料：

- 時刻與 UTC 偏移
- 緯度與經度（東經、北緯為正）
- 宮制（整宮制或等宮制）與相位容許度
- 你預期的度數、引擎給的結果，以及資料來源（例如 NASA/JPL Horizons 或 Swiss Ephemeris）

行星位置以 NASA/JPL Horizons 為準，容許差 0.01°。超過這個差距的回報最有幫助。

### 2. 修改解讀規則

規則在 [`src/readings.cjs`](src/readings.cjs)。改規則時請附兩個命例：一張應選到新規則，另一張應保留原本的解讀，測試放在 [`test/`](test)。

### 送出 Pull Request 前

```sh
npm ci
npm test
```

測試通過再送出。一個 Pull Request 只改一件事，說明裡寫清楚改了什麼、為什麼改。送出的程式碼採 [MIT](LICENSE)，資料與解讀採 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。請遵守 [行為準則](CODE_OF_CONDUCT.md)。

## English

Thanks for helping. This repository takes three kinds of contributions: calculation discrepancies, reading-rule changes, and docs or examples.

### 1. Report a calculation discrepancy

Open an [issue](https://github.com/openfate-ai/astrology-engine/issues) with a reproducible input:

- The instant and UTC offset
- Latitude and longitude (north and east positive)
- House system (Whole Sign or Equal) and aspect orb
- The degree you expected, the engine result, and your source (for example NASA/JPL Horizons or Swiss Ephemeris)

Planetary positions are checked against NASA/JPL Horizons within 0.01°. Reports beyond that tolerance help most.

### 2. Change a reading rule

Rules live in [`src/readings.cjs`](src/readings.cjs). Add two charts: one that selects the new rule and one that keeps its original reading. Put tests in [`test/`](test).

### Before you open a pull request

```sh
npm ci
npm test
```

Tests must pass. Keep one change per pull request and explain what changed and why. Code is released under [MIT](LICENSE); data and readings under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).
