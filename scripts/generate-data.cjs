'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { gzipSync } = require('node:zlib');
const out = path.resolve(process.argv[2] || path.join(__dirname, '..', 'data'));
const days = Array.from({ length: 366 }, (_, i) =>
  new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10)
);
const times = Array.from({ length: 12 }, (_, i) => String(2 * i).padStart(2, '0') + ':30:00+08:00');

function save(rows, profile, columns, settings) {
  fs.mkdirSync(out, { recursive: true });
  const text = rows.map((r) => JSON.stringify(r) + '\n').join('');
  const compressed = gzipSync(text, { level: 9 });
  const sha256 = (value) => createHash('sha256').update(value).digest('hex');
  const manifest = {
    edition: '2024.1',
    profile,
    dates: 366,
    firstDate: days[0],
    lastDate: days.at(-1),
    hoursPerDay: 12,
    rows: rows.length,
    settings,
    columns,
    uncompressedSha256: sha256(text),
    gzipSha256: sha256(compressed),
    gzipBytes: compressed.length,
    license: 'CC BY 4.0',
  };
  fs.writeFileSync(path.join(out, '2024.jsonl.gz'), compressed);
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(profile, rows.length, manifest.uncompressedSha256);
}

const { calculateWesternChart } = require('..');
const rows = [];
const settings = { latitude: 25.033, longitude: 121.5654, houseSystem: 'whole-sign', orb: 6 };
const six = (degree) => Number(degree.toFixed(6));
for (const day of days)
  for (const time of times) {
    const datetime = day + 'T' + time;
    const c = calculateWesternChart({ datetime, ...settings });
    rows.push({
      id: datetime,
      asc: six(c.angles.ascendant),
      mc: six(c.angles.midheaven),
      positions: c.positions.map((p) => [p.body, six(p.longitude), p.house]),
      aspects: c.aspects.map((a) => [...a.bodies, a.type, six(a.orb)]),
    });
  }
save(rows, 'openfate-western-natal/1', ['id', 'asc', 'mc', 'positions', 'aspects'], {
  ...settings,
  offset: '+08:00',
  decimalPlaces: 6,
});
