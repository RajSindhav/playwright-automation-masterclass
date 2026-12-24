# Playwright AI Test Framework

[![Playwright tests](https://github.com/RajSindhav/playwright-ai-test-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/RajSindhav/playwright-ai-test-framework/actions/workflows/playwright.yml)

A complete, runnable test automation framework in JavaScript and Playwright: UI tests, API tests, page objects, CI on every push, and an AI helper that drafts test cases from written requirements.

It tests a small demo shop that lives in this repo (`demo-app/`), so everything runs offline, never depends on someone else's website, and passes or fails the same way on any machine.

Built by [Raj Sindhav](https://rajsindhav.github.io/RajSindhav/), a QA engineer moving into AI engineering, as a working example of how I structure test automation.

## What this demonstrates

For a hiring manager skimming this repo, here is what you can verify in a few minutes:

- **Test design:** login, product sorting, cart and checkout covered end to end, plus negative cases (locked user, empty cart) and data-driven validation tests in `tests/`.
- **Maintainable structure:** Page Object Model in `pages/`, shared data and a custom `loggedIn` fixture in `fixtures/`, so tests read like user stories and a UI change is fixed in one place.
- **UI and API in one suite:** `tests/api.spec.js` checks the login and products endpoints directly with Playwright's `request` fixture, including auth failures.
- **Cross-device coverage:** every test runs on desktop Chrome and a Pixel 7 mobile profile (50 runs in total).
- **Debuggability:** traces on first retry, screenshots on failure, and an HTML report.
- **Continuous integration:** the GitHub Actions workflow runs the full suite on every push and pull request and uploads the report. See the Actions tab for the run history.
- **AI-assisted QA:** `ai/generate-test-cases.js` sends a requirement to an LLM and validates the JSON it returns before writing Markdown test cases. The parsing and validation are covered by an offline self-test. Output is a draft for a human to review, not finished tests.
- **Documentation:** nine step-by-step guides in `docs/` that take a beginner from installing Node to reading CI logs.

## What is in it

| Area | What it shows |
| --- | --- |
| `tests/*.spec.js` | 50 test runs: login, products, cart, checkout (UI) and 7 API tests, each on desktop and mobile Chrome |
| `pages/` | Page Object Model: one class per screen, so tests read like user stories |
| `fixtures/` | Shared test data and custom Playwright fixtures (`loggedIn`) |
| `playwright.config.js` | Config: base URL, auto-started web server, two device projects, traces and screenshots on failure |
| `.github/workflows/playwright.yml` | CI: runs the whole suite on every push and pull request |
| `learning-journal/` | My earlier JavaScript lessons and progress log, kept for reference |
| `ai/` | Generates test cases from a requirement with an LLM (review before use) |
| `docs/` | Step-by-step learning guides, starting from zero |

## Quick start

You need [Node.js 20 or newer](https://nodejs.org) and Git.

```bash
git clone https://github.com/RajSindhav/playwright-ai-test-framework.git
cd playwright-ai-test-framework
npm install
npx playwright install chromium
npm test
npm run report     # opens the HTML report
```

`npm test` starts the demo shop for you, runs all tests, then stops it.

## Learn it from zero

Read these in order. Each guide explains the why, then the commands, then what you should see.

1. [Set up your machine](docs/01-setup.md)
2. [Tour of the project](docs/02-project-tour.md)
3. [Run, debug and read reports](docs/03-running-and-debugging.md)
4. [Write your first test](docs/04-writing-tests.md)
5. [Page Objects and fixtures](docs/05-page-objects-and-fixtures.md)
6. [API testing](docs/06-api-testing.md)
7. [Continuous integration with GitHub Actions](docs/07-ci.md)
8. [AI-assisted test design](docs/08-ai-test-design.md)
9. [Cheat sheet and common errors](docs/09-cheatsheet.md)

## Demo shop logins

| User | Password | Behaviour |
| --- | --- | --- |
| `qa_user` | `Test@1234` | Logs in normally |
| `locked_user` | `Test@1234` | Rejected with "locked out" |

## Status and honesty notes

- All tests were run locally with Playwright 1.63.0 on Chromium (desktop and Pixel 7 emulation). Firefox and WebKit are not configured.
- The AI generator's parsing and request handling are covered by an offline self-test (`npm run ai:selftest`). It has not been run against the live API in this repo's history, so treat its output as a draft.
- CI runs the same suite on GitHub Actions (Ubuntu, Chromium). The latest runs passed; the Actions tab shows the full history.

## License

MIT
