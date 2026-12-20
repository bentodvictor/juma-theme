#!/usr/bin/env node
/**
 * Juma Theme Validation Suite
 * Verifies:
 *  1. Valid JSON across palette, Dark theme, Light theme, and package.json
 *  2. 100% key parity between Juma Dark and Juma Light (colors, semanticTokenColors, tokenColors)
 *  3. Palette <-> VS Code theme <-> index.html hex synchronization
 *  4. WCAG 2.1 AA contrast compliance across editor syntax, comments, UI surfaces, buttons, badges, and terminal ANSI
 *  5. Anti-halation ceiling on primary text (10.5:1 - 14.0:1)
 *  6. Pastel chroma ceiling on syntax tokens (OKLab C <= 0.13)
 *  7. Minimum OKLab perceptual separation across core syntax roles (>= 0.085)
 *  8. Colorblindness (Deuteranopia & Protanopia) separation across status colors (OKLab >= 0.065)
 *  9. Distinct list/sidebar interactive states (never invisible inactive selection or colliding hover/selection)
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(clean)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
    a: clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1,
  };
}

function rgbToHex({ r, g, b }) {
  return (
    '#' +
    [r, g, b]
      .map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

function blend(fgHex, bgHex) {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  if (fg.a >= 1) return fg;
  return {
    r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)),
    g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)),
    b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)),
    a: 1,
  };
}

function relLum({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrast(fgHex, bgHex, underBgHex) {
  const resolvedBg = bgHex.length === 9 && underBgHex ? blend(bgHex, underBgHex) : hexToRgb(bgHex);
  const bgRgbHex = '#' + [resolvedBg.r, resolvedBg.g, resolvedBg.b].map(x => x.toString(16).padStart(2, '0')).join('');
  const resolvedFg = blend(fgHex, bgRgbHex);
  const l1 = relLum(resolvedFg);
  const l2 = relLum(resolvedBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function rgbToOklab({ r, g, b }) {
  const lin = v => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const lr = lin(r), lg = lin(g), lb = lin(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
  return { L, A, B, C: Math.hypot(A, B) };
}

function okDist(hex1, hex2) {
  const c1 = rgbToOklab(hexToRgb(hex1));
  const c2 = rgbToOklab(hexToRgb(hex2));
  return Math.sqrt((c1.L - c2.L) ** 2 + (c1.A - c2.A) ** 2 + (c1.B - c2.B) ** 2);
}

// Viénot 1999 sRGB-linear colorblindness simulation
function simulateCVD(hex, type) {
  const { r, g, b } = hexToRgb(hex);
  const toLin = v => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const fromLin = v => {
    const c = Math.max(0, Math.min(1, v));
    return 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  };
  const R = toLin(r), G = toLin(g), B = toLin(b);
  let r2, g2, b2;
  if (type === 'deuteranopia') {
    r2 = 0.367322 * R + 0.860646 * G - 0.227968 * B;
    g2 = 0.280085 * R + 0.672501 * G + 0.047413 * B;
    b2 = -0.011820 * R + 0.042940 * G + 0.968881 * B;
  } else {
    r2 = 0.152286 * R + 1.052583 * G - 0.204868 * B;
    g2 = 0.114503 * R + 0.786281 * G + 0.099216 * B;
    b2 = -0.003882 * R - 0.048116 * G + 1.051998 * B;
  }
  return rgbToHex({ r: fromLin(r2), g: fromLin(g2), b: fromLin(b2) });
}

const failures = [];
function assert(cond, msg) {
  if (!cond) failures.push(msg);
}

const pkg = readJson('package.json');
const palette = readJson('palette/colors.json');
const dark = readJson('themes/vscode/juma-dark.json');
const light = readJson('themes/vscode/juma-light.json');
const darkRaw = fs.readFileSync(path.join(ROOT, 'themes/vscode/juma-dark.json'), 'utf8').toUpperCase();
const lightRaw = fs.readFileSync(path.join(ROOT, 'themes/vscode/juma-light.json'), 'utf8').toUpperCase();
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// 1. Version, asset, & canonical 5 base anchor checks
assert(pkg.version === palette.version, `Version mismatch: package.json (${pkg.version}) vs palette/colors.json (${palette.version})`);
assert(fs.existsSync(path.join(ROOT, pkg.icon)), `Missing package.json icon file: ${pkg.icon}`);
assert(fs.existsSync(path.join(ROOT, 'assets/neni-juma-bg.jpeg')), `Missing repo wallpaper asset: assets/neni-juma-bg.jpeg`);
for (const entry of pkg.contributes.themes) {
  assert(fs.existsSync(path.join(ROOT, entry.path)), `Missing contributed theme file: ${entry.path}`);
}
for (const [anchorName, anchorHex] of Object.entries(palette.base_anchors || {})) {
  const h = anchorHex.toUpperCase();
  assert(darkRaw.includes(h) || lightRaw.includes(h), `Base anchor ${anchorName} (${h}) not used in Dark or Light theme`);
  assert(html.toUpperCase().includes(h), `Base anchor ${anchorName} (${h}) missing in index.html`);
}

// 2. Dark & Light structural parity
const darkColorKeys = Object.keys(dark.colors).sort();
const lightColorKeys = Object.keys(light.colors).sort();
const onlyInDark = darkColorKeys.filter(k => !lightColorKeys.includes(k));
const onlyInLight = lightColorKeys.filter(k => !darkColorKeys.includes(k));
assert(onlyInDark.length === 0, `Workbench color keys only in dark: ${onlyInDark.join(', ')}`);
assert(onlyInLight.length === 0, `Workbench color keys only in light: ${onlyInLight.join(', ')}`);

const darkSemKeys = Object.keys(dark.semanticTokenColors).sort();
const lightSemKeys = Object.keys(light.semanticTokenColors).sort();
assert(
  JSON.stringify(darkSemKeys) === JSON.stringify(lightSemKeys),
  `semanticTokenColors key mismatch between dark and light`
);
assert(
  dark.tokenColors.length === light.tokenColors.length,
  `tokenColors rule count mismatch: dark=${dark.tokenColors.length}, light=${light.tokenColors.length}`
);

// 3. Per-variant contrast, pastel chroma, separation, CVD safety, state distinctness, and palette sync
const variants = [
  ['dark', palette.variants.dark, dark],
  ['light', palette.variants.light, light],
];

for (const [name, p, theme] of variants) {
  const c = theme.colors;
  const bg = p.base.editor_bg.hex;

  for (const [key, val] of Object.entries(c)) {
    try { hexToRgb(val); } catch (e) { failures.push(`[${name}] ${key}: ${e.message}`); }
  }

  // Palette <-> theme sync
  assert(c['editor.background'].toUpperCase() === bg.toUpperCase(), `[${name}] editor.background out of sync with palette`);
  assert(c['editor.foreground'].toUpperCase() === p.text.main.hex.toUpperCase(), `[${name}] editor.foreground out of sync with palette`);
  assert(c['sideBar.background'].toUpperCase() === p.base.sidebar_bg.hex.toUpperCase(), `[${name}] sideBar.background out of sync with palette`);
  assert(c['activityBar.background'].toUpperCase() === p.base.activitybar_bg.hex.toUpperCase(), `[${name}] activityBar.background out of sync with palette`);

  // Palette <-> index.html sync
  for (const hex of [
    bg,
    p.text.main.hex,
    p.syntax.keywords.hex,
    p.syntax.functions.hex,
    p.syntax.strings.hex,
    p.syntax.types.hex,
    p.syntax.constants.hex,
    p.syntax.comments.hex,
    p.status.error.hex,
  ]) {
    assert(html.toUpperCase().includes(hex.toUpperCase()), `[${name}] index.html missing palette hex ${hex}`);
  }

  // Anti-halation primary text window (10.5:1 - 14.0:1)
  const mainCR = contrast(p.text.main.hex, bg);
  assert(mainCR >= 10.5 && mainCR <= 14.0, `[${name}] Primary text contrast ${mainCR.toFixed(2)}:1 outside anti-halation band [10.5, 14.0]`);

  // All syntax tokens & comments >= 4.5:1 WCAG AA and pastel chroma <= 0.13
  for (const [tok, obj] of Object.entries(p.syntax)) {
    const cr = contrast(obj.hex, bg);
    assert(cr >= 4.5, `[${name}] syntax.${tok} (${obj.hex}) contrast ${cr.toFixed(2)}:1 < 4.5:1`);
    const chroma = rgbToOklab(hexToRgb(obj.hex)).C;
    assert(chroma <= 0.13, `[${name}] syntax.${tok} (${obj.hex}) OKLab chroma ${chroma.toFixed(3)} > 0.13 (too saturated for pastel)`);
  }

  // Line numbers >= 3.0:1 peripheral readability
  const lnCR = contrast(p.text.disabled.hex, bg);
  assert(lnCR >= 3.0, `[${name}] text.disabled (${p.text.disabled.hex}) contrast ${lnCR.toFixed(2)}:1 < 3.0:1`);

  // Status tokens >= 4.5:1
  for (const [st, obj] of Object.entries(p.status)) {
    const cr = contrast(obj.hex, bg);
    assert(cr >= 4.5, `[${name}] status.${st} (${obj.hex}) contrast ${cr.toFixed(2)}:1 < 4.5:1`);
  }

  // Colorblindness (Deuteranopia & Protanopia) separation across status colors (>= 0.065)
  const statusPairs = [
    ['error', 'inserted'],
    ['error', 'warning'],
    ['warning', 'inserted'],
  ];
  for (const cvd of ['deuteranopia', 'protanopia']) {
    for (const [s1, s2] of statusPairs) {
      const d = okDist(simulateCVD(p.status[s1].hex, cvd), simulateCVD(p.status[s2].hex, cvd));
      assert(d >= 0.065, `[${name}] CVD (${cvd}) status pair ${s1}<->${s2} too close (d=${d.toFixed(4)} < 0.065)`);
    }
  }

  // Core syntax perceptual separation (OKLab >= 0.085)
  const core = ['keywords', 'functions', 'strings', 'types', 'constants', 'comments'];
  for (let i = 0; i < core.length; i++) {
    for (let j = i + 1; j < core.length; j++) {
      const k1 = core[i], k2 = core[j];
      const d = okDist(p.syntax[k1].hex, p.syntax[k2].hex);
      assert(d >= 0.085, `[${name}] Core syntax pair ${k1}<->${k2} too close in OKLab (d=${d.toFixed(4)} < 0.085)`);
    }
  }

  // Workbench contrast checks (>= 4.5:1)
  const uiChecks = [
    ['button', c['button.foreground'], c['button.background'], bg],
    ['badge', c['badge.foreground'], c['badge.background'], bg],
    ['activityBarBadge', c['activityBarBadge.foreground'], c['activityBarBadge.background'], bg],
    ['statusBar.debugging', c['statusBar.debuggingForeground'], c['statusBar.debuggingBackground'], bg],
    ['statusBar.text', c['statusBar.foreground'], c['statusBar.background'], bg],
    ['tab.active', c['tab.activeForeground'], c['tab.activeBackground'], bg],
    ['tab.inactive', c['tab.inactiveForeground'], c['tab.inactiveBackground'], bg],
    ['list.activeSelection', c['list.activeSelectionForeground'], c['list.activeSelectionBackground'], c['sideBar.background']],
    ['list.inactiveSelection', c['sideBar.foreground'], c['list.inactiveSelectionBackground'], c['sideBar.background']],
    ['editorInlayHint', c['editorInlayHint.foreground'], c['editorInlayHint.background'], bg],
    ['editor.selection', c['editor.foreground'], c['editor.selectionBackground'], bg],
    ['terminal.ansiBlue', c['terminal.ansiBlue'], c['terminal.background'], bg],
    ['terminal.ansiMagenta', c['terminal.ansiMagenta'], c['terminal.background'], bg],
    ['terminal.ansiCyan', c['terminal.ansiCyan'], c['terminal.background'], bg],
  ];
  for (const [label, fg, surface, under] of uiChecks) {
    const cr = contrast(fg, surface, under);
    assert(cr >= 4.5, `[${name}] UI ${label} (${fg} on ${surface}) contrast ${cr.toFixed(2)}:1 < 4.5:1`);
  }

  // Interactive sidebar states MUST be visually distinct
  assert(
    c['list.inactiveSelectionBackground'].toUpperCase() !== c['sideBar.background'].toUpperCase(),
    `[${name}] list.inactiveSelectionBackground equals sideBar.background (invisible!)`
  );
  assert(
    c['list.activeSelectionBackground'].toUpperCase() !== c['list.hoverBackground'].toUpperCase(),
    `[${name}] list.activeSelectionBackground equals list.hoverBackground`
  );
  assert(
    c['editor.selectionHighlightBackground'].toUpperCase() !== c['editor.findMatchHighlightBackground'].toUpperCase(),
    `[${name}] selectionHighlightBackground equals findMatchHighlightBackground`
  );
}

if (failures.length > 0) {
  console.error(`\n❌ Juma Theme validation failed (${failures.length} issue${failures.length === 1 ? '' : 's'}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log('✅ Juma Theme validation passed!');
console.log(`   - Version: ${pkg.version}`);
console.log(`   - Workbench UI keys (Dark & Light parity): ${darkColorKeys.length}`);
console.log(`   - Semantic token rules (Dark & Light parity): ${darkSemKeys.length}`);
console.log(`   - TextMate tokenColor rules (Dark & Light parity): ${dark.tokenColors.length}`);
console.log('   - WCAG AA contrast, anti-halation ceiling, pastel chroma (<=0.13), OKLab separation, CVD (Deuteranopia/Protanopia) safety, and UI state distinctness: ALL PASS');
