import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.chdir(mkdtempSync(path.join(tmpdir(), 'sunita-test-')));
const { jsonFile } = await import('@/lib/jsonFile');

test('enquiries sent at the same moment are all kept', async () => {
  const file = jsonFile('forms.json', () => ({ responses: [] }));
  let saving = true;
  const visitors = Array.from({ length: 4 }, async () => { while (saving) await file.read(); }); // others opening the form
  const saves = Array.from({ length: 50 }, (_, i) => file.update((db) => { db.responses.push(i); }));
  await Promise.all(saves).finally(() => { saving = false; });
  await Promise.all(visitors);
  assert.equal((await file.read()).responses.length, 50);
});

test('a damaged file is reported and left alone, never replaced by an empty one', async () => {
  writeFileSync('.data/shop.json', '{"customers":[{"id":1}');
  const file = jsonFile('shop.json', () => ({}));
  await assert.rejects(file.update((db) => { db.orders = []; }));
  assert.equal(readFileSync('.data/shop.json', 'utf8'), '{"customers":[{"id":1}');
});

test('one failed change does not block the next', async () => {
  const file = jsonFile('shipments.json', () => []);
  await assert.rejects(file.update(() => { throw new Error('no'); }));
  await file.update((rows) => { rows.push('kept'); });
  assert.deepEqual(await file.read(), ['kept']);
});
