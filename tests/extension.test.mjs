import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { URL } from 'node:url';

const extension = new URL('../.output/chrome-mv3/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', extension), 'utf8'));

test('the Chrome package includes the side panel and toolbar service worker', async () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.name, 'AI² Companion');
  assert.equal(manifest.minimum_chrome_version, '114');
  assert.equal(manifest.action?.default_title, 'Open AI² Companion');
  assert.equal(manifest.action.default_popup, undefined);
  assert.equal(manifest.side_panel?.default_path, 'sidepanel.html');

  const panel = await readFile(new URL(manifest.side_panel.default_path, extension), 'utf8');
  assert.match(panel, /<title>AI² Companion<\/title>/);
  const entryScript = panel.match(/<script\b[^>]*\bsrc="([^"]+)"/)?.[1];
  assert.ok(entryScript, 'the panel must load a JavaScript bundle');
  assert.ok((await readFile(new URL(entryScript.replace(/^\//, ''), extension))).length > 0);
  const stylesheet = panel.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"/)?.[1];
  assert.ok(stylesheet, 'the panel must load the compiled stylesheet');
  const css = await readFile(new URL(stylesheet.replace(/^\//, ''), extension), 'utf8');
  assert.match(css, /\.token-surface\s*\{/, 'Tailwind must emit the token card utility');
  assert.ok((await readFile(new URL(manifest.background.service_worker, extension))).length > 0);
});

test('the production extension requests only the side panel permission', () => {
  assert.deepEqual(manifest.permissions, ['sidePanel']);
  assert.deepEqual(manifest.host_permissions ?? [], []);
  assert.deepEqual(manifest.optional_permissions ?? [], []);
  assert.deepEqual(manifest.optional_host_permissions ?? [], []);
  assert.deepEqual(manifest.content_scripts ?? [], []);
});
