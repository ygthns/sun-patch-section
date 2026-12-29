import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const { project, section, explain } = runInNewContext(scripts[0] + '\n({ project, section, explain })');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' != ' + b);

test('At 45 degrees the unshaded projection equals the window height', () => {
  const p = project(45, 0, .8);
  near(p.start, .8);
  near(p.end, 2.4);
  near(p.length, 1.6);
});

test('Half a metre of canopy moves only the far edge', () => {
  const a = project(35, .75, .8);
  const b = project(35, 1.25, .8);
  near(a.start, b.start);
  near(a.end - b.end, .5);
  assert.match(section(b, a), /PIN    35°/);
});

test('Tangent at the sill leaves the whole opening shaded', () => {
  const p = project(45, 1.4, 1);
  assert.ok(p.full);
  near(p.cutoff, 45);
  near(p.length, 0);
  assert.doesNotMatch(section(p), /fill="#ffda78"/);
});

test('The beam follows the corner between floor and wall', () => {
  const p = project(15, 1.25, 1.5);
  assert.equal(p.length.toFixed(2), '0.40');
  assert.ok(p.upper > 0);
  assert.match(section(p), /823,365 823,/);
});

test('Very low sun can miss the floor and hit only the wall', () => {
  const p = project(10, 0, 1.5);
  near(p.length, 0);
  near(p.upper - p.lower, .9);
  assert.ok(p.lower > 0 && !p.full);
  assert.match(explain(p), /back wall/);
});

test('All slider combinations give finite geometry and bounded exposure', () => {
  for (let a = 10; a <= 80; a++) {
    for (let s = 0; s <= 30; s++) {
      let previous = 6;
      for (let d = 0; d <= 36; d++) {
        const p = project(a, d / 20, s / 20);
        assert.ok(p.length >= 0 && p.length <= previous + 1e-10);
        assert.ok(p.lower >= 0 && p.upper <= 2.4 && p.end >= 0);
        assert.ok(p.start <= 6 && p.end <= 6 && Number.isFinite(p.cutoff));
        previous = p.length;
      }
    }
  }
});

test('Input events, comparison, reset and SVG export use the selected values', () => {
  const elements = {};
  for (const match of html.matchAll(/<[^>]+ id="([^"]+)"[^>]*>/g)) {
    const value = / value="([^"]+)"/.exec(match[0])?.[1];
    elements[match[1]] = {value, defaultValue: value, addEventListener(name, fn){this[name]=fn}};
  }
  const preset = {dataset:{angle:65}, setAttribute(){}};
  const anchor = {click(){this.clicked=true}};
  const document = {
    getElementById: id => elements[id],
    querySelectorAll: () => [preset],
    createElement: () => anchor,
  };
  runInNewContext(scripts.join('\n'), {document, URL, Blob, setTimeout: fn => fn()});
  assert.equal(elements.length.textContent, '1.54 m');
  elements.pin.onclick();
  elements.depth.value = 1.25;
  elements.depth.input();
  assert.equal(elements.length.textContent, '1.04 m');
  assert.match(elements.drawing.innerHTML, /PIN    35°/);
  preset.onclick();
  assert.equal(elements.length.textContent, '0.00 m');
  elements.save.onclick();
  assert.equal(anchor.download, 'sun-section-65deg.svg');
  assert.ok(anchor.clicked);
  elements.reset.onclick();
  assert.doesNotMatch(elements.drawing.innerHTML, /PIN    35°/);
  assert.equal(elements.length.textContent, '1.54 m');
});
