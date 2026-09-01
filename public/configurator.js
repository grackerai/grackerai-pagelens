const $ = (id) => document.getElementById(id);
const W = () => window.SummarizeThisPage;

const state = {
  position: 'bottom-right',
  offset: '24px',
  x: '',
  y: '',
  label: 'Summarize',
  accent: '#2563eb',
  theme: 'auto',
  openOn: 'hover',
  variant: 'pill',
  effect: 'none',
  fxColors: '',
  fxWidth: '2px',
  fxSpeed: '3s',
  prompt: $('prompt').value,
  providers: ''
};
let handle = null;

function readProviders() {
  return [...document.querySelectorAll('[data-provider]')]
    .filter((el) => el.checked)
    .map((el) => el.dataset.provider)
    .join(',');
}

// One colour input per stop. Rebuilt only when the count changes, so typing in a
// picker never yanks focus.
let stopCount = 0;
function readStops() {
  const n = Number($('fxCount').value) || 1;
  if (n !== stopCount) {
    const existing = [...$('stops').querySelectorAll('input')].map((i) => i.value);
    $('stops').innerHTML = Array.from({ length: n }, (_, i) =>
      `<input type="color" value="${existing[i] || (i === 0 ? state.accent : '#ffffff')}" aria-label="Colour ${i + 1}">`
    ).join('');
    stopCount = n;
  }
  return [...$('stops').querySelectorAll('input')].map((i) => i.value).join(',');
}

/** The tag's attributes as raw [name, value] pairs — rendered twice, escaped once each. */
function tagAttrs() {
  const d = W().defaults;
  const attrs = [];
  // camelCase option -> kebab data attribute, same mapping the widget reads back.
  const attr = (k) => 'data-' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
  const add = (k, v) => {
    if (v && v !== d[k]) attrs.push([attr(k), String(v)]);
  };
  if (state.x && state.y) {
    add('x', state.x);
    add('y', state.y);
  } else {
    add('position', state.position);
    add('offset', state.offset);
  }
  add('variant', state.variant);
  add('effect', state.effect);
  // Motion tuning only means anything with an effect on, and the preview always
  // reflects the sliders — so emit all three verbatim rather than diffing defaults.
  if (state.effect !== 'none') {
    attrs.push(['data-fx-colors', state.fxColors], ['data-fx-width', state.fxWidth], ['data-fx-speed', state.fxSpeed]);
  }
  add('providers', state.providers);
  add('label', state.label);
  add('accent', state.accent);
  add('theme', state.theme);
  add('openOn', state.openOn);
  add('prompt', state.prompt);
  return attrs;
}

