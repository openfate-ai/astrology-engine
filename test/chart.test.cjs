'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateWesternChart, compareWesternHouses } = require('..');
const fixture = require('../data/horizons-reference.json');
const angles = require('../data/angles-reference.json');
const demo = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const distance = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
test('ten geocentric ecliptic longitudes and latitudes at two JPL reference epochs', () => {
  for (const [datetime, values] of Object.entries(fixture.epochs)) {
    const c = calculateWesternChart({ datetime });
    assert.equal(c.positions.length, 10);
    for (const p of c.positions) {
      assert.ok(distance(p.longitude, values[p.body].longitude) < 0.01, p.body + ' longitude');
      assert.ok(Math.abs(p.latitude - values[p.body].latitude) < 0.01, p.body + ' latitude');
    }
  }
});
test('angles at Greenwich, Taipei, southern and arctic latitudes reproduce external references', () => {
  for (const { ascendant, midheaven, ...input } of angles.cases) {
    const actual = calculateWesternChart(input).angles;
    assert.ok(distance(actual.ascendant, ascendant) < 0.01, input.datetime + ' ascendant');
    assert.ok(distance(actual.midheaven, midheaven) < 0.01, input.datetime + ' midheaven');
  }
});
test('house systems reuse positions, change only house geometry and membership', () => {
  const a = calculateWesternChart(demo),
    b = calculateWesternChart({ ...demo, houseSystem: 'equal' }),
    comparison = compareWesternHouses(demo);
  assert.deepEqual(a.angles, b.angles);
  assert.deepEqual(a.aspects, b.aspects);
  assert.equal(a.houses[0].longitude % 30, 0);
  assert.ok(distance(b.houses[0].longitude, b.angles.ascendant) < 1e-8);
  assert.deepEqual(
    a.positions.map((p) => p.longitude),
    b.positions.map((p) => p.longitude)
  );
  for (const row of comparison.positions) {
    assert.equal(row.wholeSignHouse, a.positions.find((p) => p.body === row.body).house);
    assert.equal(row.equalHouse, b.positions.find((p) => p.body === row.body).house);
  }
  assert.equal(comparison.positions.find((p) => p.body === 'Venus').wholeSignHouse, 3);
  assert.equal(comparison.positions.find((p) => p.body === 'Venus').equalHouse, 2);
});
test('April eclipse conjunction, wrap-safe aspect references and orb filtering', () => {
  const c = calculateWesternChart(demo),
    tighter = calculateWesternChart({ ...demo, orb: 0.1 });
  const a = c.aspects.find((a) => a.bodies.join('/') === 'Sun/Moon');
  assert.equal(a.type, 'conjunction');
  assert.ok(a.orb > 0.19 && a.orb < 0.22);
  assert.ok(!tighter.aspects.some((a) => a.bodies.join('/') === 'Sun/Moon'));
  for (const a of c.aspects) {
    const [x, y] = a.refs.map((path) =>
      path
        .slice(1)
        .split('/')
        .reduce((obj, k) => obj[k], c)
    );
    assert.ok(Math.abs(a.separation - distance(x, y)) < 1e-10);
  }
});
test('equivalent instants, retrograde motion, location-free output and rejected input', () => {
  const c = calculateWesternChart(demo),
    other = calculateWesternChart({ ...demo, datetime: '2024-04-09T02:00:00+08:00' });
  assert.deepEqual(c.positions, other.positions);
  assert.deepEqual(c.angles, other.angles);
  assert.equal(c.positions.find((p) => p.body === 'Mercury').motion, 'retrograde');
  const noLocation = calculateWesternChart({ datetime: demo.datetime });
  assert.equal(noLocation.angles, null);
  assert.deepEqual(noLocation.houses, []);
  assert.ok(noLocation.positions.every((p) => p.house === null));
  for (const patch of [
    { datetime: '2023-02-29T12:00Z' },
    { datetime: '2024-01-01' },
    { datetime: '2024-01-01T12:00+14:30' },
    { latitude: NaN },
    { longitude: 181 },
    { latitude: 90 },
    { orb: 13 },
    { houseSystem: 'typo' },
  ])
    assert.throws(() => calculateWesternChart({ ...demo, ...patch }), RangeError);
  assert.throws(() => calculateWesternChart({ datetime: demo.datetime, longitude: 0 }), RangeError);
});
