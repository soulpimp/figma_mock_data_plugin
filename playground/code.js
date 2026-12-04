/**
 * Mock Data Playground Builder
 *
 * Run this development plugin once in a fresh Figma file to create a
 * playground page for the published Mock Data Generator plugin.
 *
 * The builder is intentionally dependency-free and does not use the network.
 */

const COLORS = {
  canvas: '#F4F3F9',
  surface: '#FFFFFF',
  section: '#F8F8FC',
  border: '#E6E4F2',
  ink: '#191927',
  body: '#5B5B70',
  muted: '#6E6987',
  brand: '#6D5EF8',
  brandDeep: '#4B3BD4',
  brandSoft: '#E8E5FF',
  rating: '#D98B1F',
  code: '#1E1833',
  codeText: '#B9B2D6',
  codeTitle: '#F5F3FF',
};

const TABLE_COLUMNS = [
  { key: 'id', title: 'Transaction ID', width: 120, placeholder: 'TXN-000000' },
  { key: 'amount', title: 'Amount', width: 90, placeholder: '$0.00' },
  { key: 'status', title: 'Status', width: 90, placeholder: 'Pending' },
  { key: 'date', title: 'Date', width: 100, placeholder: '2026-01-01' },
];

const SAMPLE_USERS = [
  {
    name: 'Alice Chen',
    role: 'Staff Engineer',
    email: 'alice@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alice',
  },
  {
    name: 'Marcus Vance',
    role: 'Product Designer',
    email: 'marcus@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Marcus',
  },
  {
    name: 'Priya Nair',
    role: 'Design Lead',
    email: 'priya@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/png?seed=Priya',
  },
];

const SAMPLE_PRODUCTS = [
  {
    name: 'Aero Wireless Headphones',
    category: 'Audio',
    price: '$129.00',
    rating: '★ 4.7',
    image: 'https://picsum.photos/seed/aero-headphones/600/400',
  },
  {
    name: 'Lumen Desk Lamp',
    category: 'Lighting',
    price: '$84.00',
    rating: '★ 4.5',
    image: 'https://picsum.photos/seed/lumen-desk-lamp/600/400',
  },
  {
    name: 'Terra Ceramic Mug',
    category: 'Kitchen',
    price: '$24.00',
    rating: '★ 4.8',
    image: 'https://picsum.photos/seed/terra-ceramic-mug/600/400',
  },
];

function solid(hex) {
  const value = hex.replace('#', '');
  return {
    type: 'SOLID',
    color: {
      r: parseInt(value.slice(0, 2), 16) / 255,
      g: parseInt(value.slice(2, 4), 16) / 255,
      b: parseInt(value.slice(4, 6), 16) / 255,
    },
  };
}

function makeFrame(name, options = {}) {
  const frame = figma.createFrame();
  frame.name = name;

  if (options.width !== undefined && options.height !== undefined) {
    frame.resize(options.width, options.height);
  }

  if (options.layout) {
    frame.layoutMode = options.layout;
  }

  if (options.gap !== undefined) {
    frame.itemSpacing = options.gap;
  }

  if (options.padding !== undefined) {
    frame.paddingTop = options.padding;
    frame.paddingRight = options.padding;
    frame.paddingBottom = options.padding;
    frame.paddingLeft = options.padding;
  }

  frame.fills = options.fill ? [solid(options.fill)] : [];

  if (options.radius !== undefined) {
    frame.cornerRadius = options.radius;
  }

  if (options.stroke) {
    frame.strokes = [solid(options.stroke)];
    frame.strokeWeight = 1;
  }

  return frame;
}

function makeText(content, size, style, color, options = {}) {
  const node = figma.createText();
  node.fontName = { family: 'Inter', style };
  node.fontSize = size;
  node.textAutoResize = options.autoResize || 'WIDTH_AND_HEIGHT';

  if (options.width) {
    node.resize(options.width, 10);
  }

  node.characters = content;
  node.fills = [solid(color)];

  if (options.lineHeight) {
    node.lineHeight = { unit: 'PERCENT', value: options.lineHeight };
  }

  if (options.letterSpacing) {
    node.letterSpacing = { unit: 'PERCENT', value: options.letterSpacing };
  }

  return node;
}

function fillWidth(node) {
  if ('layoutSizingHorizontal' in node) {
    node.layoutSizingHorizontal = 'FILL';
  }
}

