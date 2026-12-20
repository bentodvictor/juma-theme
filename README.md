# Juma Theme · Warm Noir Pastel (Dark & Light) 🐾

**Juma Theme** is a **Warm Noir Pastel** color theme family (**Dark & Light**) built directly around **5 canonical Juma base colors**, engineered for **10h+ daily software development sessions** ([`assets/Juma.jpeg`](./assets/Juma.jpeg)).

Instead of turning every line into a loud rainbow, **Juma v3.1.0** uses a sober monochrome café/creme base for structural noise (`variables`, `properties`, `parameters`, `operators`, `punctuation`, `comments`) and reserves gentle, pastel Juma accents plus colorblind-safe mineral-teal for what actually needs your focus.

![Juma the Mascot](./assets/Juma.jpeg)

> **Optional Wallpaper:** [`assets/neni-juma-bg.jpeg`](./assets/neni-juma-bg.jpeg) is kept in the repository if you'd like to configure a custom background manually in your editor.

---

## 🎯 5 Canonical Base Colors

| Base Color | Hex | Role Across Juma Dark & Juma Light |
| :--- | :---: | :--- |
| **Branco Creme** | `#F2EDE7` | Dark active tabs/selection highlights & Light badges |
| **Mel Suave** | `#DDB17D` | Dark keywords (`9.15:1`), Dark buttons/badges & Light selection wash |
| **Caramelo Juma** | `#BC7437` | Signature warm UI accent (cursor, active tab top border, activity bar, focus) |
| **Canela Tostada** | `#874823` | Light keywords (`6.47:1`), Light buttons/badges & Dark debug bar |
| **Café Profundo** | `#2E1F1B` | Dark active list selection & Light headings/bold/terminal ink |

---

## 📦 Theme Variants & Architecture

### 1. VS Code Themes (`themes/vscode/`)
* **`Juma Dark`** ([`themes/vscode/juma-dark.json`](./themes/vscode/juma-dark.json)) — **Grafite Noir Quente** canvas (`#181615`) with softened **Branco Creme** text (`#E6DFD6`, `13.65:1`), **Café Profundo** active selection (`#2E1F1B`), **Mel Suave** keywords (`#DDB17D`), **Caramelo Juma** cursor/active accents (`#BC7437`), honey-cream functions (`#F0DFC2`), Canela-coral types (`#DE8C82`), mineral-teal strings (`#95C9B8`), and cocoa-mauve constants (`#CE9FC4`).
* **`Juma Light`** ([`themes/vscode/juma-light.json`](./themes/vscode/juma-light.json)) — **Papel Alabastro** canvas (`#F7F5F2`, zero `#FFFFFF` glare) with softened **Café Profundo** ink (`#332520`, `13.53:1`), **Canela Tostada** keywords (`#874823`), **Caramelo Juma** cursor/active accents (`#BC7437`), deep Mel Suave functions (`#544816`), rose-cinnamon types (`#8B3552`), mineral-teal strings (`#206A64`), and dusty plum-slate constants (`#5A4A82`).

### 2. Canonical Color Specification ([`palette/colors.json`](./palette/colors.json)) & Validator ([`scripts/validate.js`](./scripts/validate.js))
* Single source of truth defining `base_anchors`, `variants.dark`, and `variants.light` across `base`, `text`, `syntax`, `status`, and `ansi`.
* Run `npm test` to verify JSON validity, 100% Dark/Light parity, all 5 `base_anchors`, WCAG 2.1 AA (`>= 4.5:1`), anti-halation ceiling (`<= 14:1`), pastel chroma ceiling (`<= 0.13`), OKLab core separation (`>= 0.085`), **Deuteranopia & Protanopia CVD status separation (`>= 0.065`)**, and UI state distinctness.

---

## 🛠️ Ergonomic & Accessibility Design

1. **Sober Noir Hierarchy (Anti-Rainbow)**
   - Variables, properties, operators, punctuation, and comments stay in calm warm café/creme tones (`OKLab C <= 0.027`), so keywords, functions, types, strings, and constants stand out effortlessly without visual fatigue.
   - Comments (`5.34:1` Dark / `4.83:1` Light, `italic`) and line numbers (`3.78:1` / `3.24:1`) remain legible without competing with active code.

