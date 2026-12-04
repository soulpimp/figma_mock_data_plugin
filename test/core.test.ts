import assert from 'node:assert/strict';
import test from 'node:test';
import { getAvatarUrl, getVariantOptions, matchesLayerName, parseJsonRecords } from '../src/core';

test('parseJsonRecords rejects empty input', () => {
  const result = parseJsonRecords('   ');
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.error, 'Please enter a JSON array before applying.');
  }
});

test('parseJsonRecords reports syntax errors', () => {
  const result = parseJsonRecords('{bad');
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.error, /^Syntax error:/);
  }
});

test('parseJsonRecords requires an array root', () => {
  const result = parseJsonRecords('{}');
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(
      result.error,
      'Root value must be a JSON array, e.g. [{"name": "Alice"}].'
    );
  }
});

test('parseJsonRecords rejects an empty array', () => {
  const result = parseJsonRecords('[]');
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.error, 'JSON array is empty. Add at least one object.');
  }
});

test('parseJsonRecords rejects non-object items', () => {
  for (const raw of ['["x"]', '[1]', '[null]', '[["name"]]']) {
    const result = parseJsonRecords(raw);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(
        result.error,
        'Every item in the JSON array must be a key-value object.'
      );
    }
  }
});

test('parseJsonRecords accepts records', () => {
  const result = parseJsonRecords(
    '[{"name":"Alice"},{"name":"Marcus","role":"Designer"}]'
  );
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.deepEqual(result.records, [
      { name: 'Alice' },
      { name: 'Marcus', role: 'Designer' }
    ]);
  }
});

test('matchesLayerName matches case-insensitively and by substring', () => {
  assert.equal(matchesLayerName('name', 'name'), true);
  assert.equal(matchesLayerName('Name', 'name'), true);
  assert.equal(matchesLayerName('user_name', 'name'), true);
  assert.equal(matchesLayerName('Name', ' NAME '), true);
  assert.equal(matchesLayerName('email', 'name'), false);
});

test('matchesLayerName ignores empty keys', () => {
  assert.equal(matchesLayerName('anything', ''), false);
  assert.equal(matchesLayerName('anything', '   '), false);
});

test('getAvatarUrl selects the expected service', () => {
  assert.equal(
    getAvatarUrl('photo', 'ignored', 0),
    'https://i.pravatar.cc/300?img=1'
  );
  assert.equal(
    getAvatarUrl('pravatar', 'ignored', 69),
    'https://i.pravatar.cc/300?img=70'
  );
  assert.equal(
    getAvatarUrl('picsum', 'hello world'),
    'https://picsum.photos/seed/hello%20world/300/300'
  );
  assert.equal(
    getAvatarUrl('bottts', 'hello world'),
    'https://api.dicebear.com/7.x/bottts/png?seed=hello%20world'
  );
});

test('getAvatarUrl falls back to avataaars for unknown styles', () => {
  assert.equal(
    getAvatarUrl('unknown-style', 'seed'),
    'https://api.dicebear.com/7.x/avataaars/png?seed=seed'
  );
});

test('getVariantOptions resolves definitions by raw property name', () => {
  const definitions = {
    'State#123:0': { variantOptions: ['Default', 'Hover'] }
  };

  assert.deepEqual(getVariantOptions(definitions, 'State#123:0'), ['Default', 'Hover']);
});

test('getVariantOptions falls back to the base property name', () => {
  const definitions = {
    'State#123:0': { variantOptions: ['Default', 'Hover'] }
  };

  assert.deepEqual(getVariantOptions(definitions, 'State'), ['Default', 'Hover']);
  assert.deepEqual(getVariantOptions(definitions, 'state#999:1'), ['Default', 'Hover']);
});

test('getVariantOptions returns an empty list when unresolved', () => {
  assert.deepEqual(getVariantOptions(undefined, 'State'), []);
  assert.deepEqual(getVariantOptions({}, 'State'), []);
  assert.deepEqual(getVariantOptions({ 'Size#1:0': { variantOptions: ['S'] } }, 'State'), []);
  assert.deepEqual(getVariantOptions({ 'State#1:0': {} }, 'State'), []);
});
