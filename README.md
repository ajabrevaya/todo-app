# todo-app

A simple, lightweight todo list application with persistent storage and comprehensive Playwright test coverage.

## Quick Start

### Install Dev Dependencies

```bash
cd /Users/adamabrevaya/Code/todo-app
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
- ✅ Delete todo items individually
- ✅ Persistent storage using localStorage
- ✅ Input validation (no empty todos)
- ✅ Auto-trim whitespace from input
- ✅ Todos persist across page reloads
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

## File Structure

```
todo-app/
├── index.html              # Main HTML file
├── script.js               # Application logic
├── styles.css              # Application styles
├── package.json            # Dependencies and scripts
├── playwright.config.ts    # Playwright configuration
├── README.md               # This file
└── tests/
    └── todo.spec.ts        # Test suite with 25 test cases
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

Todos are stored in localStorage with the key `todo-app-items` as a JSON array.

Example:
```json
["Buy groceries", "Learn Playwright", "Deploy app"]
```

## Tips for Debugging

- Use `npm run test:debug` to step through tests
- Use `npm run test:headed` to see browser interactions
- Use `npm run test:ui` for interactive debugging
- Check `playwright-report/` directory after test runs for detailed reports and screenshots
