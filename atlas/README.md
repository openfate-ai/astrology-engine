# 西洋占星圖形圖鑑

查 26 種相位圖形、3 種群星條件和 7 種全盤分布。選定一條相位圖形，可以看到每一組成立的行星、實際角距、容許度，以及不成立時最接近的行星組合。 這一版涵蓋 1900-01-31 至 2026-12-03，共 1,111,872 筆排盤樣本、127 份年度索引。[線上查圖鑑](https://openfate-ai.github.io/astrology-engine/atlas/) · [下載索引](https://github.com/openfate-ai/astrology-engine/releases/tag/patterns-v1.0.0) · [完整格局總表](CATALOG.md) · [機讀統計與代表盤](manifest.json)

## 從一張盤查起

```js
const engine = require('@openfate/astrology-engine');
async function inspect() {
  const chart = engine.calculateWesternChart({ datetime: '2024-04-09T02:30:00+08:00', latitude: 25.033, longitude: 121.5654 });
  console.log(engine.detectWesternPatterns(chart));
  console.dir(engine.explainWesternPattern(chart, 'kite'), { depth: null });
}
inspect();
```

`listWesternPatterns()` 給出穩定 ID、名稱、分組及判準。傳給 `explainWesternPattern` 的盤與取用證據的盤相同。例如 `/positions/0/longitude` 直接從 SDK 回傳的命盤根節點讀取。表中數字按排盤樣本計算，一張盤可以落入多個格局。

## 判準如何取捨

行星採熱帶黃道、地心視黃經。用十顆天體的完整精度，先求較短圓弧的角距，再與定義角度比較。合、六分、四分、三分與對分沿用命盤的主要相位容許度（年度庫為 6°），其他角度預設取主要容許度與 2° 的較小值。可指定 `{majorOrb, minorOrb}`，邊界算成立。零度容許度可用來核對理想幾何。

布點相同而角色對稱的行星組合只列一次。一張盤若有兩組不同的風箏，會列出兩組。未成形時，先找超出容許度最多的那條邊，選擇這個超出值最小的組合。同分時再比較全部邊的超出值總和。群星按同星座、同宮和緊密合相分別計算。同宮需要出生地，整宮制下同宮和同星座會重合；切成等宮制就可能分開。

全盤分布收齊 Marc Edmund Jones 的七個名稱。弧長、群數、空隙及最少行星數均採本版明列的門檻，同一張盤可以符合數種分布。Huber 三角、梯形等可對照原圖的黃道刻度。部分條目採純幾何編目，各來源與定義見判準表。[Huber 課程原圖](https://astrologicalpsychology.org/wp-content/uploads/2023/12/33ea1-figures_2.3.40-43_aspect_figures.pdf) · [七種分布](https://www.astro.com/astrology/in_jonespatterns_e.htm) · [判準表](../src/pattern-rules.cjs)

## 年度檔怎麼讀

每行 JSON 包含樣本 `id` 和成立的規則 `matches`。需要外部資料的規則另列在 `pending`。同一版目錄內其餘的 ID 均未成立。每個格局的 `matched`、`miss` 與 `pending` 三數相加等於全庫樣本數。零筆也公開。成例旁優先選同年時間最近的未成例；沒有同年對照時可查看全庫的第一個未成例。

```sh
# 單一年度。將年份展開即可重建其他年份。
npm ci --ignore-scripts
node atlas/cache.cjs work/pattern-inputs 1900
node atlas/build.cjs years work/pattern-inputs work/pattern-index 1900
node atlas/replay.cjs years work/pattern-inputs work/pattern-index 1900

# 全部 127 年完成後，匯總並驗證。
node atlas/build.cjs assemble work/pattern-index
node atlas/build.cjs verify work/pattern-index
node atlas/replay.cjs examples work/pattern-index
```

`SHA256SUMS` 可用 `shasum -a 256 -c SHA256SUMS` 在下載目錄核對。程式採 MIT，發行索引採 CC BY 4.0。使用資料時請註明「OpenFate 西洋占星圖形圖鑑，patterns-v1.0.0」，附上發行頁與授權連結，改寫的資料請說明變更。[資料授權](https://creativecommons.org/licenses/by/4.0/) · [程式授權](../LICENSE)