function makeUserCard(name) {
  const card = makeFrame(name, {
    width: 280,
    height: 120,
    layout: 'HORIZONTAL',
    gap: 16,
    padding: 16,
    fill: COLORS.surface,
    radius: 16,
    stroke: COLORS.border,
  });
  card.primaryAxisSizingMode = 'FIXED';
  card.counterAxisSizingMode = 'FIXED';
  card.counterAxisAlignItems = 'CENTER';

  const avatar = figma.createEllipse();
  avatar.name = 'avatar';
  avatar.resize(56, 56);
  avatar.fills = [solid(COLORS.brandSoft)];
  card.appendChild(avatar);

  const content = makeFrame('Content', { layout: 'VERTICAL', gap: 4 });
  content.primaryAxisSizingMode = 'AUTO';
  content.counterAxisSizingMode = 'AUTO';
  card.appendChild(content);
  fillWidth(content);
  content.counterAxisSizingMode = 'FIXED';

  const nameNode = makeText('Placeholder Name', 16, 'Bold', COLORS.ink);
  nameNode.name = 'name';
  const roleNode = makeText('Placeholder Role', 13, 'Regular', COLORS.body);
  roleNode.name = 'role';
  const emailNode = makeText('placeholder@example.com', 12, 'Regular', COLORS.muted);
  emailNode.name = 'email';

  for (const node of [nameNode, roleNode, emailNode]) {
    content.appendChild(node);
    fillWidth(node);
  }

  return card;
}

function makeProductCard(name) {
  const card = makeFrame(name, {
    width: 220,
    height: 280,
    layout: 'VERTICAL',
    gap: 8,
    padding: 12,
    fill: COLORS.surface,
    radius: 16,
    stroke: COLORS.border,
  });
  card.primaryAxisSizingMode = 'FIXED';
  card.counterAxisSizingMode = 'FIXED';
  card.primaryAxisAlignItems = 'SPACE_BETWEEN';

  const image = figma.createRectangle();
  image.name = 'image';
  image.resize(196, 140);
  image.cornerRadius = 10;
  image.fills = [solid(COLORS.brandSoft)];
  card.appendChild(image);
  fillWidth(image);

  const meta = makeFrame('Meta', { layout: 'VERTICAL', gap: 4 });
  meta.primaryAxisSizingMode = 'AUTO';
  meta.counterAxisSizingMode = 'AUTO';
  card.appendChild(meta);
  fillWidth(meta);
  meta.counterAxisSizingMode = 'FIXED';

  const category = makeText('CATEGORY', 10, 'Medium', COLORS.muted, { letterSpacing: 4 });
  category.name = 'category';
  const title = makeText('Product Title', 14, 'Bold', COLORS.ink);
  title.name = 'name';

  for (const node of [category, title]) {
    meta.appendChild(node);
    fillWidth(node);
  }

  const footer = makeFrame('Footer', { layout: 'HORIZONTAL' });
  footer.primaryAxisSizingMode = 'AUTO';
  footer.counterAxisSizingMode = 'AUTO';
  footer.primaryAxisAlignItems = 'SPACE_BETWEEN';
  footer.counterAxisAlignItems = 'CENTER';
  card.appendChild(footer);
  fillWidth(footer);

  const price = makeText('$0.00', 14, 'Bold', COLORS.ink);
  price.name = 'price';
  const rating = makeText('★ 0.0', 11, 'Medium', COLORS.rating);
  rating.name = 'rating';
  footer.appendChild(price);
  footer.appendChild(rating);

  return card;
}

function makeTable() {
  const table = makeFrame('Data Table', {
    layout: 'VERTICAL',
    fill: COLORS.surface,
    radius: 16,
    stroke: COLORS.border,
  });
  table.primaryAxisSizingMode = 'AUTO';
  table.counterAxisSizingMode = 'AUTO';
  table.clipsContent = true;

  const header = makeFrame('Table Header', { layout: 'HORIZONTAL', gap: 24, fill: COLORS.section });
  header.paddingTop = 12;
  header.paddingBottom = 12;
  header.paddingLeft = 16;
  header.paddingRight = 16;
  header.primaryAxisSizingMode = 'AUTO';
  header.counterAxisSizingMode = 'AUTO';

  for (const column of TABLE_COLUMNS) {
    const cell = makeText(column.title, 12, 'Bold', COLORS.body, {
      autoResize: 'NONE',
      width: column.width,
    });
    cell.resize(column.width, 16);
    header.appendChild(cell);
  }

  table.appendChild(header);

  const row = makeFrame('Table Row 1', { layout: 'HORIZONTAL', gap: 24, fill: COLORS.surface });
  row.paddingTop = 12;
  row.paddingBottom = 12;
  row.paddingLeft = 16;
  row.paddingRight = 16;
  row.primaryAxisSizingMode = 'AUTO';
  row.counterAxisSizingMode = 'AUTO';
  row.strokes = [solid('#F0F0F4')];
  row.strokeWeight = 1;
  row.strokeTopWeight = 0;
  row.strokeLeftWeight = 0;
  row.strokeRightWeight = 0;
  row.strokeBottomWeight = 1;
  row.strokesIncludedInLayout = false;

  for (const column of TABLE_COLUMNS) {
    const cell = makeText(column.placeholder, 13, 'Regular', COLORS.ink, {
      autoResize: 'NONE',
      width: column.width,
    });
    cell.name = column.key;
    cell.resize(column.width, 18);
    row.appendChild(cell);
  }

  table.appendChild(row);
  return table;
}

