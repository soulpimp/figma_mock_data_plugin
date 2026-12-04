#!/usr/bin/env node
/**
 * Verify the built plugin before review or publishing.
 * Checks the manifest contract and that the build output is self-contained.
 */

const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const failures = [];

function fail(message) {
  failures.push(message);
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

let manifest;
try {
  manifest = JSON.parse(read('manifest.json'));
} catch (error) {
  console.error(`Could not parse manifest.json: ${error.message}`);
  process.exit(1);
}

if (!/^\d+$/.test(manifest.id ?? '')) {
  fail('manifest.json id must be the numeric Figma plugin ID');
}

if (manifest.documentAccess !== 'dynamic-page') {
  fail('manifest.json documentAccess must be "dynamic-page"');
}

if (
  !Array.isArray(manifest.networkAccess?.allowedDomains) ||
  manifest.networkAccess.allowedDomains.length === 0
) {
  fail('manifest.json networkAccess.allowedDomains must list at least one domain');
}

for (const key of ['main', 'ui']) {
  const value = manifest[key];
  if (typeof value !== 'string') {
    fail(`manifest.json ${key} must be a string`);
  } else if (!exists(value)) {
    fail(`manifest.json ${key} points to missing file: ${value}`);
  }
}

if (!exists('dist/code.js')) {
  fail('dist/code.js is missing; run npm run build');
} else if (read('dist/code.js').length < 1000) {
  fail('dist/code.js looks empty');
}

if (!exists('dist/ui.html')) {
  fail('dist/ui.html is missing; run npm run build');
} else {
  const html = read('dist/ui.html');

  if (!html.includes('<script>')) {
    fail('dist/ui.html is missing the inlined UI bundle');
  }

  if (/<script[^>]+src=["']\.?\/?ui\.js["']/i.test(html)) {
    fail('dist/ui.html still references ui.js');
  }

  if (/<link[^>]+href=["']\.?\/?ui\.css["']/i.test(html)) {
    fail('dist/ui.html still references ui.css');
  }
}

if (failures.length > 0) {
  console.error('Build verification failed:');
  for (const message of failures) {
    console.error(`- ${message}`);
  }
  process.exit(1);
}

console.log('Build verification passed.');
