# 1. Set up your machine

Goal: be able to run `npm test` successfully.

## What you are installing, and why

| Tool | What it is | Why you need it |
| --- | --- | --- |
| Node.js | Runs JavaScript outside a browser | Playwright is a Node program |
| npm | Comes with Node. Downloads libraries | Installs Playwright |
| Git | Tracks versions of your code | Gets this project and saves your changes |
| A code editor | We suggest VS Code | Easier to read and edit code |

## Step 1: Install Node.js

1. Go to https://nodejs.org and download the LTS version (20 or newer).
2. Run the installer and accept the defaults.
3. Open a **new** terminal (PowerShell on Windows) and check:

```bash
node -v    # should print v20.x.x or higher
npm -v     # should print a version number
```

If `node` is "not recognized", close and reopen the terminal. If it still fails, restart the computer.

## Step 2: Install Git

Download from https://git-scm.com and install with defaults. Check with `git --version`.

## Step 3: Get the project

```bash
git clone https://github.com/RajSindhav/playwright-automation-masterclass.git
cd playwright-automation-masterclass
```

`clone` copies the repository to your computer. `cd` moves your terminal into that folder.

## Step 4: Install the dependencies

```bash
npm install
```

npm reads `package.json`, sees that this project needs `@playwright/test`, and downloads it into a folder called `node_modules`. Never edit `node_modules` and never commit it (it is listed in `.gitignore`).

## Step 5: Install the browser

```bash
npx playwright install chromium
```

Playwright controls real browsers. This command downloads a copy of Chromium that Playwright manages. `npx` runs a program that npm installed.

## Step 6: Check that it works

```bash
npm test
```

You should end with a line like `50 passed`. If not, see [the cheat sheet](09-cheatsheet.md#common-errors).

## What to do next

Continue with [the project tour](02-project-tour.md).
