export type MockRecord = Record<string, unknown>;

export type JsonParseResult =
  | { ok: true; records: MockRecord[] }
  | { ok: false; error: string };

/**
 * Parse and validate the Custom JSON textarea value.
 * Kept free of DOM and Figma APIs so it can be tested directly.
 */
export function parseJsonRecords(raw: string): JsonParseResult {
  const trimmed = raw.trim();

  if (!trimmed) {
    return { ok: false, error: 'Please enter a JSON array before applying.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    const parseMessage = err instanceof Error ? err.message : 'Invalid JSON syntax';
    return { ok: false, error: `Syntax error: ${parseMessage}` };
  }

  if (!Array.isArray(parsed)) {
    return {
      ok: false,
      error: 'Root value must be a JSON array, e.g. [{"name": "Alice"}].'
    };
  }

  if (parsed.length === 0) {
    return { ok: false, error: 'JSON array is empty. Add at least one object.' };
  }

  const hasInvalidItem = parsed.some(
    (item) => typeof item !== 'object' || item === null || Array.isArray(item)
  );

  if (hasInvalidItem) {
    return {
      ok: false,
      error: 'Every item in the JSON array must be a key-value object.'
    };
  }

  return { ok: true, records: parsed as MockRecord[] };
}

/**
 * Match a record key to a layer name.
 * Empty or whitespace-only keys are ignored so they cannot match every layer.
 */
export function matchesLayerName(layerName: string, key: string): boolean {
  const normalizedKey = key.trim().toLowerCase();
  if (!normalizedKey) return false;

  return layerName.trim().toLowerCase().includes(normalizedKey);
}

export type ComponentPropertyDefinitions = Record<
  string,
  { variantOptions?: string[] }
>;

/**
 * Resolve the variant options for an instance property.
 *
 * Figma keys `componentPropertyDefinitions` by the raw property name
 * (for example `"State#123:0"`), which is the same key used by
 * `InstanceNode.componentProperties`. Fall back to a base-name match so
 * definitions keyed without the suffix still resolve.
 */
export function getVariantOptions(
  definitions: ComponentPropertyDefinitions | undefined,
  propertyName: string
): string[] {
  if (!definitions) return [];

  const direct = definitions[propertyName]?.variantOptions;
  if (direct) return direct;

  const baseName = propertyName.split('#')[0].trim().toLowerCase();
  if (!baseName) return [];

  for (const [name, definition] of Object.entries(definitions)) {
    if (name.split('#')[0].trim().toLowerCase() === baseName) {
      return definition.variantOptions ?? [];
    }
  }

  return [];
}

export function getAvatarUrl(style: string, seed: string, index: number = 0): string {
  if (style === 'photo' || style === 'pravatar') {
    // Real face portraits by index (no API key needed)
    const avatarId = (index % 70) + 1;
    return `https://i.pravatar.cc/300?img=${avatarId}`;
  }

  if (style === 'picsum') {
    // Random general stock photos
    return `https://picsum.photos/seed/${encodeURIComponent(seed)}/300/300`;
  }

  // DiceBear vector illustrations
  const validDicebearStyles = ['avataaars', 'bottts', 'lorelei', 'notionists'];
  const selectedStyle = validDicebearStyles.includes(style) ? style : 'avataaars';

  return `https://api.dicebear.com/7.x/${selectedStyle}/png?seed=${encodeURIComponent(seed)}`;
}
