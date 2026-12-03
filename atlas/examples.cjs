'use strict';
const fs = require('node:fs'),
  path = require('node:path');
const { createGunzip } = require('node:zlib');
const { createInterface } = require('node:readline');
// Compare the same sampling convention and, for Ziwei, the same cycle direction.
async function enrich(manifest, dir) {
  const target = new Map();
  for (const rule of manifest.rules) {
    const id = rule.examples.matched;
    if (!id) continue;
    const year = id.slice(0, 4);
    if (!target.has(year)) target.set(year, []);
    target.get(year).push(rule);
  }
  const signatures = {};
  for (const y of manifest.years) {
    const rules = target.get(String(y.year)) || [];
    if (!rules.length && Object.keys(signatures).length === Object.keys(manifest.signatures).length)
      continue;
    const stream = fs.createReadStream(path.join(dir, y.file)),
      unzip = createGunzip();
    stream.on('error', (e) => unzip.destroy(e));
    const lines = createInterface({ input: stream.pipe(unzip), crlfDelay: Infinity });
    const records = [];
    for await (const line of lines) {
      const row = JSON.parse(line);
      if (row.signature) signatures[row.signature] ??= row.id;
      if (rules.length) records.push(row);
    }
    if (!rules.length) continue;
    const positions = new Map(records.map((x, i) => [x.id, i]));
    for (const r of rules) {
      const anchor = positions.get(r.examples.matched),
        stride = manifest.engine === 'ziwei-engine' ? 2 : 1;
      let found = false;
      for (let d = stride; d < records.length && !found; d += stride)
        for (const i of [anchor + d, anchor - d]) {
          const row = records[i];
          if (row && !row.matches.includes(r.id) && !row.pending?.includes(r.id)) {
            r.examples.pairedContrast = row.id;
            found = true;
            break;
          }
        }
    }
  }
  manifest.signatureExamples = signatures;
  return manifest;
}
module.exports = { enrich };
