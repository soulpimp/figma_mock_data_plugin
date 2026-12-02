import cssText from './ui.css';

const styleEl = document.createElement('style');
styleEl.textContent = cssText;
document.head.appendChild(styleEl);

// 1. Network and Image Fetch Listener
window.onmessage = async (event: MessageEvent) => {
  const msg = event.data?.pluginMessage;

  if (msg && msg.type === 'FETCH_IMAGE') {
    try {
      const response = await fetch(msg.url);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);

      const buffer = await response.arrayBuffer();
      const bytes = Array.from(new Uint8Array(buffer));

      parent.postMessage(
        {
          pluginMessage: {
            type: 'FETCH_IMAGE_SUCCESS',
            url: msg.url,
            bytes,
            requestId: msg.requestId
          }
        },
        '*'
      );
    } catch (err) {
      console.warn('Failed to fetch image in UI thread:', err);
      parent.postMessage(
        {
          pluginMessage: {
            type: 'FETCH_IMAGE_ERROR',
            url: msg.url,
            requestId: msg.requestId
          }
        },
        '*'
      );
    }
  }
};

// 2. Dynamic Window Resizing
const FIXED_WIDTH = 350;
const MIN_HEIGHT = 400;
const MAX_HEIGHT = 600;

function notifyWindowResize() {
  requestAnimationFrame(() => {
    const appEl = document.getElementById('app') || document.body;
    if (!appEl) return;

    const contentHeight = appEl.scrollHeight;
    const targetHeight = Math.min(Math.max(contentHeight, MIN_HEIGHT), MAX_HEIGHT);

    parent.postMessage(
      {
        pluginMessage: {
          type: 'RESIZE_WINDOW',
          width: FIXED_WIDTH,
          height: targetHeight
        }
      },
      '*'
    );
  });
}

function setupAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
      const parentItem = header.parentElement;
      if (!parentItem) return;

      const isAlreadyActive = parentItem.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach((item) => {
        item.classList.remove('active');
      });

      if (!isAlreadyActive) {
        parentItem.classList.add('active');
      }

      notifyWindowResize();
    });
  });

  // Open the first section (Single Template) by default
  const defaultActive = document.querySelector('.accordion-item');
  defaultActive?.classList.add('active');
  notifyWindowResize();
}