2. **Colorblind-Safe States (No Red-vs-Green Reliance)**
   - Errors use **coral-rose / crimson-rose** (`#E68388` Dark / `#992938` Light), while additions/success use **mineral-teal** (`#95C9B8` Dark / `#206A64` Light) and warnings use **Mel Suave / deep ochre** (`#ECC88A` / `#8D5F0E`) — verified under Deuteranopia & Protanopia simulation, alongside icons, `italic`, `underline`, and `strikethrough` cues.

---

## 🎨 Color Palette Reference

| Token Role | Anchor / Variation | Juma Dark | Juma Light |
| :--- | :--- | :---: | :---: |
| **Main Editor Background** | Grafite Noir Quente / Papel Alabastro | `#181615` | `#F7F5F2` |
| **Sidebar & Terminal** | Deeper Graphite / Soft Alabaster | `#141211` | `#F0ECE6` |
| **Activity & Status Bar** | Outer Noir frame | `#100F0E` | `#E7E2DA` |
| **Primary Foreground** | Softened Branco Creme / Café Profundo | `#E6DFD6` | `#332520` |
| **Cursor & Active Borders** | Caramelo Juma | `#BC7437` | `#BC7437` |
| **Parameters (Italic)** | Warm graphite ash / umber | `#C4BAB0` | `#584943` |
| **Properties & Keys** | Quiet stone | `#D6CEC5` | `#54453E` |
| **Keywords & Control** | Mel Suave / Canela Tostada | `#DDB17D` | `#874823` |
| **Functions & Methods** | Luminous Mel / Deep Mel ochre | `#F0DFC2` | `#544816` |
| **Types & Classes** | Pastel Canela-Coral / Rose-Cinnamon | `#DE8C82` | `#8B3552` |
| **Strings & Inserted** | Mineral-teal (CVD-safe) | `#95C9B8` | `#206A64` |
| **Numbers & Constants** | Cocoa-mauve / Dusty plum-slate | `#CE9FC4` | `#5A4A82` |
| **HTML / JSX Tags** | Lifted / Deepened Caramelo | `#D89A6A` | `#965120` |
| **Comments (Italic)** | Discreet umber (WCAG AA) | `#948A82` | `#786961` |
| **Errors** | Coral-rose / Crimson (CVD-safe) | `#E68388` | `#992938` |

---

## 🚀 Installation Guide

### VS Code / Cursor / Windsurf

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Validate contrast, base anchors, pastel chroma, CVD safety & Dark/Light parity:
   ```bash
   npm test
   ```
3. Package into a `.vsix` extension (using `@vscode/vsce`):
   ```bash
   npx @vscode/vsce package
   ```
4. In your editor, open Extensions (`Ctrl+Shift+X`), click `...` -> **Install from VSIX...**, and select `juma-theme-3.1.0.vsix`.

### Automatic Day / Night Switching in `settings.json`

Pair **Juma Dark** and **Juma Light** with the **[Neni Font](https://github.com/bentodvictor/neni-mono)** for the complete 10h+ ergonomic setup:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Juma Dark",
  "workbench.preferredLightColorTheme": "Juma Light",
  "editor.fontFamily": "'Neni', 'Neni NF', monospace",
  "editor.fontSize": 15,
  "editor.fontLigatures": false,
  "editor.semanticHighlighting.enabled": true
}
```

---

## 🌐 Web Specimen & Playground

Open [`index.html`](./index.html) in any browser to test both variants live across **TypeScript**, **C#**, **Python**, **Rust**, and **SQL / JSON**, plus the 5 Canonical Base Colors bar, CVD-safe status badges, Terminal ANSI preview, and click-to-copy swatches.

---

## 📜 License (MIT)

Juma Theme is distributed under the **MIT License**. See [LICENSE](./LICENSE) for full details.

---

## 🤝 Credits

- **[Neni Font](https://github.com/bentodvictor/neni-mono):** The companion ergonomic developer font engineered for 10h+ coding sessions.
- **Juma:** The best dog and coding companion in the world, whose Branco Creme, Mel Suave, Caramelo, Canela Tostada, and Café Profundo tones define this theme family. 🐾
