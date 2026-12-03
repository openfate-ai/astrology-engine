# 黃經、上升與宮頭 · From longitude to house

先在[日食日命盤](../examples/eclipse.json)找金星的黃經。整宮制第一宮起於 300°，第二宮起於 330°，第三宮回到 0°。等宮制第一宮起於上升點 307.735°，第二宮從 337.735° 起，第三宮從 7.735° 起。所以 4.427° 的金星在第一種算法落第三宮，第二種落第二宮。跟著[逐宮對照](../examples/houses.json)可以自己判冥王星。

## Public profile

- `openfate-western-natal/1` uses Astronomy Engine 2.1.19. Solar-system positions are geocentric in the true ecliptic and equinox of date. For the Moon the SDK uses the dependency’s geocentric lunar routine. For the other bodies it rotates an aberration-corrected geocentric vector into that ecliptic frame. Tropical zero is the March equinox.
- Birth times include Z or an explicit offset. The SDK accepts seconds and returns a UTC instant. Supply both geographic coordinates when requesting houses. Latitude is north-positive and longitude is east-positive.
- The Ascendant is the eastern intersection of the local horizon with the ecliptic. The Midheaven is the meridian intersection with right ascension equal to local apparent sidereal time. The geographic poles and indeterminate rising intersections produce an explicit error. Omit both coordinates to request geocentric positions only.
- Whole Sign houses start at the beginning of the Ascendant's sign. Equal houses start at the Ascendant degree. Cusps belong to the following house, beginning with house one at its own cusp.
- Longitudes are degrees in [0,360). Motion is a centered two-hour estimate in degrees per day. A magnitude below 0.00001°/day is labeled stationary. Each unordered pair can form a 0°, 60°, 90°, 120° or 180° aspect. The public orb is configurable from 0° to 12° inclusive.
- The reference fixture uses JPL's observer quantity 31 at Earth's center (500@399), at noon UTC on January 1, 2000 and 18:00 UTC on April 8, 2024. The independent angle fixture uses Swiss Ephemeris `calculateHouses` with the Equal house system at four locations. For reference comparisons use the smallest circular angular difference, especially near 0°.

**練習。** 將範例的容許度 `orb` 從 6 改成 0.1。太陽和月亮的黃經各是多少？合相還會出現在清單裡嗎？[相位與宮位程式](../src/index.cjs) · [NASA/JPL Horizons manual](https://ssd.jpl.nasa.gov/horizons/manual.html) · [Astronomy Engine](https://github.com/cosinekitty/astronomy)
