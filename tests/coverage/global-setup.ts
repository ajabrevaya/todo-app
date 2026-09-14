import MCR from 'monocart-coverage-reports';
import { coverageOptions } from './mcr.config';

// Clears any stale cache from a previous run so coverage numbers
// always reflect only the tests that just ran.
export default async function globalSetup() {
  if (!process.env.COVERAGE) return;
  const mcr = MCR(coverageOptions);
  await mcr.cleanCache();
}