const escAttr = (s) => s.replace(/"/g, '&quot;');
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function tagText(attrs) {
  const pad = attrs.length ? '\n        ' + attrs.map(([n, v]) => `${n}="${escAttr(v)}"`).join('\n        ') : '';
  return `<script src="${escAttr($('cdn').value)}"${pad}\n        defer></script>`;
}

function tagHtml(attrs) {
  const pair = (n, v) =>
    `<span class="t-attr">${escHtml(n)}</span>=<span class="t-str">"${escHtml(v)}"</span>`;
  const pad = attrs.length ? '\n        ' + attrs.map(([n, v]) => pair(n, v)).join('\n        ') : '';
  return (
    `<span class="t-punc">&lt;script</span> ${pair('src', $('cdn').value)}${pad}` +
    `\n        <span class="t-attr">defer</span><span class="t-punc">&gt;&lt;/script&gt;</span>`
  );
}

function apply() {
  state.providers = readProviders();
  state.offset = $('offset').value;
  state.label = $('label').value;
  state.accent = $('accent').value;
  state.theme = $('theme').value;
  state.openOn = $('openOn').value;
  state.prompt = $('prompt').value;
  state.fxColors = readStops();
  state.fxWidth = $('fxWidth').value + 'px';
  state.fxSpeed = $('fxSpeed').value + 's';
  $('fxWidthOut').textContent = state.fxWidth;
  $('fxSpeedOut').textContent = state.fxSpeed;
  $('fxRow').classList.toggle('hidden', state.effect === 'none');
  const custom = state.position === 'custom';
  state.x = custom ? $('posX').value : '';
  state.y = custom ? $('posY').value : '';
  $('customRow').classList.toggle('hidden', !custom);
  $('offsetRow').classList.toggle('hidden', custom);

  if (handle) handle.destroy();
  handle = W().mount({ ...state, position: custom ? 'bottom-right' : state.position });

  const attrs = tagAttrs();
  $('snippet').innerHTML = tagHtml(attrs);
  $('snippet').dataset.plain = tagText(attrs);
  renderDemos();
}

// Motion tiles run the widget's own stylesheet inside a shadow root, so they stay
// honest without a second copy of the effect CSS living on this page. Surface
// colours come from the page's tokens, so the tiles sit in the page's palette.
function renderDemos() {
  const w = W();
  const page = getComputedStyle(document.documentElement);
  const tok = (n) => page.getPropertyValue(n).trim();
  const colors = w.parseColors(state.fxColors, state.accent);
  const base =
    `--accent:${state.accent};--accent-rgb:${w.accentRgb(state.accent)};` +
    `--stp-w:${state.fxWidth};--stp-dur:${state.fxSpeed};` +
    `--stp-g1:rgba(${w.accentRgb(colors[0])},.45);--stp-g2:rgba(${w.accentRgb(colors[1] || colors[0])},.4);` +
    `--bg:${tok('--color-paper')};--fg:${tok('--color-ink')};--line:${tok('--color-rule-2')};` +
    `--hover:${tok('--color-paper-3')};--glass:${tok('--color-paper-2')}`;
  document.querySelectorAll('[data-fx-demo]').forEach((el) => {
    const fx = el.dataset.fxDemo;
    const root = el.shadowRoot || el.attachShadow({ mode: 'open' });
    root.innerHTML =
      `<style>:host{${base};--stp-stops:${w.fxStops(fx, colors)}}${w.css}</style>` +
      `<span class="btn v-${state.variant}${fx === 'none' ? '' : ` fx fx-${fx}`}" style="pointer-events:none">` +
      `${w.buttonIcon}<span class="txt">${state.label || 'Summarize'}</span></span>`;
  });
}

// Both grids are single-select: highlight the clicked cell, store its value, re-mount.
function pickGrid(gridId, attr, key) {
  $(gridId).addEventListener('click', (e) => {
    const btn = e.target.closest(`[data-${attr}]`);
    if (!btn) return;
    state[key] = btn.dataset[attr];
    $(gridId).querySelectorAll(`[data-${attr}]`).forEach((b) => b.classList.toggle('on', b === btn));
    apply();
  });
}
pickGrid('posGrid', 'pos', 'position');
pickGrid('variantGrid', 'variant', 'variant');
pickGrid('effectGrid', 'effect', 'effect');

document.addEventListener('input', apply);
// navigator.clipboard is unavailable over plain http and can be permission-denied,
// so fall back to a selection copy rather than leaving the button dead.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  const was = btn.textContent;
  btn.addEventListener('click', async () => {
    btn.textContent = (await copyText($('snippet').dataset.plain)) ? 'Copied' : 'Press ⌘C';
    setTimeout(() => (btn.textContent = was), 1600);
  });
});

// Brand marks are owned by the widget; the chips just borrow them.
document.querySelectorAll('[data-icon]').forEach((el) => {
  el.innerHTML = W().svg(el.dataset.icon);
});

document.querySelector('[data-pos="bottom-right"]').classList.add('on');
document.querySelector('[data-variant="pill"]').classList.add('on');
document.querySelector('[data-effect="none"]').classList.add('on');
apply();
