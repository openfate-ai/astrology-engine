# 西洋占星逐盤成稿

**46,328 天 × 每天 24 筆 = 1,111,872 筆取樣。** 每筆含 13 章繁體中文全文，共 14,454,336 章。第一筆是 1900 年 1 月 31 日，最後一天是 2026 年 12 月 3 日。按公曆年分成 127 份，可以只下載關心的年份。[線上讀盤](https://openfate-ai.github.io/astrology-engine/) · [下載成稿、清單與 SHA-256](https://github.com/openfate-ai/astrology-engine/releases/tag/corpus-v1.0.0)

每天以固定 UTC+8、台北座標（北緯 25.033°、東經 121.5654°），從 00:30 到 23:30 每小時一筆。使用熱帶黃道、整宮制、6° 相位容許度。全期共 1,111,872 個不同時刻。固定偏移方便跨年代比較，若要排個人出生盤，請使用出生地點和當時實際 UTC 偏移。

在線上選讀時，展開「和相鄰一小時對讀」，可以並讀同一章，並看到 13 章中有幾章文字不同。查到全庫最後一筆時，對照盤取前一個小時。

## 下載後讀一章

```sh
curl -fLO https://github.com/openfate-ai/astrology-engine/releases/download/corpus-v1.0.0/western-1900.jsonl.gz
python3 - <<'PY'
import gzip, json
with gzip.open('western-1900.jsonl.gz', 'rt', encoding='utf-8') as f:
    row = json.loads(next(f))
chapter = row['chapters'][0]
print(row['id'], chapter['title'])
print(chapter['text'])
for ref in chapter['refs']:
    value = row['chart']
    for part in ref[1:].split('/'):
        value = value[int(part)] if isinstance(value, list) else value[part]
    print(ref, value)
PY
```

每行是一張盤，含 `id`、`chart`、`chapters`。各章的 `text` 是完整成稿，`rule` 指出取用的規則分支；`refs` 是從該行 **chart** 起算的 JSON Pointer。多張盤遇到相同盤象時可以用到相同解讀。讀者也可以只用星盤數據，另寫自己的取象與解讀。[完整單盤 JSON](../examples/reading.json) · [解讀規則](../src/readings.cjs) · [取用的盤面欄位](../src/reading-facts.cjs)

十個天體各一章，另有上升、天頂與主要相位合讀。天頂直接取天文角點；相位按距離精確角度的偏差排序。成稿取用的黃經保留小數點後四位（截位），夾角與偏差四捨五入到四位；星座、宮位與相位判定均取自原始精度。

## 在本機重製

需要 Node.js 20 或更新版本。下面用一個年份跑完整流程。將 1900 改為其他收錄年份即可。中間檔和成稿都直接寫入壓縮串流。

```sh
npm ci
mkdir -p work/facts work/books
node corpus/cache.cjs work/facts 1900
node corpus/build.cjs 1900 work/facts work/books
node corpus/verify.cjs 1900 work/books
```

驗證器按日期、時刻核對每一筆 ID，逐章比對成稿，並解析所有盤面引用。每年首筆及其後每 997 筆會用公開 SDK 重排一次。每一年驗證完成後，執行 `node corpus/manifest.cjs work/books` 可產生全版清單。比對未壓縮 JSON Lines 請用 `jsonlSha256`，查下載檔請用 `sha256`。SDK 的 `readWesternChart(chart)` 可從自訂出生盤產生同格式的 13 章。

按下載資料的完整 ID 呼叫 `readWesternSample(id)`，即可在 SDK 重現同一筆成稿。占星函式同步回傳。

## 成稿字數怎麼算？

`reading-statistics.json` 逐章統計 `text` 的 Unicode 碼點，含標點與空格。標題、日期欄、規則名稱及 JSON 欄位都排除在外。各主題分別列出總字數、最短與最長章節，以及實際出現的規則分支數。

每年驗證完成後執行 `node corpus/audit.cjs work/books 1900`（替換年份）。等 127 年的統計和全版清單就緒，再執行 `node corpus/audit.cjs work/books` 合計整版。

## 授權與署名

OpenFate 原創成稿與合成盤面資料採 **CC BY 4.0**。可下載、修改與商用，請署名 OpenFate、連回本版與授權，並標明改動。程式採 MIT，第三方程式依各自授權。[授權條款](https://creativecommons.org/licenses/by/4.0/) · [計算來源](../NOTICE.md)
