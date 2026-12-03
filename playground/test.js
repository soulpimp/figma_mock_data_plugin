/**
 * Lightweight smoke test for the playground builder.
 * Mocks the small slice of the Figma plugin API that code.js uses.
 */

const assert = require('node:assert/strict');

let closeMessage = null;

class MockNode {
  constructor(type) {
    this.type = type;
    this.name = '';
    this.children = [];
    this.parent = null;
    this.width = 100;
    this.height = 100;
    this.x = 0;
    this.y = 0;
    this.fills = [];
    this.strokes = [];
    this.layoutMode = 'NONE';
    this.primaryAxisSizingMode = 'AUTO';
    this.counterAxisSizingMode = 'AUTO';
    this.primaryAxisAlignItems = 'MIN';
    this.counterAxisAlignItems = 'MIN';
    this.itemSpacing = 0;
    this.paddingTop = 0;
    this.paddingRight = 0;
    this.paddingBottom = 0;
    this.paddingLeft = 0;
    this.cornerRadius = 0;
    this.strokeWeight = 1;
    this.strokeTopWeight = 1;
    this.strokeRightWeight = 1;
    this.strokeBottomWeight = 1;
    this.strokeLeftWeight = 1;
    this.strokesIncludedInLayout = true;
    this.clipsContent = false;
    this.layoutSizingHorizontal = 'FIXED';
    this.layoutSizingVertical = 'FIXED';
    this.textAutoResize = 'WIDTH_AND_HEIGHT';
    this.fontName = null;
    this.fontSize = 12;
    this.characters = '';
    this.lineHeight = null;
    this.letterSpacing = null;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
  }

  appendChild(child) {
    child.parent = this;
    this.children.push(child);
  }

  findOne(predicate) {
    for (const child of this.children) {
      if (predicate(child)) return child;
      const found = child.findOne(predicate);
      if (found) return found;
    }
    return null;
  }

  findAll(predicate) {
    const matches = [];
    for (const child of this.children) {
      if (predicate(child)) matches.push(child);
      matches.push(...child.findAll(predicate));
    }
    return matches;
  }
}

const page = new MockNode('PAGE');
page.name = 'Page 1';

let resolveClose;
const closed = new Promise((resolve) => {
  resolveClose = resolve;
});

const figma = {
  currentPage: page,
  createFrame: () => new MockNode('FRAME'),
  createText: () => new MockNode('TEXT'),
  createRectangle: () => new MockNode('RECTANGLE'),
  createEllipse: () => new MockNode('ELLIPSE'),
  loadFontAsync: async () => {},
  notify: () => {},
  closePlugin: (message) => {
    closeMessage = message;
    resolveClose();
  },
  viewport: {
    center: { x: 0, y: 0 },
    scrollAndZoomIntoView: () => {},
  },
};

global.figma = figma;
require('./code.js');

function descendants(node) {
  const out = [];
  for (const child of node.children) {
    out.push(child);
    out.push(...descendants(child));
  }
  return out;
}

function names(node) {
  return descendants(node).map((child) => child.name);
}

async function main() {
  await closed;
  assert.ok(!closeMessage || !closeMessage.startsWith('Could not'), closeMessage || 'builder failed');

  const root = page.findOne((node) => node.name === 'Mock Data Playground');
  assert.ok(root, 'root frame was not created');
  assert.equal(root.type, 'FRAME');

  const rootNames = names(root);
  for (const name of [
    'Header',
    'How to try it',
    'User cards',
    'Product cards',
    'Data table',
    'Copy JSON',
    'User cards JSON',
    'Product cards JSON',
  ]) {
    assert.ok(rootNames.includes(name), `missing ${name}`);
  }

  for (const cardName of ['User Card 1', 'User Card 2', 'User Card 3']) {
    const card = page.findOne((node) => node.name === cardName);
    assert.ok(card, `missing ${cardName}`);
    const cardNames = names(card);
    for (const layer of ['avatar', 'name', 'role', 'email']) {
      assert.ok(cardNames.includes(layer), `${cardName} missing ${layer}`);
    }
  }

  for (const cardName of ['Product Card 1', 'Product Card 2', 'Product Card 3']) {
    const card = page.findOne((node) => node.name === cardName);
    assert.ok(card, `missing ${cardName}`);
    const cardNames = names(card);
    for (const layer of ['image', 'category', 'name', 'price', 'rating']) {
      assert.ok(cardNames.includes(layer), `${cardName} missing ${layer}`);
    }
  }

  const table = page.findOne((node) => node.name === 'Data Table');
  assert.ok(table, 'missing Data Table');

  const rows = table.children.filter(
    (child) =>
      child.name.toLowerCase().includes('row') &&
      !child.name.toLowerCase().includes('header')
  );
  assert.equal(rows.length, 1, 'Data Table should contain exactly one template row');
  assert.equal(rows[0].name, 'Table Row 1');

  const rowNames = names(rows[0]);
  for (const layer of ['id', 'amount', 'status', 'date']) {
    assert.ok(rowNames.includes(layer), `table row missing ${layer}`);
  }

  console.log('Playground builder smoke test passed.');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
