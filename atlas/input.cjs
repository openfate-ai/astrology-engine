'use strict';
const { calculateWesternChart } = require('../src/index.cjs');
function inputChart(input) {
  const chart = calculateWesternChart(input);
  return {
    profile: chart.profile,
    policy: chart.policy,
    positions: chart.positions.map((p) => ({
      body: p.body,
      longitude: p.longitude,
      sign: p.sign,
      house: p.house,
    })),
  };
}
module.exports = { inputChart };