function makeCodeCard(title, data) {
  const card = makeFrame(title, {
    layout: 'VERTICAL',
    gap: 12,
    padding: 24,
    fill: COLORS.code,
    radius: 20,
  });
  card.primaryAxisSizingMode = 'AUTO';
  card.counterAxisSizingMode = 'FIXED';

  const titleNode = makeText(title, 12, 'Bold', COLORS.codeTitle);
  card.appendChild(titleNode);

  const codeNode = makeText(JSON.stringify(data, null, 2), 11, 'Regular', COLORS.codeText, {
    width: 500,
    autoResize: 'HEIGHT',
    lineHeight: 160,
  });
  card.appendChild(codeNode);
  fillWidth(codeNode);

  return card;
}

(async () => {
  const existing = figma.currentPage.findOne((node) => node.name === 'Mock Data Playground');
  if (existing) {
    figma.currentPage.selection = [existing];
    figma.viewport.scrollAndZoomIntoView([existing]);
    figma.closePlugin('A playground frame already exists on this page.');
    return;
  }

  await Promise.all([
    figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Bold' }),
  ]);

  const root = makeFrame('Mock Data Playground', {
    width: 1440,
    height: 100,
    layout: 'VERTICAL',
    gap: 48,
    fill: COLORS.canvas,
    radius: 32,
  });
  root.primaryAxisSizingMode = 'AUTO';
  root.counterAxisSizingMode = 'FIXED';
  root.paddingTop = 72;
  root.paddingRight = 80;
  root.paddingBottom = 72;
  root.paddingLeft = 80;

  const header = makeFrame('Header', { layout: 'VERTICAL', gap: 12 });
  header.primaryAxisSizingMode = 'AUTO';
  header.counterAxisSizingMode = 'FIXED';

  header.appendChild(
    makeText('MOCK DATA GENERATOR', 12, 'Bold', COLORS.brandDeep, { letterSpacing: 10 })
  );
  header.appendChild(makeText('Playground', 56, 'Bold', COLORS.ink));

  const subtitle = makeText(
    'A hands-on file for testing templates, batch generation, Custom JSON, and table rows. Select a frame, open the plugin, and try a flow.',
    18,
    'Regular',
    COLORS.body,
    { width: 900, autoResize: 'HEIGHT', lineHeight: 150 }
  );
  header.appendChild(subtitle);
  root.appendChild(header);
  fillWidth(header);
  fillWidth(subtitle);

  const guide = makeFrame('How to try it', {
    layout: 'VERTICAL',
    gap: 18,
    padding: 32,
    fill: COLORS.surface,
    radius: 24,
    stroke: COLORS.border,
  });
  guide.primaryAxisSizingMode = 'AUTO';
  guide.counterAxisSizingMode = 'FIXED';
  guide.appendChild(makeText('Try it in four steps', 20, 'Bold', COLORS.ink));

  const steps = [
    ['01', 'Select a card frame below.'],
    [
      '02',
      'Open Mock Data Generator → Custom Data (JSON Array). Paste the user JSON from section 04 and click Apply Custom JSON.',
    ],
    [
      '03',
      'For table rows, set Single Template to Data Table, select the Data Table frame, then use Batch Generation → Add Rows to Selected Table.',
    ],
    [
      '04',
      'For a batch, select a product card and use Batch Generation → Batch Generate New Items.',
    ],
  ];

  for (const [number, copy] of steps) {
    const row = makeFrame(`Step ${number}`, { layout: 'HORIZONTAL', gap: 14 });
    row.primaryAxisSizingMode = 'AUTO';
    row.counterAxisSizingMode = 'AUTO';
    row.counterAxisAlignItems = 'MIN';

    const numberNode = makeText(number, 12, 'Bold', COLORS.brandDeep, {
      autoResize: 'NONE',
      width: 24,
    });
    numberNode.resize(24, 18);
    row.appendChild(numberNode);

    const stepText = makeText(copy, 14, 'Regular', COLORS.body, {
      width: 900,
      autoResize: 'HEIGHT',
      lineHeight: 150,
    });
    row.appendChild(stepText);

    guide.appendChild(row);
    fillWidth(row);
    fillWidth(stepText);
  }

  root.appendChild(guide);
  fillWidth(guide);

  function addSection(eyebrow, title, copy) {
    const section = makeFrame(title, { layout: 'VERTICAL', gap: 16 });
    section.primaryAxisSizingMode = 'AUTO';
    section.counterAxisSizingMode = 'FIXED';

    section.appendChild(
      makeText(eyebrow, 11, 'Bold', COLORS.brandDeep, { letterSpacing: 8 })
    );
    section.appendChild(makeText(title, 32, 'Bold', COLORS.ink));

    const subtitleNode = makeText(copy, 14, 'Regular', COLORS.body, {
      width: 1000,
      autoResize: 'HEIGHT',
      lineHeight: 150,
    });
    section.appendChild(subtitleNode);

    root.appendChild(section);
    fillWidth(section);
    fillWidth(subtitleNode);

    return section;
  }

  const userSection = addSection(
    '01 · CUSTOM JSON',
    'User cards',
    'Select all three cards, then apply the user JSON below. Each card receives one record in order.'
  );
  const userRow = makeFrame('User card row', { layout: 'HORIZONTAL', gap: 24 });
  userRow.primaryAxisSizingMode = 'AUTO';
  userRow.counterAxisSizingMode = 'AUTO';
  userRow.counterAxisAlignItems = 'MIN';
  userSection.appendChild(userRow);
  fillWidth(userRow);

  for (const name of ['User Card 1', 'User Card 2', 'User Card 3']) {
    const card = makeUserCard(name);
    userRow.appendChild(card);
    card.layoutSizingHorizontal = 'FIXED';
    card.layoutSizingVertical = 'FIXED';
  }

  const productSection = addSection(
    '02 · BATCH GENERATION',
    'Product cards',
    'Select any product card and run Batch Generation to clone it into a grid with fresh products and photos.'
  );
  const productRow = makeFrame('Product card row', { layout: 'HORIZONTAL', gap: 24 });
  productRow.primaryAxisSizingMode = 'AUTO';
  productRow.counterAxisSizingMode = 'AUTO';
  productRow.counterAxisAlignItems = 'MIN';
  productSection.appendChild(productRow);
  fillWidth(productRow);

  for (const name of ['Product Card 1', 'Product Card 2', 'Product Card 3']) {
    const card = makeProductCard(name);
    productRow.appendChild(card);
    card.layoutSizingHorizontal = 'FIXED';
    card.layoutSizingVertical = 'FIXED';
  }

  const tableSection = addSection(
    '03 · ADD ROWS',
    'Data table',
    'Select the Data Table frame, then use Batch Generation → Add Rows to Selected Table. The plugin clones the last row with financial data.'
  );
  const table = makeTable();
  tableSection.appendChild(table);
  table.layoutSizingHorizontal = 'HUG';
  table.layoutSizingVertical = 'HUG';

  const sampleSection = addSection(
    '04 · SAMPLE DATA',
    'Copy JSON',
    'Open Custom Data (JSON Array), paste one array, then apply it to the matching selected frames.'
  );
  const codeRow = makeFrame('Sample JSON rows', { layout: 'HORIZONTAL', gap: 24 });
  codeRow.primaryAxisSizingMode = 'AUTO';
  codeRow.counterAxisSizingMode = 'AUTO';
  sampleSection.appendChild(codeRow);
  fillWidth(codeRow);

  const userCode = makeCodeCard('User cards JSON', SAMPLE_USERS);
  codeRow.appendChild(userCode);
  fillWidth(userCode);
  userCode.layoutSizingVertical = 'HUG';

  const productCode = makeCodeCard('Product cards JSON', SAMPLE_PRODUCTS);
  codeRow.appendChild(productCode);
  fillWidth(productCode);
  productCode.layoutSizingVertical = 'HUG';

  const footer = makeText(
    'Built with Mock Data Generator · github.com/soulpimp/figma_mock_data_plugin',
    12,
    'Regular',
    COLORS.muted
  );
  root.appendChild(footer);

  figma.currentPage.appendChild(root);
  root.x = 0;
  root.y = 0;

  figma.currentPage.selection = [root];
  figma.viewport.scrollAndZoomIntoView([root]);
  figma.closePlugin('Playground created. Save this file to publish it as the Community playground.');
})().catch((error) => {
  console.error('Playground build failed:', error);
  figma.closePlugin('Could not build the playground. Check the developer console.');
});
