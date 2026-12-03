'use strict';
const test = require('node:test'),
  assert = require('node:assert/strict');
const api = require('../src/index.cjs'),
  { rules } = require('../src/pattern-rules.cjs');
const bodies = [
  'Sun',
  'Moon',
  'Mercury',
  'Venus',
  'Mars',
  'Jupiter',
  'Saturn',
  'Uranus',
  'Neptune',
  'Pluto',
];
function fixture(values) {
  return {
    profile: 'openfate-western-natal/1',
    policy: { orbDegrees: 0 },
    positions: bodies.map((body, i) => {
      const longitude = values[i] ?? 11.3 + i * 16.1234;
      return { body, longitude, sign: 'test-' + Math.floor(longitude / 30), house: null };
    }),
  };
}
const exact = {
  'grand-trine': [0, 120, 240],
  't-square': [0, 90, 180],
  'minor-grand-trine': [0, 60, 120],
  wedge: [0, 60, 180],
  'grand-cross': [0, 90, 180, 270],
  kite: [0, 120, 180, 240],
  'mystic-rectangle': [0, 60, 180, 240],
  cradle: [0, 60, 120, 180],
  'grand-sextile': [0, 60, 120, 180, 240, 300],
  yod: [0, 60, 210],
  boomerang: [0, 60, 210, 30],
  'thors-hammer': [0, 90, 225],
  'golden-yod': [0, 72, 216],
  eye: [0, 30, 60],
  'irritation-triangle': [0, 30, 180],
  'small-learning': [0, 30, 90],
  'medium-learning': [0, 30, 120],
  'learning-60-90-150': [0, 60, 150],
  'search-triangle': [0, 30, 150],
  trapeze: [0, 120, 210, 270],
  'irritation-rectangle': [0, 30, 180, 210],
  striving: [0, 150, 180, 210],
  'double-ambivalence': [0, 120, 180, 270],
  'large-learning': [0, 90, 210],
  'quintile-triangle': [0, 72, 144],
  pentagram: [0, 72, 144, 216, 288],
};
test('all 26 geometries survive rotation across zero and natal list reversal, with no symmetry duplicates', () => {
  assert.equal(rules.length, 36);
  assert.equal(rules.filter((x) => x.edges).length, Object.keys(exact).length);
  for (const [id, points] of Object.entries(exact)) {
    const c = fixture(points.map((x) => (x + 339) % 360));
    c.positions.reverse();
    const res = api.explainWesternPattern(c, id);
    assert.equal(res.status, 'matched', id);
    assert.ok(api.detectWesternPatterns(c).matches.includes(id));
    assert.equal(
      new Set(res.instances.map((x) => [...x.bodies].sort().join())).size,
      res.instances.length,
    );
    for (const inst of res.instances)
      for (const e of inst.checks) {
        assert.ok(e.deviation < 1e-8, id);
        for (const ref of e.refs)
          assert.equal(
            typeof ref
              .slice(1)
              .split('/')
              .reduce((x, k) => x[k], c),
            'number',
          );
      }
  }
});
test('the inclusive orb boundaries use unrounded longitudes, with independent major and minor tolerances', () => {
  const check = (values, id, options) => api.explainWesternPattern(fixture(values), id, options);
  assert.equal(check([0, 120, 246], 'grand-trine', { majorOrb: 6 }).status, 'matched');
  const no = check([0, 120, 246.00001], 'grand-trine', { majorOrb: 6 });
  assert.equal(no.status, 'miss');
  assert.ok(no.closest.checks.some((x) => x.status === 'miss'));
  assert.equal(check([0, 60, 212], 'yod', { majorOrb: 6, minorOrb: 2 }).status, 'matched');
  assert.equal(check([0, 60, 212.001], 'yod', { majorOrb: 6, minorOrb: 2 }).status, 'miss');
  const many = check([0, 120, 240, 0, 120, 240], 'grand-trine', {});
  assert.equal(many.instances.length, 8);
});
test('Jones shape policies, separate stelliums, maximal conjunction clusters, unavailable houses', () => {
  const cases = {
    bundle: [0, 8, 15, 40, 60, 75, 84, 90, 105, 120],
    bowl: [0, 18, 36, 54, 72, 90, 108, 126, 144, 165],
    bucket: [0, 15, 30, 50, 70, 90, 110, 130, 150, 250],
    locomotive: [0, 30, 60, 90, 115, 140, 160, 185, 210, 240],
    seesaw: [0, 10, 22, 35, 48, 180, 190, 202, 215, 228],
    splay: [0, 15, 26, 117, 131, 149, 238, 250, 260, 273],
    splash: [0, 36, 72, 108, 144, 180, 216, 252, 288, 324],
  };
  for (const [id, values] of Object.entries(cases))
    assert.equal(api.explainWesternPattern(fixture(values), id).status, 'matched', id);
  const c = fixture([359, 0, 1, 1.5, 19, 28, 79, 112, 160, 246]);
  const e = api.explainWesternPattern(c, 'conjunction-cluster', { majorOrb: 3 });
  assert.equal(e.instances.length, 1);
  assert.equal(e.instances[0].bodies.length, 4);
  assert.equal(api.explainWesternPattern(c, 'sign-stellium').status, 'matched');
  assert.deepEqual(api.detectWesternPatterns(c).pending, ['house-stellium']);
  c.positions.forEach((p, i) => (p.house = i < 3 ? 1 : i));
  assert.equal(api.explainWesternPattern(c, 'house-stellium').status, 'matched');
  assert.throws(() => api.detectWesternPatterns(c, { minorOrb: 6 }), RangeError);
  assert.throws(() => api.explainWesternPattern(c, 'x'), RangeError);
});
test('all counts agree with detailed explanations on the public natal chart', () => {
  const c = api.calculateWesternChart({
      datetime: '2000-01-01T12:30:00+08:00',
      latitude: 25.033,
      longitude: 121.5654,
    }),
    found = api.detectWesternPatterns(c);
  for (const r of rules) {
    const e = api.explainWesternPattern(c, r.id);
    assert.equal(
      e.status,
      found.matches.includes(r.id)
        ? 'matched'
        : found.pending.includes(r.id)
          ? 'needs-input'
          : 'miss',
      r.id,
    );
  }
});
