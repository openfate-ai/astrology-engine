'use strict';
const { calculateWesternChart, compareWesternHouses } = require('..');
const input = { datetime: '2024-04-08T18:00:00Z', latitude: 25.033, longitude: 121.5654 };
const chart = calculateWesternChart(input);
const moonSun = chart.aspects.find(
  (aspect) => aspect.bodies.includes('Sun') && aspect.bodies.includes('Moon')
);
console.log('Sun–Moon', moonSun);
for (const row of compareWesternHouses(input).positions) {
  if (row.wholeSignHouse !== row.equalHouse)
    console.log(row.body, 'Whole Sign', row.wholeSignHouse, 'Equal', row.equalHouse);
}
