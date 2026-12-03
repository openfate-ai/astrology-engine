'use strict';
const { readingFacts } = require('../src/reading-facts.cjs');
const { calculateWesternChart } = require('../src/index.cjs');
const { profile, sample } = require('../src/edition.cjs');
function facts(input) {
  return readingFacts(calculateWesternChart(input));
}
module.exports = { profile, sample, facts };
