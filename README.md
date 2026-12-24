# Playwright Automation Masterclass

A working Playwright test framework (JavaScript) with UI tests, API tests, page objects, CI, and an AI helper that turns written requirements into test cases.

It tests a small demo shop that lives in this repo (`demo-app/`), so everything runs offline and never depends on someone else's website.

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
git clone https://github.com/RajSindhav/playwright-automation-masterclass.git
cd playwright-automation-masterclass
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
- The first CI run on GitHub has not been checked yet. Open the Actions tab to see it.

## License

MIT
