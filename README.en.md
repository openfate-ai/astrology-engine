# OpenFate Western Astrology Engine

Calculate **10 geocentric bodies, 5 major aspects and 12 houses** locally in Node.js. Compare Whole Sign and Equal houses at one instant, or follow an aspect’s two references back to its longitudes. The open archive has **4,392 synthetic sample charts**. [繁體中文](README.md) · [Five aspects in one chart](docs/aspects.md) · [Data and fields](data/README.md) · [MCP setup](https://github.com/openfate-ai/openfate-mcp#install)

<picture><source media="(max-width: 670px)" srcset="docs/chart-small.webp"><img width="100%" src="docs/chart.webp" alt="At 18:00 UTC on April 8, 2024, the Sun and Moon were 0.203 degrees apart. At the Taipei coordinates Venus moves from house 3 to house 2 when switching from Whole Sign to Equal houses."></picture>

## One sky, two house systems

At 18:00 UTC on April 8, 2024 the geocentric Sun and Moon were at tropical longitudes 19.386° and 19.183°. For the Taipei coordinates (25.033° N, 121.5654° E), the Ascendant was 307.735°. Whole Sign starts house one at 300°. Equal starts at the Ascendant. This changes Venus (4.427°) from house three to two and Pluto (301.967°) from house one to twelve. The celestial longitudes in both charts are identical. [Full chart](examples/eclipse.json) · [Both sets of cusps](examples/houses.json)

## Run locally

Install the SDK into a Node.js 20 or newer project.

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/v0.1.0/openfate-astrology-engine-0.1.0.tgz
npm install ./openfate-astrology-engine-0.1.0.tgz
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

Use a Gregorian date in 1901–2099, a time, and an explicit UTC offset. Without coordinates the SDK returns planetary positions and aspects with no houses or angles. The five major aspects use a uniform 6° orb by default. Each match reports the measured separation, deviation from exactitude and two JSON Pointers. [Calculation conventions](docs/method.md) · [TypeScript declarations](src/index.d.ts)

Use `calculate_western_natal_chart` and `compare_western_houses` from the [OpenFate MCP server](https://github.com/openfate-ai/openfate-mcp#tools). The SDK and MCP calculate locally without an API key.

## Reference measurements and archive

The offline suite checks longitude and latitude for ten bodies at two NASA/JPL Horizons epochs, and the Ascendant and Midheaven at four Swiss Ephemeris reference locations. The angular tolerance for these fixtures is 0.01°. [Horizons reference](data/horizons-reference.json) · [Angle reference](data/angles-reference.json) · [Regression cases](test/chart.test.cjs)

The fixed 2024 archive samples twelve times per day at one location. Run `npm run data` to reproduce it, `npm test` to check the contracts and `npm run build` to check the TypeScript declarations and npm package. [Annual index](data/2024.jsonl.gz) · [Manifest](data/manifest.json)

The code uses [MIT](LICENSE). OpenFate's synthetic chart data uses [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Third-party notices](NOTICE.md)
