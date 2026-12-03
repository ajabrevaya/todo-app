# todo-app

A simple, lightweight todo list application with persistent storage and comprehensive Playwright test coverage.

## Quick Start

### Install Dev Dependencies

```bash
git clone https://github.com/ajabrevaya/todo-app.git
cd todo-app
npm install
```

### Run the Application

Run with Live Server (auto reload on file changes):

```bash
npm start
```

Or run a simple static server:

```bash
npm run serve
```

Open your browser to: **http://127.0.0.1:8080**

## Features

- ✅ Add new todo items via form submission
- ✅ Mark todos as done with a checkbox (completed items are struck through and dimmed)
- ✅ Delete todo items individually
- ✅ Persistent storage using localStorage
- ✅ Input validation (no empty todos)
- ✅ Auto-trim whitespace from input
- ✅ Todos and their done state persist across page reloads
- ✅ Clean, simple UI

## Testing

### Install Playwright

Playwright is already included in `devDependencies`. The first time you run tests, Playwright will automatically download the necessary browser binaries.

```bash
npm install
npx playwright install
```

### Running Tests

Run all tests in headless mode:

```bash
npm test
```

Run tests with UI mode (interactive browser):

```bash
npm run test:ui
```

Run tests in headed mode (visible browser windows):

```bash
npm run test:headed
```

Debug tests with step-by-step execution:

```bash
npm run test:debug
```

### Test Coverage

The test suite includes **25 comprehensive test cases** covering:

#### Initial Load (3 tests)
- Empty list on initial load
- Form and input field visibility
- Correct placeholder text

#### Adding Todos (7 tests)
- Single todo addition
- Input field clearing after submission
- Multiple todos in sequence
- Delete button presence
- Whitespace trimming
- Empty input validation
- Whitespace-only input validation
- Form submission via Enter key

#### Deleting Todos (3 tests)
- Single todo deletion
- Selective deletion from multiple todos
- Sequential deletion of all todos

#### LocalStorage Persistence (4 tests)
- Todo persistence after page reload
- Deletion persistence after page reload
- Empty localStorage on initial load
- Correct JSON storage format

#### UI Rendering and Structure (3 tests)
- Correct todo item structure (span + button)
- Proper CSS classes for styling
- Form CSS classes

#### Edge Cases (5 tests)
- Very long todo text
- Special characters handling
- Emoji support
- Rapid sequential additions
- Unicode character support

### Test Configuration

Tests are configured in `playwright.config.ts` with the following settings:

- **Base URL**: http://127.0.0.1:8080
- **Browsers**: Chromium, Firefox, WebKit, Microsoft Edge, Google Chrome
- **Test Directory**: `./tests`
- **Reporter**: HTML report (generated in `playwright-report/`)
- **Screenshot on Failure**: Enabled
- **Trace on First Retry**: Enabled

The configuration automatically starts the dev server before running tests and reuses existing servers during development.

### Viewing Test Reports

After running tests, open the HTML report:

```bash
npx playwright show-report
```

## CI/CD

Every push to `main` and every pull request triggers the [Playwright workflow](.github/workflows/playwright.yml) on GitHub Actions:

1. **Install** — `npm ci`, then `npx playwright install --with-deps` for all five browser projects (Chromium, Firefox, WebKit, Microsoft Edge, Google Chrome)
2. **Test + coverage** — runs `npm run test:coverage`, which is the full suite with V8 coverage instrumentation enabled (see `tests/coverage/`)
3. **Coverage gate** — `script.js` coverage (measured on the Chromium-based projects) must stay at or above **80% bytes / 75% lines**, configured in `tests/coverage/mcr.config.ts`. Falling below either threshold fails the job, separately from any failing test
4. **Artifacts** — the HTML test report (`playwright-report/`) and the coverage report (`coverage-reports/`) are uploaded on every run, pass or fail, so you can inspect a failure without reproducing it locally
5. **Coverage-gap draft (placeholder)** — if tests or coverage fail, a step logs where an automated test-drafting step would run using the existing `.github/agents/playwright-tester.agent.md` agent. It's scaffolded but not yet wired to an LLM provider — see the comments in the workflow file for what's needed to activate it

Run the same coverage-instrumented suite locally with:

```bash
npm run test:coverage
```

This is opt-in (`COVERAGE=1` under the hood) so everyday `npm test` runs stay fast and uninstrumented.

## File Structure

```
todo-app/
├── index.html              # Main HTML file
├── script.js               # Application logic
├── styles.css              # Application styles
├── package.json            # Dependencies and scripts
├── playwright.config.ts    # Playwright configuration
├── README.md               # This file
├── .github/
│   ├── workflows/
│   │   └── playwright.yml  # CI: runs tests + coverage on every push/PR
│   └── agents/
│       └── playwright-tester.agent.md  # Test-authoring agent (manually invoked)
└── tests/
    ├── todo.spec.ts        # Test suite with 25 test cases
    └── coverage/           # Coverage instrumentation (opt-in via COVERAGE=1)
        ├── mcr.config.ts       # Coverage options + pass/fail thresholds
        ├── fixtures.ts         # Auto-fixture that collects per-test coverage
        ├── global-setup.ts     # Clears stale coverage cache
        └── global-teardown.ts  # Generates the report, enforces thresholds
```

## Browser Compatibility

Tests run across all major browsers:
- Chromium
- Firefox
- WebKit (Safari)
- Microsoft Edge
- Google Chrome

## Development Workflow

1. Make code changes to `script.js`, `index.html`, or `styles.css`
2. Run tests to verify functionality: `npm test`
3. Use UI mode during development: `npm run test:ui`
4. View detailed reports: `npx playwright show-report`

## LocalStorage

Todos are stored in localStorage with the key `todo-app-items` as a JSON array of objects. Each object has the todo's `text` and a `done` flag that tracks whether it has been checked off.

Example:
```json
[
  { "text": "Buy groceries", "done": true },
  { "text": "Learn Playwright", "done": false },
  { "text": "Deploy app", "done": false }
]
```

Older versions of the app stored plain strings (for example `["Buy groceries"]`). These are still read correctly: each string is loaded as `{ "text": "...", "done": false }` and saved in the new format the next time the list changes.

## Tips for Debugging

- Use `npm run test:debug` to step through tests
- Use `npm run test:headed` to see browser interactions
- Use `npm run test:ui` for interactive debugging
- Check `playwright-report/` directory after test runs for detailed reports and screenshots
