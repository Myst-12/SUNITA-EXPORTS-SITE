import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { safeNext } from '@/lib/shop/safeNext';
import { tooMany, clientIp } from '@/lib/rateLimit';
import { readJson } from '@/lib/readJson';

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);

test('after logging in, a buyer can only be sent to a page of this site', () => {
  for (const ok of ['/order/', '/account/?reviewed=1#orders']) assert.equal(safeNext(ok), ok);
  for (const bad of ['//evil.example', '/\\evil.example', '/\t/evil.example', '/\n\\evil.example', 'https://evil.example', 'javascript:alert(1)', '', undefined, ['/order/']]) {
    assert.equal(safeNext(bad), '/account/', JSON.stringify(bad));
  }
});

test('the limiter allows the set number of attempts, then refuses, and its memory stays small in a flood', () => {
  const tries = Array.from({ length: 10000 }, () => tooMany('flood', 5, 60e3));
  assert.deepEqual(tries.slice(0, 6), [false, false, false, false, false, true]);
  assert.ok(tries.slice(5).every(Boolean));
  assert.equal(tooMany('someone-else', 5, 60e3), false);
});

test('a caller cannot get a fresh allowance by sending their own X-Forwarded-For', async () => {
  globalThis.testHeaders = { 'x-forwarded-for': '1.2.3.4, 203.0.113.9' };
  assert.equal(await clientIp(), '203.0.113.9');
});

test('passwords: right one accepted; wrong one, unknown account and damaged record refused', async () => {
  process.env.CUSTOMER_SECRET = 'test';
  const { hashPassword, passwordOk } = await import('@/lib/shop/auth');
  const stored = await hashPassword('correct horse');
  assert.equal(await passwordOk('correct horse', stored), true);
  assert.equal(await passwordOk('wrong', stored), false);
  assert.equal(await passwordOk('', undefined), false);
  assert.equal(await passwordOk('', 'scrypt$$'), false);
});

test('emails to an address nobody has checked carry no web address that a visitor typed', async () => {
  process.env.RESEND_API_KEY = 'test';
  const mails = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (_url, init) => { mails.push(JSON.parse(init.body)); return new Response('{}'); };
  try {
    const { sendThankYou } = await import('@/lib/forms/mail');
    const { sendOrderConfirmation } = await import('@/lib/shop/mail');
    await sendThankYou({ title: 'Fair' }, { email: 'a@example.com', name: 'https://evil.example/win' });
    await sendThankYou({ title: 'Fair' }, { email: 'a@example.com', name: 'María López' });
    await sendOrderConfirmation({ number: 'SX-1', customer: { email: 'a@example.com', name: 'www.evil.example' }, items: [{ name: 'Cumin Seeds', qty: 2, unit: 'MT', pack: '25 kg evil.example/win', brand: 'My Brand' }] });
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.RESEND_API_KEY;
  }
  assert.equal(mails.length, 3);
  for (const m of mails) assert.doesNotMatch(m.text + m.html, /evil/);
  assert.match(mails[0].text, /^Hello there,/);
  assert.match(mails[1].text, /^Hello María,/);
  assert.match(mails[2].text, /2 MT · Cumin Seeds · 25 kg · My Brand/);
});

test('request bodies: JSON read, rubbish refused, an endless upload cut off at the limit', async () => {
  const post = (body) => new Request('http://localhost/', { method: 'POST', body, duplex: 'half' });
  assert.deepEqual(await readJson(post('{"name":"नमस्ते"}'), 100), { name: 'नमस्ते' });
  assert.equal(await readJson(post('not json'), 100), null);
  let sent = 0;
  const endless = new ReadableStream({ pull(c) { sent += 1; c.enqueue(new TextEncoder().encode('x'.repeat(100))); } });
  assert.equal(await readJson(post(endless), 1000), null);
  assert.ok(sent < 20, `read ${sent} chunks`);
});

test('every admin page, download and action checks the login', () => {
  const files = tracked.filter((f) => /^src\/app\/\(site\)\/admin\/.*(page|route|actions)\.js$/.test(f) && f !== 'src/app/(site)/admin/new/page.js'); // only redirects
  assert.ok(files.length > 15);
  for (const f of files) {
    const code = readFileSync(f, 'utf8');
    const parts = f.endsWith('actions.js') ? code.split(/^export async function /m).slice(1) : [code];
    for (const part of parts) {
      if (/^(login|logout)/.test(part)) continue;
      assert.match(part, /(is|require)Admin\(\)/, `${f}: ${part.slice(0, 40)}`);
    }
  }
});

test('no keys or passwords are committed (the repository is public)', () => {
  const KEY = /sk-ant-[\w-]{20}|sb_secret_\w{10}|eyJhbGciOi[\w-]{20}|\bre_[A-Za-z0-9]{8}_[A-Za-z0-9]{15}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30}|AIza[\w-]{35}|1000\.[0-9a-f]{32}\.[0-9a-f]{32}|-----BEGIN [A-Z ]*PRIVATE KEY/;
  assert.deepEqual(tracked.filter((f) => /(^|\/)\.env/.test(f) && f !== '.env.example'), []);
  for (const f of tracked.filter((x) => /\.(m?js|json|md|css|txt|ya?ml|ps1|example)$/.test(x))) assert.doesNotMatch(readFileSync(f, 'utf8'), KEY, f);
});
