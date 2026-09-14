import MCR from 'monocart-coverage-reports';
import { coverageOptions, checkThresholds } from './mcr.config';

export default async function globalTeardown() {
  if (!process.env.COVERAGE) return;

  const mcr = MCR(coverageOptions);
  const results = await mcr.generate();
  if (!results) return;

  const errors = checkThresholds(results.summary);
  if (errors.length) {
    const message = errors.join('\n');
    // Only a thrown error here fails the Playwright run — globalTeardown
    // runs in its own process, so setting process.exitCode is not enough.
    if (process.env.CI) {
      throw new Error(message);
    }
    console.error(message);
  }
}
