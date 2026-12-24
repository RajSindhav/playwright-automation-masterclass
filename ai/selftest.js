// Offline checks for the generator's parsing and request handling. No API key needed.
const assert = require('assert');
const { parseCases, toMarkdown, generate } = require('./generate-test-cases');

const sample = [{ id: 'TC-01', title: 'Order succeeds', type: 'positive', steps: ['Add item', 'Check out'], expected: 'Confirmation shown' }];

// JSON wrapped in prose / code fences is still parsed
assert.deepStrictEqual(parseCases('Here you go:\n```json\n' + JSON.stringify(sample) + '\n```'), sample);

// Missing fields and non-JSON are rejected
assert.throws(() => parseCases('[{"id":"TC-01"}]'), /missing/);
assert.throws(() => parseCases('no json here'), /No JSON array/);

// Markdown output contains the essentials
const md = toMarkdown('checkout', sample);
assert.ok(md.includes('## TC-01: Order succeeds') && md.includes('Expected: Confirmation shown'));

(async () => {
  // Request shape and response handling with a fake fetch
  let seen;
  const fakeFetch = async (url, opts) => {
    seen = { url, opts };
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: JSON.stringify(sample) }] }) };
  };
  const cases = await generate('req', { fetchImpl: fakeFetch, apiKey: 'test-key' });
  assert.strictEqual(cases.length, 1);
  assert.strictEqual(seen.opts.headers['x-api-key'], 'test-key');
  assert.ok(JSON.parse(seen.opts.body).messages[0].content.includes('Requirement:\nreq'));

  // API errors surface clearly
  await assert.rejects(
    generate('req', { fetchImpl: async () => ({ ok: false, status: 401, text: async () => 'bad key' }), apiKey: 'k' }),
    /API error 401/
  );
  await assert.rejects(generate('req', { apiKey: '' }), /ANTHROPIC_API_KEY/);
  console.log('ai selftest: all checks passed');
})();