// 3. Single DOMContentLoaded Entry Point
document.addEventListener('DOMContentLoaded', () => {
  // Elements: Single Template Section
  const templateSelect = document.getElementById('template-select') as HTMLSelectElement | null;
  const avatarStyleGroup = document.getElementById('avatarStyleGroup');
  const avatarStyleSelect = document.getElementById('avatarStyle') as HTMLSelectElement | null;
  const tableOptions = document.getElementById('table-options') as HTMLDivElement | null;
  const initialRowsInput = document.getElementById('initial-rows') as HTMLInputElement | null;
  const btnTemplate = document.getElementById('btn-template') as HTMLButtonElement | null;

  // Elements: Batch & Selection Section
  const schemaSelect = document.getElementById('schema-select') as HTMLSelectElement | null;
  const batchCountInput = document.getElementById('batch-count') as HTMLInputElement | null;
  const btnBatchCreate = document.getElementById('btn-batch-create') as HTMLButtonElement | null;
  const btnPopulateExisting = document.getElementById('btn-populate-existing') as HTMLButtonElement | null;
  const btnAddRows = document.getElementById('btn-add-rows') as HTMLButtonElement | null;

  // Elements: Custom JSON Section
  const jsonInput = document.getElementById('json-input') as HTMLTextAreaElement | null;
  const jsonError = document.getElementById('json-error') as HTMLElement | null;
  const btnCustom = document.getElementById('btn-custom') as HTMLButtonElement | null;
  const btnLoadSample = document.getElementById('btn-load-sample') as HTMLButtonElement | null;

  // Read a number input using native constraint data, falling back when empty/invalid.
  function readCount(input: HTMLInputElement | null, fallback: number): number | null {
    if (!input) return fallback;

    const min = input.min === '' ? 1 : Number(input.min);
    const max = input.max === '' ? Number.POSITIVE_INFINITY : Number(input.max);
    const value = input.valueAsNumber;

    if (!Number.isFinite(value)) {
      input.reportValidity();
      return null;
    }

    const clamped = Math.min(Math.max(Math.trunc(value), min), max);
    if (clamped !== value) {
      input.value = String(clamped);
    }

    return clamped;
  }

  function setJsonError(message: string | null) {
    if (!jsonInput || !jsonError) return;

    if (message) {
      jsonInput.classList.add('has-error');
      jsonInput.setAttribute('aria-invalid', 'true');
      jsonInput.setAttribute('aria-describedby', 'json-error');
      jsonError.textContent = message;
      jsonError.hidden = false;
    } else {
      jsonInput.classList.remove('has-error');
      jsonInput.setAttribute('aria-invalid', 'false');
      jsonInput.removeAttribute('aria-describedby');
      jsonError.textContent = '';
      jsonError.hidden = true;
    }

    notifyWindowResize();
  }

  function updateTemplateControls() {
    if (!templateSelect) return;

    const selectedTemplate = templateSelect.value;
    const isCardTemplate = selectedTemplate === 'user_card' || selectedTemplate === 'product_card';
    const isDataTable = selectedTemplate === 'data_table';

    if (avatarStyleGroup) {
      avatarStyleGroup.hidden = !isCardTemplate;
    }

    if (tableOptions) {
      tableOptions.hidden = !isDataTable;
    }

    if (btnAddRows) {
      btnAddRows.hidden = !isDataTable;
    }

    notifyWindowResize();
  }

  // Initialize accordions & template visibility AFTER all const declarations
  setupAccordions();
  updateTemplateControls();

  // Observe container size changes (e.g., manual textarea resizing)
  const appEl = document.getElementById('app') || document.body;
  if (appEl && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => notifyWindowResize()).observe(appEl);
  }

  // Action 1: Single Template
  templateSelect?.addEventListener('change', updateTemplateControls);

  btnTemplate?.addEventListener('click', () => {
    const template = templateSelect?.value || 'user_card';
    const avatarStyle = avatarStyleSelect?.value || 'photo';

    if (template === 'user_card') {
      parent.postMessage({ pluginMessage: { type: 'CREATE_TEMPLATE_CARD', avatarStyle } }, '*');
    } else if (template === 'product_card') {
      parent.postMessage({ pluginMessage: { type: 'CREATE_TEMPLATE_PRODUCT', avatarStyle } }, '*');
    } else if (template === 'data_table') {
      const rowCount = readCount(initialRowsInput, 5);
      if (rowCount === null) return;
      parent.postMessage({ pluginMessage: { type: 'CREATE_TEMPLATE_TABLE', rowCount } }, '*');
    }
  });

  // Action 2: Batch Generate
  btnBatchCreate?.addEventListener('click', () => {
    const schema = schemaSelect?.value || 'user_profile';
    const count = readCount(batchCountInput, 6);
    if (count === null) return;

    parent.postMessage(
      {
        pluginMessage: {
          type: 'BATCH_CREATE_COMPONENTS',
          schema,
          count,
          avatarStyle: avatarStyleSelect?.value || 'photo'
        }
      },
      '*'
    );
  });

  // Action 3: Populate Selected Nodes
  const handlePopulate = () => {
    const schema = schemaSelect?.value || 'user_profile';
    const count = readCount(batchCountInput, 5);
    if (count === null) return;

    parent.postMessage(
      {
        pluginMessage: {
          type: 'GENERATE_CUSTOM_DATA',
          schema,
          count
        }
      },
      '*'
    );
  };

  btnPopulateExisting?.addEventListener('click', handlePopulate);

  // Action 4: Add Rows to Selected Table
  btnAddRows?.addEventListener('click', () => {
    const rowCount = readCount(batchCountInput, 3);
    if (rowCount === null) return;
    parent.postMessage({ pluginMessage: { type: 'ADD_TABLE_ROWS', count: rowCount } }, '*');
  });

  // Action 5: Custom JSON Data (Validation + Sample Loader)
  jsonInput?.addEventListener('input', () => {
    if (jsonInput.classList.contains('has-error')) {
      setJsonError(null);
    }
  });

  btnLoadSample?.addEventListener('click', (e) => {
    e.preventDefault();
    if (!jsonInput) return;

    const sampleData = [
      { name: 'Alice Chen', role: 'Staff Engineer', email: 'alice@example.com' },
      { name: 'Marcus Vance', role: 'Product Designer', email: 'marcus@example.com' }
    ];

    jsonInput.value = JSON.stringify(sampleData, null, 2);
    setJsonError(null);
  });

  btnCustom?.addEventListener('click', () => {
    if (!jsonInput) return;

    const raw = jsonInput.value.trim();
    if (!raw) {
      setJsonError('Please enter a JSON array before applying.');
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      const parseMessage = err instanceof Error ? err.message : 'Invalid JSON syntax';
      setJsonError(`Syntax error: ${parseMessage}`);
      return;
    }

    if (!Array.isArray(parsed)) {
      setJsonError('Root value must be a JSON array, e.g. [{"name": "Alice"}].');
      return;
    }

    if (parsed.length === 0) {
      setJsonError('JSON array is empty. Add at least one object.');
      return;
    }

    const hasInvalidItem = parsed.some(
      (item) => typeof item !== 'object' || item === null || Array.isArray(item)
    );
    if (hasInvalidItem) {
      setJsonError('Every item in the JSON array must be a key-value object.');
      return;
    }

    setJsonError(null);

    parent.postMessage(
      {
        pluginMessage: {
          type: 'APPLY_CUSTOM_JSON',
          records: parsed
        }
      },
      '*'
    );
  });
});