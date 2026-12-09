/**
 * GrackerAI PageLens — floating button that hands the current URL to an AI provider.
 *
 * <script src="https://cdn.example.com/summarize.min.js"
 *         data-position="bottom-right"
 *         data-providers="chatgpt,claude,aimode"
 *         data-offset="24px"
 *         defer></script>
 */
(function (root) {
  'use strict';

  // Brand marks, inlined so the widget makes zero network requests.
  // Source: @lobehub/icons-static-svg (MIT). Monochrome brands draw in currentColor
  // so they stay legible in both the light and dark menu.
  var STAR = 'M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z';

  var ICONS = {
    chatgpt: '<path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"/>',
    claude: '<path fill="#D97757" d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"/>',
    gemini: '<path fill="#3186FF" d="' + STAR + '"/>',
    aioverview: '<path fill="#4285F4" d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z"/><path fill="#34A853" d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z"/><path fill="#FBBC05" d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z"/><path fill="#EB4335" d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z"/>',
    // Same sparkle as Gemini — that is genuinely Google's AI Mode mark — tinted
    // with the Search palette so the two are told apart at a glance.
    aimode: '<defs><linearGradient id="stp-aimode" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse"><stop stop-color="#4285F4"/><stop offset=".5" stop-color="#EA4335"/><stop offset="1" stop-color="#FBBC05"/></linearGradient></defs><path fill="url(#stp-aimode)" d="' + STAR + '"/>',
    grok: '<path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"/>',
    copilot: '<path d="M9 23l.073-.001a2.53 2.53 0 01-2.347-1.838l-.697-2.433a2.529 2.529 0 00-2.426-1.839h-.497l-.104-.002c-4.485 0-2.935-5.278-1.75-9.225l.162-.525C2.412 3.99 3.883 1 6.25 1h8.86c1.12 0 2.106.745 2.422 1.829l.715 2.453a2.53 2.53 0 002.247 1.823l.147.005.534.001c3.557.115 3.088 3.745 2.156 7.206l-.113.413c-.154.548-.315 1.089-.47 1.607l-.163.525C21.588 20.01 20.116 23 17.75 23h-8.75zm8.22-15.89l-3.856.001a2.526 2.526 0 00-2.35 1.615L9.21 15.04a2.529 2.529 0 01-2.43 1.847l3.853.002c1.056 0 1.992-.661 2.361-1.644l1.796-6.287a2.529 2.529 0 012.43-1.848z"/>',
    bingaimode: '<path d="M11.97 7.569a.92.92 0 00-.805.863c-.013.195-.01.209.43 1.347 1 2.59 1.242 3.214 1.283 3.302.099.213.237.413.41.592.134.138.222.212.37.311.26.176.39.224 1.405.527.989.295 1.529.49 1.994.723.603.302 1.024.644 1.29 1.051.191.292.36.815.434 1.342.029.206.029.661 0 .847a2.491 2.491 0 01-.376 1.026c-.1.151-.065.126.081-.058.415-.52.838-1.408 1.054-2.213a6.728 6.728 0 00.102-3.012 6.626 6.626 0 00-3.291-4.53 104.157 104.157 0 00-1.322-.698l-.254-.133a737.941 737.941 0 01-1.575-.827c-.548-.29-.78-.406-.846-.426a1.376 1.376 0 00-.29-.045l-.093.01z" fill="url(#stp-bing-0)"/><path d="M13.164 17.24a4.385 4.385 0 00-.202.125 511.45 511.45 0 00-1.795 1.115 163.087 163.087 0 01-.989.614l-.463.288a99.198 99.198 0 01-1.502.941c-.326.2-.704.334-1.09.387-.18.024-.52.024-.7 0a2.807 2.807 0 01-1.318-.538 3.665 3.665 0 01-.543-.545 2.837 2.837 0 01-.506-1.141 2.161 2.161 0 00-.041-.182c-.008-.008.006.138.032.33.027.199.085.487.147.733.482 1.907 1.85 3.457 3.705 4.195a6.31 6.31 0 001.658.412c.22.025.844.035 1.074.017 1.054-.08 1.972-.393 2.913-.992a325.28 325.28 0 01.937-.596l.384-.244.684-.435.234-.149.009-.005.025-.017.013-.007.172-.11.597-.38c.76-.481.987-.65 1.34-.998.148-.146.37-.394.381-.425.002-.007.042-.068.088-.136a2.49 2.49 0 00.373-1.023 4.181 4.181 0 000-.847 4.336 4.336 0 00-.318-1.137c-.224-.472-.7-.9-1.383-1.245a2.972 2.972 0 00-.406-.181c-.01 0-.646.392-1.413.87a7089.171 7089.171 0 00-1.658 1.031l-.439.274z" fill="url(#stp-bing-1)" fill-rule="nonzero"/><path d="M4.003 14.946l.004 3.33.042.193c.134.604.366 1.04.77 1.445a2.701 2.701 0 001.955.814c.536 0 1-.135 1.479-.43l.703-.435.556-.346V8.003c0-2.306-.004-3.675-.012-3.782a2.734 2.734 0 00-.797-1.765c-.145-.144-.268-.24-.637-.496A1780.102 1780.102 0 015.762.362C5.406.115 5.38.098 5.271.059a.943.943 0 00-1.254.696C4.003.818 4 1.659 4 6.223v5.394H4l.003 3.329z" fill="url(#stp-bing-2)" fill-rule="nonzero"/><defs><radialGradient cx="93.717%" cy="77.818%" fx="93.717%" fy="77.818%" gradientTransform="scale(-1 -.7146) rotate(49.288 2.035 -2.198)" id="stp-bing-0" r="143.691%"><stop offset="0%" stop-color="#00CACC"/><stop offset="100%" stop-color="#048FCE"/></radialGradient><radialGradient cx="13.893%" cy="71.448%" fx="13.893%" fy="71.448%" gradientTransform="scale(.6042 1) rotate(-23.34 .184 .494)" id="stp-bing-1" r="149.21%"><stop offset="0%" stop-color="#00BBEC"/><stop offset="100%" stop-color="#2756A9"/></radialGradient><linearGradient id="stp-bing-2" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#00BBEC"/><stop offset="100%" stop-color="#2756A9"/></linearGradient></defs>',
    perplexity: '<path fill="#22B8CD" d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z"/>'
  };

  function svg(key) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true">' + ICONS[key] + '</svg>';
  }

  var PROVIDERS = {
    chatgpt: {
      name: 'ChatGPT',
      icon: ICONS.chatgpt,
      url: function (q) { return 'https://chatgpt.com/?hints=search&q=' + q; }
    },
    claude: {
      name: 'Claude',
      icon: ICONS.claude,
      url: function (q) { return 'https://claude.ai/new?q=' + q; }
    },
    gemini: {
      name: 'Gemini',
      icon: ICONS.gemini,
      url: function (q) { return 'https://gemini.google.com/app?q=' + q; }
    },
    aioverview: {
      name: 'AI Overview',
      icon: ICONS.aioverview,
      url: function (q) { return 'https://www.google.com/search?q=' + q; }
    },
    aimode: {
      name: 'AI Mode',
      icon: ICONS.aimode,
      url: function (q) { return 'https://www.google.com/search?udm=50&q=' + q; }
    },
    grok: {
      name: 'Grok',
      icon: ICONS.grok,
      url: function (q) { return 'https://grok.com/?q=' + q; }
    },
    copilot: {
      name: 'Copilot',
      icon: ICONS.copilot,
      url: function (q) { return 'https://copilot.microsoft.com/?q=' + q; }
    },
    bingaimode: {
      name: 'Bing AI Mode',
      icon: ICONS.bingaimode,
      url: function (q) { return 'https://www.bing.com/copilotsearch?q=' + q; }
    },
    perplexity: {
      name: 'Perplexity',
      icon: ICONS.perplexity,
      url: function (q) { return 'https://www.perplexity.ai/search?q=' + q; }
    }
  };

  var ORDER = ['chatgpt', 'claude', 'aioverview', 'aimode', 'gemini', 'grok', 'copilot', 'bingaimode', 'perplexity'];

  // anchor -> [css for the container, menu stack direction, menu alignment]
  var POSITIONS = {
    'top-left': { css: { top: 'O', left: 'O' }, dir: 'down', align: 'start' },
    'top-center': { css: { top: 'O', left: '50%', transform: 'translateX(-50%)' }, dir: 'down', align: 'center' },
    'top-right': { css: { top: 'O', right: 'O' }, dir: 'down', align: 'end' },
    // The side anchors are edge tabs: docked flush to the viewport edge, so they
    // ignore the horizontal offset. The menu opens inward beside the tab.
    'middle-left': { css: { top: '50%', left: '0', transform: 'translateY(-50%)' }, dir: 'down', align: 'start', side: 'left' },
    'middle-right': { css: { top: '50%', right: '0', transform: 'translateY(-50%)' }, dir: 'down', align: 'end', side: 'right' },
    'bottom-left': { css: { bottom: 'O', left: 'O' }, dir: 'up', align: 'start' },
    'bottom-center': { css: { bottom: 'O', left: '50%', transform: 'translateX(-50%)' }, dir: 'up', align: 'center' },
    'bottom-right': { css: { bottom: 'O', right: 'O' }, dir: 'up', align: 'end' }
  };

  var DEFAULTS = {
    position: 'bottom-right',
    x: '',                 // custom position: overrides `position` when both x and y are set
    y: '',
    offset: '24px',        // distance from the edges for preset positions
    providers: 'chatgpt,claude,aioverview,aimode,gemini,grok,copilot',
    label: 'Summarize',
    prompt: 'Summarize this page in a few short bullet points, then list any key numbers or dates: {url}',
    accent: '#2563eb',
    theme: 'auto',         // auto | light | dark
    zIndex: '2147483000',
    openOn: 'hover',       // hover | click
    variant: 'pill',       // see VARIANTS
    effect: 'none',        // see EFFECTS
    fxColors: '',          // comma-separated; empty = accent + white
    fxWidth: '2px',        // ring thickness
    fxSpeed: ''            // one cycle, e.g. "3s"; empty = each effect's own default
  };

  var VARIANTS = ['pill', 'circle', 'ghost', 'glass', 'square', 'text'];
  var EFFECTS = ['none', 'trail', 'radar', 'glow', 'shimmer', 'ring'];

  /** Accent hex -> "r,g,b" so effects can build translucent shades of it. */
  function accentRgb(hex) {
    var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) return '37,99,235'; // the default accent, so a named colour still gets a usable glow
    var h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }

  function rgba(color, alpha) {
    return 'rgba(' + accentRgb(color) + ',' + alpha + ')';
  }

  function parseColors(list, accent) {
    var out = String(list || '').split(',').map(function (c) { return c.trim(); }).filter(Boolean);
    return out.length ? out : [accent, '#ffffff'];
  }

  /** Colour stops spread evenly between two gradient positions. */
  function stops(colors, from, to) {
    var n = colors.length;
    return colors.map(function (c, i) {
      var at = n === 1 ? to : from + ((to - from) * i) / (n - 1);
      return c + ' ' + Math.round(at * 10) / 10 + '%';
    }).join(',');
  }

  /**
   * Colour stops for an effect. Only the stops travel through a custom property —
   * the gradient itself is written in the stylesheet, because a var() nested inside
   * a custom property is substituted on the element that declares it, which would
   * freeze the rotating `--stp-a` angle at 0deg.
   */
  function fxStops(effect, colors) {
    switch (effect) {
      case 'shimmer': return stops(colors, 40, 60);
      case 'radar': return stops(colors, 45, 100);
      case 'ring': return stops(colors.concat(colors[0]), 0, 100);
      case 'glow': return stops(colors, 0, 100);
      default: return stops(colors, 60, 96); // trail: a comet head sweeping the border
    }
  }

  function duration(v) {
    v = String(v || '').trim();
    return /^[\d.]+$/.test(v) ? v + 's' : v;
  }

  function buildPrompt(tpl, url, title) {
    return tpl.replace(/\{url\}/g, url).replace(/\{title\}/g, title);
  }

  /** Full provider URL with the summarize prompt encoded in. */
  function providerUrl(key, url, title, tpl) {
    var p = PROVIDERS[key];
    if (!p) return null;
    return p.url(encodeURIComponent(buildPrompt(tpl || DEFAULTS.prompt, url, title || '')));
  }

  function parseProviders(list) {
    var out = [];
    String(list).split(',').forEach(function (k) {
      k = k.trim().toLowerCase();
      if (PROVIDERS[k] && out.indexOf(k) === -1) out.push(k);
    });
    return out.length ? out : parseProviders(DEFAULTS.providers);
  }

  /** Anchor/offset -> inline style string for the host element. */
  function positionStyle(opts) {
    var z = 'position:fixed;z-index:' + opts.zIndex + ';';
    if (opts.x && opts.y) return z + 'left:' + opts.x + ';top:' + opts.y + ';';
    var pos = POSITIONS[opts.position] || POSITIONS[DEFAULTS.position];
    var css = '';
    for (var k in pos.css) {
      css += k + ':' + (pos.css[k] === 'O' ? opts.offset : pos.css[k]) + ';';
    }
    return z + css;
  }

  function menuFlow(opts) {
    if (opts.x && opts.y) return { dir: 'down', align: 'start' };
    var pos = POSITIONS[opts.position] || POSITIONS[DEFAULTS.position];
    return { dir: pos.dir, align: pos.align };
  }

  var STYLE = [
    ':host{all:initial}',
    '*{box-sizing:border-box;margin:0;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '.wrap{position:relative;display:flex;flex-direction:column;gap:8px;align-items:var(--align)}',
    '.wrap[data-dir="up"]{flex-direction:column-reverse}',
    // Edge tab: the button hugs the edge and the menu opens inward, aligned to its top.
    '.wrap[data-side]{flex-direction:row;align-items:flex-start;gap:6px}',
    '.wrap[data-side="right"]{flex-direction:row-reverse}',
    '.wrap[data-side] .btn{writing-mode:vertical-rl;padding:14px 9px;font-size:13px;gap:7px}',
    // Right tab: the label turns and the icon moves to the far end with it, so the
    // tab mirrors the left one instead of just reading backwards.
    '.wrap[data-side="right"] .btn{flex-direction:row-reverse}',
    '.wrap[data-side="right"] .btn .txt{rotate:180deg}',
    // The tab keeps its variant's own shape; it just docks against the edge.
    '.btn{position:relative;display:inline-flex;align-items:center;gap:8px;border:0;cursor:pointer;',
    'padding:11px 16px;border-radius:999px;font-size:14px;font-weight:600;line-height:1;',
    'color:#fff;background:var(--accent);box-shadow:0 6px 20px rgba(0,0,0,.22);',
    'transition:box-shadow .15s ease}',
    '.btn:hover,.btn:focus-visible{box-shadow:0 10px 26px rgba(0,0,0,.28)}',
    '.btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}',
    '.btn svg{width:16px;height:16px;flex:none}',
    // Button variants. `pill` is the base rule above; the rest override it.
    '.v-circle{padding:0;width:52px;height:52px;border-radius:50%;justify-content:center}',
    '.v-circle .txt{display:none}',
    '.v-circle svg{width:21px;height:21px}',
    '.v-ghost,.v-glass,.v-square,.v-text{color:var(--fg)}',
    '.v-ghost svg,.v-glass svg,.v-square svg,.v-text svg{color:var(--accent)}',
    '.v-ghost{background:var(--bg);border:1px solid var(--line);box-shadow:0 4px 16px rgba(0,0,0,.14)}',
    '.v-glass{background:var(--glass);border:1px solid var(--line);',
    'backdrop-filter:blur(14px) saturate(1.6);-webkit-backdrop-filter:blur(14px) saturate(1.6)}',
    '.v-square{border-radius:10px;background:var(--bg);border:1px solid var(--line);',
    'box-shadow:0 4px 16px rgba(0,0,0,.14)}',
    '.v-text{background:none;box-shadow:none;padding:8px 10px;font-weight:500;text-decoration:underline;',
    'text-decoration-color:var(--line);text-underline-offset:4px}',
    '.v-text:hover,.v-text:focus-visible{box-shadow:none;text-decoration-color:var(--accent)}',
    '.menu{display:none;flex-direction:column;padding:6px;gap:2px;min-width:190px;',
    'border-radius:14px;background:var(--bg);border:1px solid var(--line);',
    'box-shadow:0 12px 40px rgba(0,0,0,.24);opacity:0;transform:translateY(4px);',
    'transition:opacity .13s ease,transform .13s ease}',
    '.wrap[data-open="1"] .menu{display:flex;opacity:1;transform:none}',
    // Anchored to the button instead of stacked with it, so the button never moves.
    '.menu{position:absolute}',
    '.wrap[data-dir="down"] .menu{top:100%;margin-top:8px}',
    '.wrap[data-dir="up"] .menu{bottom:100%;margin-bottom:8px}',
    '.wrap[data-align="start"] .menu{left:0}',
    '.wrap[data-align="end"] .menu{right:0}',
    '.wrap[data-align="center"] .menu{left:50%;transform:translate(-50%,4px)}',
    '.wrap[data-open="1"][data-align="center"] .menu{transform:translateX(-50%)}',
    '.wrap[data-side] .menu,.wrap[data-side][data-open="1"] .menu{top:50%;bottom:auto;margin:0;transform:translateY(-50%)}',
    '.wrap[data-side="left"] .menu{left:100%;right:auto;margin-left:6px}',
    '.wrap[data-side="right"] .menu{right:100%;left:auto;margin-right:6px}',
    '.item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;',
    'text-decoration:none;color:var(--fg);font-size:13.5px;font-weight:500;white-space:nowrap;cursor:pointer}',
    '.item:hover,.item:focus-visible{background:var(--hover);outline:none}',
    '.credit{display:block;margin-top:4px;padding:7px 10px 3px;border-top:1px solid var(--line);font-size:11px;',
    'font-weight:500;color:var(--fg);opacity:.6;text-decoration:none;white-space:nowrap}',
    '.credit:hover,.credit:focus-visible{opacity:1;text-decoration:underline;outline:none}',
    '.ico{width:18px;height:18px;flex:none;display:block}',
    // Motion effects, stackable on any variant. The band sits outside the button
    // and is masked hollow, so any gradient can ride it without covering the
    // button's own background. Colours, thickness and speed come from :host tokens.
    '.fx::before,.fx-ring::after{content:"";position:absolute;border-radius:inherit;pointer-events:none;',
    'inset:calc(-1 * var(--stp-w,2px));padding:var(--stp-w,2px);',
    '-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);',
    '-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);',
    'mask-composite:exclude}',
    '.fx-trail::before{animation:spin var(--stp-dur,3s) linear infinite;',
    'background:conic-gradient(from var(--stp-a,0deg),transparent 0 55%,var(--stp-stops),transparent)}',
    '.fx-radar::before{animation:spin var(--stp-dur,2.2s) linear infinite;',
    'background:conic-gradient(from var(--stp-a,0deg),transparent 0 20%,var(--stp-stops))}',
    '.fx-shimmer::before{background-size:300% 100%;animation:sweep var(--stp-dur,2.6s) linear infinite;',
    'background-image:linear-gradient(100deg,transparent 30%,var(--stp-stops),transparent 70%)}',
    '.fx-glow{animation:glow var(--stp-dur,2.2s) ease-in-out infinite}',
    '.fx-glow::before{background:linear-gradient(90deg,var(--stp-stops))}',
    '.fx-ring::after{animation:ping var(--stp-dur,1.9s) cubic-bezier(0,0,.2,1) infinite;',
    'background:conic-gradient(var(--stp-stops))}',
    '.fx-ring::before{content:none}',
    '@keyframes spin{to{--stp-a:360deg}}',
    '@keyframes sweep{to{background-position:-300% 0}}',
    '@keyframes glow{0%,100%{box-shadow:0 6px 20px rgba(0,0,0,.22),0 0 0 0 var(--stp-g1)}',
    '50%{box-shadow:0 6px 20px rgba(0,0,0,.22),0 0 24px 5px var(--stp-g2)}}',
    '@keyframes ping{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(1.32);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}'
  ].join('');

  var THEMES = {
    light: '--bg:#fff;--fg:#1a1a1e;--line:rgba(0,0,0,.08);--hover:rgba(0,0,0,.05);--glass:rgba(255,255,255,.7)',
    dark: '--bg:#1c1c20;--fg:#f2f2f5;--line:rgba(255,255,255,.1);--hover:rgba(255,255,255,.08);--glass:rgba(28,28,32,.62)'
  };

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h11M4 18h7"/><path d="M17.5 15.5l1.2 2.6 2.8 1.2-2.8 1.2-1.2 2.6-1.2-2.6-2.8-1.2 2.8-1.2z"/></svg>';

  function mount(opts) {
    var o = {};
    for (var k in DEFAULTS) o[k] = (opts && opts[k] != null && opts[k] !== '') ? String(opts[k]) : DEFAULTS[k];

    var host = document.createElement('div');
    host.setAttribute('data-summarize-this-page', '');
    host.style.cssText = positionStyle(o);

    var flow = menuFlow(o);
    var dark = o.theme === 'dark' ||
      (o.theme === 'auto' && root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').matches);

    var variant = VARIANTS.indexOf(o.variant) === -1 ? DEFAULTS.variant : o.variant;
    var effect = EFFECTS.indexOf(o.effect) === -1 ? DEFAULTS.effect : o.effect;

    var shadow = host.attachShadow({ mode: 'open' });
    var style = document.createElement('style');
    var colors = parseColors(o.fxColors, o.accent);
    var speed = duration(o.fxSpeed);
    style.textContent = ':host{--accent:' + o.accent + ';--accent-rgb:' + accentRgb(o.accent) +
      ';--align:' + flow.align + ';--stp-w:' + o.fxWidth +
      ';--stp-stops:' + fxStops(effect, colors) +
      ';--stp-g1:' + rgba(colors[0], 0.45) + ';--stp-g2:' + rgba(colors[1] || colors[0], 0.4) +
      (speed ? ';--stp-dur:' + speed : '') +
      ';' + THEMES[dark ? 'dark' : 'light'] + '}' + STYLE;
    shadow.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'wrap';
    wrap.setAttribute('data-dir', flow.dir);
    wrap.setAttribute('data-align', flow.align);
    var anchor = POSITIONS[o.position];
    if (anchor && anchor.side && !(o.x && o.y)) wrap.setAttribute('data-side', anchor.side);

    var btn = document.createElement('button');
    btn.className = 'btn v-' + variant + (effect === 'none' ? '' : ' fx fx-' + effect);
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    // The circle variant hides the label visually, so keep it for screen readers.
    btn.setAttribute('aria-label', o.label);
    btn.innerHTML = ICON + '<span class="txt"></span>';
    btn.lastChild.textContent = o.label;

    var menu = document.createElement('div');
    menu.className = 'menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Summarize with');

    parseProviders(o.providers).forEach(function (key) {
      var p = PROVIDERS[key];
      var a = document.createElement('a');
      a.className = 'item';
      a.setAttribute('role', 'menuitem');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = svg(key) + '<span></span>';
      a.lastChild.textContent = p.name;
      // Href is resolved on activation so SPA route changes summarize the current URL.
      a.addEventListener('mouseenter', setHref);
      a.addEventListener('focus', setHref);
      a.addEventListener('click', setHref);
      function setHref() { a.href = providerUrl(key, location.href, document.title, o.prompt); }
      menu.appendChild(a);
    });

    var credit = document.createElement('a');
    credit.className = 'credit';
    credit.setAttribute('role', 'menuitem');
    credit.target = '_blank';
    credit.rel = 'noopener';
    credit.href = 'https://gracker.ai/?utm_source=pagelens&utm_medium=widget&utm_campaign=' + encodeURIComponent(location.hostname);
    credit.textContent = 'AI visibility by GrackerAI';
    menu.appendChild(credit);

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    shadow.appendChild(wrap);

    var open = false;
    var closeTimer;
    function setOpen(v) {
      open = v;
      wrap.setAttribute('data-open', v ? '1' : '0');
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
    }
    function openNow() { clearTimeout(closeTimer); setOpen(true); }
    function closeSoon() { closeTimer = setTimeout(function () { setOpen(false); }, 220); }

    if (o.openOn === 'hover') {
      wrap.addEventListener('mouseenter', openNow);
      wrap.addEventListener('mouseleave', closeSoon);
      btn.addEventListener('focus', openNow);
    }
    // Click/tap always works — hover does not exist on touch, and it is the keyboard path too.
    btn.addEventListener('click', function () { open ? setOpen(false) : openNow(); });
    shadow.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (open && e.target !== host) setOpen(false);
    });
    setOpen(false);

    document.body.appendChild(host);
    return { el: host, destroy: function () { host.remove(); } };
  }

  // @property inside a shadow root's stylesheet does not register the custom
  // property, so the rotation angle is registered against the document instead.
  // Without it --stp-a is an unanimatable token and the trail/radar rings sit still.
  try {
    root.CSS.registerProperty({ name: '--stp-a', syntax: '<angle>', inherits: false, initialValue: '0deg' });
  } catch (e) { /* already registered, or a browser without the API: rings render static */ }

  var api = {
    mount: mount,
    providers: PROVIDERS,
    svg: svg,
    buttonIcon: ICON,
    order: ORDER,
    positions: Object.keys(POSITIONS),
    variants: VARIANTS,
    effects: EFFECTS,
    defaults: DEFAULTS,
    css: STYLE,
    accentRgb: accentRgb,
    fxStops: fxStops,
    parseColors: parseColors,
    providerUrl: providerUrl,
    positionStyle: positionStyle
  };
  root.SummarizeThisPage = api;

  // Auto-mount from the script tag's data-* attributes.
  var self = typeof document !== 'undefined' &&
    (document.currentScript || document.querySelector('script[src*="summarize"]'));
  if (self && !self.hasAttribute('data-manual')) {
    var opts = {};
    for (var d in DEFAULTS) {
      var attr = 'data-' + d.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); });
      if (self.hasAttribute(attr)) opts[d] = self.getAttribute(attr);
    }
    if (document.body) mount(opts);
    else document.addEventListener('DOMContentLoaded', function () { mount(opts); });
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
