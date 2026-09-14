import type MCR from 'monocart-coverage-reports';

// Thresholds are set just below what the current suite achieves on script.js
// (~89% bytes / ~83% lines as of writing), so this gates *future*
// regressions rather than failing today. Ratchet these up as tests are
// added for the resilience/error-handling gaps noted in the review.
export const thresholds = {
  bytes: 80,
  lines: 75,
};

export const coverageOptions: MCR.CoverageReportOptions = {
  name: 'todo-app coverage',
  outputDir: './coverage-reports',
  reports: ['v8', 'console-summary'],
  cleanCache: false,
  // Only the app's own script — excludes Playwright's injected scripts,
  // the live-server client, and anything else the page happens to load.
  filter: {
    '**/script.js': true,
    '**/**': false,
  },
};

// Global teardown throws when this returns errors, since setting
// process.exitCode from inside a hook does not propagate to Playwright's
// own process — only a thrown error in globalTeardown fails the run.
export function checkThresholds(summary: Record<string, { pct?: number }>): string[] {
  const errors: string[] = [];

  (Object.keys(thresholds) as Array<keyof typeof thresholds>).forEach((key) => {
    const pct = summary[key]?.pct;
    if (typeof pct === 'number' && pct < thresholds[key]) {
      errors.push(`Coverage threshold for ${key} (${pct}%) not met: required ${thresholds[key]}%`);
    }
  });

  return errors;
}
