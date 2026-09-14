import { test as base, expect } from '@playwright/test';
import MCR from 'monocart-coverage-reports';
import { coverageOptions } from './mcr.config';

const collectCoverage = !!process.env.COVERAGE;
const mcr = collectCoverage ? MCR(coverageOptions) : null;

// page.coverage is a Chromium-only API; Firefox/WebKit projects don't expose it.
const CHROMIUM_PROJECTS = new Set(['chromium', 'Microsoft Edge', 'Google Chrome']);

// Auto fixture: every test in a spec that imports `test` from here gets
// its script.js coverage collected and reported, with no per-test setup.
export const test = base.extend<{ autoCoverage: void }>({
  autoCoverage: [
    async ({ page }, use, testInfo) => {
      const active = !!mcr && CHROMIUM_PROJECTS.has(testInfo.project.name);

      if (active) {
        await page.coverage.startJSCoverage({ resetOnNavigation: false });
      }

      await use();

      if (active) {
        const jsCoverage = await page.coverage.stopJSCoverage();
        await mcr!.add(jsCoverage);
      }
    },
    { auto: true },
  ],
});

export { expect };
