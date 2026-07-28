import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');

test('contains the complete eleven-slide talk', () => {
  const slides = html.match(/<section class="slide[^"]*" id="slide-\d+"/g) ?? [];
  assert.equal(slides.length, 11);
  assert.match(html, /Harness engineering, sem mistério/);
  assert.match(html, /Uma regra pede\. Um hook impõe\./);
});

test('teaches every harness-score dimension', () => {
  for (const dimension of [
    'Context & Guides',
    'Skills & Commands',
    'Hooks & Guardrails',
    'Sensors & Feedback',
    'CI Feedback',
    'Hygiene & Safety',
  ]) {
    assert.match(html, new RegExp(dimension.replace('&', '&amp;|&')));
  }
});

test('keeps the demo honest about its L3 target', () => {
  assert.match(html, /Por que esta demo é L3\?/);
  assert.match(app, /Sensors ≥ 60%/);
  assert.match(app, /Hooks ≥ 70%/);
});
