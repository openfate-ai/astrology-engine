'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { grid } = require('../corpus/grid.cjs');
const { sample, facts } = require('../corpus/profile.cjs');
const { resolve } = require('../corpus/verify.cjs');
const { lookup } = require('../web/chart.cjs');
const fixture = require('../examples/reading.json');

test('adjacent chart crosses midnight, preserves the sampling convention and stays inside the edition', () => {
  const { adjacent } = require('../web/chart.cjs');
  const after = adjacent(sample('2024-02-29', 23).id);
  assert.equal(after.id, sample('2024-03-01', 0).id);
  const end = adjacent(sample('2026-12-03', 23).id);
  assert.equal(end.id, sample('2026-12-03', 22).id);
  assert.deepEqual(after.chapters, lookup('2024-03-01', 0).chapters);
});

test('the first and last year clip exactly and leap dates have 24 ordered samples', () => {
  assert.equal([...grid(1900)].length, 335 * 24);
  assert.equal([...grid(2026)].length, 337 * 24);
  const leap = [...grid(2000)].filter((r) => r.id.startsWith('2000-02-29'));
  assert.equal(leap.length, 24);
  assert.equal(new Set(leap.map((x) => x.id)).size, 24);
  assert.throws(() => lookup('1900-01-30', 0), RangeError);
  assert.throws(() => lookup('2026-12-04', 0), RangeError);
  assert.throws(() => lookup('2000-02-30', 0), RangeError);
  assert.throws(() => lookup('2000-02-29', 24), RangeError);
});
test('the reader reproduces the worked book and every evidence pointer resolves', () => {
  const row = lookup(fixture.id.slice(0, 10), 2);
  assert.deepEqual(row, fixture);
  assert.equal(row.chapters.length, 13);
  assert.equal(new Set(row.chapters.map((c) => c.text)).size, 13);
  for (const c of row.chapters)
    for (const ref of c.refs) assert.notEqual(resolve(row.chart, ref), undefined);
  assert.throws(() => resolve(row.chart, '/missing/1'));
});
const { calculateWesternChart, readWesternChart } = require('..');
test('hours have distinct angles, tightest aspects have minimum orb and absent houses require a location', () => {
  const a = lookup('2024-04-09', 2),
    b = lookup('2024-04-09', 3);
  assert.notDeepEqual(a.chart.ascendant, b.chart.ascendant);
  const conjunction = a.chart.aspects[0];
  assert.deepEqual(conjunction.bodies, ['Sun', 'Moon']);
  assert.ok(a.chart.aspects.every((x) => x.orb >= conjunction.orb));
  assert.match(a.chapters.at(-1).text, /太陽與月亮形成合相/);
  const input = sample('1900-01-31', 0).input;
  assert.deepEqual(facts(input), readWesternChart(calculateWesternChart(input)).chart);
  const none = readWesternChart(calculateWesternChart({ ...input, orb: 0 }));
  assert.equal(none.chapters.at(-1).rule, 'we.aspect.none');
  assert.throws(
    () => readWesternChart(calculateWesternChart({ datetime: input.datetime })),
    RangeError,
  );
});

test('canonical SDK sample IDs match the public reader and reject off-grid IDs', async () => {
  const { readWesternSample } = require('..');
  const { edition, ...book } = await readWesternSample(fixture.id);
  assert.deepEqual(book, fixture);
  assert.equal(edition, 'western-readings/1');
  for (const id of [
    fixture.id.replace(':30:00', ':31:00'),
    fixture.id.replace('+08:00', 'Z'),
    fixture.id.replace(fixture.id.slice(0, 10), '2026-12-04'),
  ]) {
    await assert.rejects(async () => readWesternSample(id), RangeError);
  }
});
