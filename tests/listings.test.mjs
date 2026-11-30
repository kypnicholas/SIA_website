import test from 'node:test';
import * as domlib from 'linkedom';
import { runListingsRegression } from './listings-regression.mjs';
test('Listings load and core interactions work without owner contact details', async () => {
  await runListingsRegression(domlib, new URL('../', import.meta.url));
});
