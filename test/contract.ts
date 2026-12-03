import { calculateWesternChart, compareWesternHouses, type Aspect } from '..';
const input = { datetime: '2024-04-08T18:00Z', latitude: 25.033, longitude: 121.5654 };
const aspects: Aspect[] = calculateWesternChart(input).aspects;
const houses = compareWesternHouses(input);
void [aspects, houses];
