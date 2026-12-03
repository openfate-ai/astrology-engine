# 一張盤看懂五種主要相位

2024 年 7 月 21 日 12:00 UTC，太陽位於 119.215°，月亮位於 300.170°。把兩個黃經直接相減會得到約 180.955°，沿黃道走較短的一邊則是 **179.045°**。和精確的 180° 相差 **0.955°**，所以容許度設成 1° 時，引擎會列為對分相。[十個天體與相位原盤](../examples/five-aspects.json)

同一時刻，五種主要相位都能在 1° 以內找到。表中每一種各取最接近精確角度的一對。

| 相位 | 精確角度 | 天體 | 實際夾角 | 與精確角度的差 |
| --- | ---: | --- | ---: | ---: |
| 合相 | 0° | 月亮／冥王星 | 0.741° | 0.741° |
| 六合相 | 60° | 月亮／海王星 | 59.668° | 0.332° |
| 刑相 | 90° | 水星／天王星 | 89.593° | 0.407° |
| 拱相 | 120° | 月亮／火星 | 120.271° | 0.271° |
| 對分相 | 180° | 太陽／月亮 | 179.045° | 0.955° |

## 把容許度縮到半度

太陽和月亮的對分相會先離開清單，因為 0.955° 超過 0.5°。月亮和火星仍在，因為 120.271° 距拱相只差 0.271°。從程式回傳的 `aspects[].refs` 可以找到構成每個夾角的兩個黃經。這個練習使用地心位置，只需時刻。

```js
const { calculateWesternChart } = require('.');
for (const orb of [1, 0.5]) {
  const chart = calculateWesternChart({ datetime: '2024-07-21T12:00:00Z', orb });
  console.table(chart.aspects.map(({ type, bodies, separation }) => ({
    type, bodies: bodies.join(' / '), degrees: separation.toFixed(3)
  })));
}
```

## English reading key

At noon UTC on July 21, 2024, all five major aspect types occurred within one degree. The table gives one measured pair for each type. For the Sun and Moon, the shorter arc is 179.045°, or 0.955° from an exact opposition. At a half-degree orb that pair drops out, but the Moon–Mars trine stays. Follow each pair of JSON Pointers in the worked chart to its source longitudes. [House comparison](method.md) · [Aspect calculation](../src/index.cjs)
