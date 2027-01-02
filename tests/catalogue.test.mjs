import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getAllProducts, categories, productUrl } from '@/data/products';
import { catalogueRedirects } from '@/data/catalog/redirects.mjs';

const products = getAllProducts();
const byUrl = new Map(products.map((p) => [productUrl(p), p]));

test('every product has its own address, a real category, a photo and the facts its page needs', () => {
  assert.ok(products.length >= 500, `only ${products.length} products`);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length, 'two products share a slug');
  const known = new Set(categories.map((c) => c.slug));
  for (const p of products) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(known.has(p.category), `${p.slug}: unknown category ${p.category}`);
    assert.ok(p.image && existsSync(`public${p.image}`), `${p.slug}: photo ${p.image} is missing`);
    for (const k of ['name', 'description', 'origin', 'metaTitle', 'metaDescription']) assert.ok(String(p[k] || '').trim(), `${p.slug}: no ${k}`);
    if (p.hsCode) assert.match(p.hsCode, /^\d{4}(\.\d{2}){0,2}/, `${p.slug}: HS code ${p.hsCode}`);
  }
});

test('search titles are unique and fit in Google; descriptions fit too', () => {
  const seen = new Map();
  for (const p of products) {
    assert.ok(p.metaTitle.length <= 60, `${p.slug}: title is ${p.metaTitle.length} characters`);
    assert.ok(p.metaDescription.length <= 160, `${p.slug}: description is ${p.metaDescription.length} characters`);
    assert.ok(!seen.has(p.metaTitle), `${p.slug} and ${seen.get(p.metaTitle)} share a title`);
    seen.set(p.metaTitle, p.slug);
  }
});

test('no prices, stock claims or in-house laboratory in the catalogue', () => {
  const NO = /(US\$|₹|€|£|\bRs\.?|\bINR|\bUSD)\s?\d|\bin stock\b|\b(in-house|own) lab/i;
  for (const p of products) assert.doesNotMatch(JSON.stringify(p), NO, p.slug);
});

test('old product addresses lead to a live page in one step', () => {
  const plain = catalogueRedirects.filter(([from]) => !/[:*(]/.test(from));
  const sources = new Set(plain.map(([from]) => from.replace(/\/$/, '')));
  assert.equal(sources.size, plain.length, 'the same old address is listed twice');
  for (const [from, to] of plain) {
    assert.ok(!byUrl.has(`${from.replace(/\/$/, '')}/`), `${from} is a live product but redirects away`);
    assert.ok(!sources.has(to.replace(/\/$/, '')), `${from} → ${to} redirects again`);
    if (/^\/products\/[^/]+\/[^/]+\/$/.test(to)) assert.ok(byUrl.has(to), `${from} → ${to} does not exist`);
  }
});
