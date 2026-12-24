# 8. AI-assisted test design

The idea: use a language model to draft test cases from a requirement, then let a human review them. The model proposes; the tester decides.

## Try it

1. Get an API key from the Anthropic Console and keep it secret. Never commit it.
2. Set it for your terminal session.

Mac/Linux:
```bash
export ANTHROPIC_API_KEY=your-key-here
```
Windows PowerShell:
```powershell
$env:ANTHROPIC_API_KEY = "your-key-here"
```

3. Run:
```bash
npm run ai:cases -- ai/requirements/checkout.md
```
4. Read `ai/output/checkout.md`. Compare it with `tests/checkout.spec.js`:
   - Which cases did the AI find that we missed?
   - Which cases are wrong or invented?
   - Which are duplicates?

## How the script works (`ai/generate-test-cases.js`)

1. Reads a requirement file.
2. Sends a prompt asking for a JSON array of test cases with fixed fields.
3. Calls the Anthropic Messages API with `fetch`.
4. Extracts the JSON, validates every field, and writes Markdown.

Validation matters: model output is text, so the script rejects anything that is not the shape it expects.

## The self-test

`npm run ai:selftest` checks parsing, validation and request shape using a fake `fetch`. It needs no key and no network. This is how you test code that depends on an unpredictable service: replace the service with a fake.

## Rules of thumb

- Give the model the full requirement and tell it not to invent features.
- Always review output. Models can miss rules or add wrong ones.
- Do not paste confidential data into prompts.
- Automate only the cases you have reviewed and agreed with.

Next: [Cheat sheet and common errors](09-cheatsheet.md).
