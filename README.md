# Juma Theme (Dark & Light) 🐾

**Juma Theme** is a soft, pastel, dual-variant (**Dark & Light**) warm-sepia color theme family engineered for **10h+ daily software development sessions**, inspired by **Juma's** real coat and colors ([`assets/Juma.jpeg`](./assets/Juma.jpeg)).

Both variants pair Juma's *caramelo* golden-cinnamon fur, sunlit honey-vanilla ear feathering, milky-cream chest blaze, dusty mauve-rose nose, espresso eyes, and clover sage in **gentle pastel tones** — eliminating harsh contrast, neon saturation, and blue-light glare.

![Juma the Mascot](./assets/Juma.jpeg)

> **Optional Wallpaper:** [`assets/neni-juma-bg.jpeg`](./assets/neni-juma-bg.jpeg) is kept in the repository if you'd like to configure a custom background manually in your editor.

---

## 📦 Theme Variants & Architecture

### 1. VS Code Themes (`themes/vscode/`)
* **`Juma Dark`** ([`themes/vscode/juma-dark.json`](./themes/vscode/juma-dark.json)) — Soft warm cocoa-sepia canvas (`#211B16`) with anti-halation cream text (`#E8DDD0`), pastel *caramelo* keywords (`#E8AC6B`), honey-vanilla functions (`#F0D9A3`), fox-terracotta types (`#DC8576`), clover-sage strings (`#B0C98E`), and dusty mauve-rose constants (`#D498C0`).
* **`Juma Light`** ([`themes/vscode/juma-light.json`](./themes/vscode/juma-light.json)) — Soft oat-cream canvas (`#F7F0E4`, zero `#FFFFFF` glare) with deep espresso-eye ink (`#362A1F`), muted toasted *caramelo* keywords (`#A35A14`), warm honey-ochre functions (`#6E5214`), chestnut-terracotta types (`#8F3B36`), clover-sage strings (`#416B35`), and cocoa-mauve constants (`#7B4270`).

### 2. Canonical Color Specification ([`palette/colors.json`](./palette/colors.json)) & Validator ([`scripts/validate.js`](./scripts/validate.js))
* Single source of truth defining `variants.dark` and `variants.light` across `base`, `text`, `syntax`, `status`, and `ansi`.
* Run `npm test` to verify JSON validity, 100% Dark/Light key parity, WCAG 2.1 AA contrast (`>= 4.5:1`), anti-halation primary text ceiling (`<= 14:1`), pastel chroma ceiling (`<= 0.13`), OKLab core syntax separation (`>= 0.085`), and UI state distinctness.

---

## 🛠️ Ergonomic Engineering for 10h+ Daily Coding

1. **Anti-Halation Contrast Band (`12.72:1` Dark / `12.30:1` Light)**
   - **Juma Dark** pairs `#211B16` with `#E8DDD0` (`12.72:1`), avoiding harsh `18:1+` halation bloom during late-night coding.
   - **Juma Light** pairs warm oat-cream `#F7F0E4` with `#362A1F` (`12.30:1`), eliminating `#FFFFFF` glare in bright rooms.

2. **Soft Pastel True-to-Juma Perceptual Separation (OKLab)**
   - **Keywords**: Pastel *Caramelo* Fur (`#E8AC6B` Dark / `#A35A14` Light)
   - **Functions & Methods**: Pastel Honey-Vanilla Ear Feathering (`#F0D9A3` Dark / `#6E5214` Light)
   - **Types, Classes & Interfaces**: Pastel Fox-Terracotta / Chestnut Ear (`#DC8576` Dark / `#8F3B36` Light)
   - **Strings**: Pastel Clover Meadow Sage (`#B0C98E` Dark / `#416B35` Light)
   - **Numbers, Booleans & Constants**: Pastel Dusty Mauve-Rose Nose (`#D498C0` Dark / `#7B4270` Light)
   - **HTML / JSX Tags & `self`/`this`**: Pastel Warm Cinnamon (`#D6946F` Dark / `#8E4E30` Light)

3. **WCAG AA Legibility Everywhere**
   - **Comments** (`#9A8B7A` Dark `5.15:1` / `#7B6B5A` Light `4.53:1`, italic) and **Line Numbers** (`~3.12–3.39:1`) stay effortless to scan without visual clutter.
   - **Integrated Terminal ANSI 16** maps soft pastel tones to clear CLI colors.

---

## 🎨 Color Palette Reference

| Token Role | Inspiration in Juma's Photos | Juma Dark | Juma Light |
| :--- | :--- | :---: | :---: |
| **Main Editor Background** | Deep espresso eyes / Oat-cream chest blaze | `#211B16` | `#F7F0E4` |
| **Sidebar & Terminal** | Deep cocoa / Soft sand | `#1C1712` | `#EFE6D7` |
| **Activity & Status Bar** | Outer dark / parchment frame | `#17120E` | `#E6DAC7` |
| **Primary Foreground** | Milky-cream blaze / Deep espresso eyes | `#E8DDD0` | `#362A1F` |
| **Parameters (Italic)** | Soft warm biscuit / sepia | `#CBBBA4` | `#594838` |
| **Keywords & Control** | Pastel *caramelo* fur | `#E8AC6B` | `#A35A14` |
| **Functions & Methods** | Pastel honey-vanilla ear feathering | `#F0D9A3` | `#6E5214` |
| **Types & Classes** | Pastel fox-terracotta / chestnut ear | `#DC8576` | `#8F3B36` |
| **Strings** | Pastel clover meadow sage | `#B0C98E` | `#416B35` |
| **Numbers & Constants** | Pastel dusty mauve-rose nose | `#D498C0` | `#7B4270` |
| **HTML / JSX Tags** | Pastel warm cinnamon coat | `#D6946F` | `#8E4E30` |
| **Properties & JSON Keys** | Pastel toasted biscuit muzzle | `#D8C3A5` | `#624E39` |
| **Comments (Italic)** | Soft warm sepia (WCAG AA) | `#9A8B7A` | `#7B6B5A` |
| **Errors** | Soft pastel terracotta / brick red | `#DF7A72` | `#A8423B` |

---

## 🚀 Installation Guide

### VS Code / Cursor / Windsurf

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Validate palette contrast, pastel chroma, & Dark/Light parity:
   ```bash
   npm test
   ```
3. Package into a `.vsix` extension (using `@vscode/vsce`):
   ```bash
   npx @vscode/vsce package
   ```
4. In your editor, open Extensions (`Ctrl+Shift+X`), click `...` -> **Install from VSIX...**, and select `juma-theme-2.4.0.vsix`.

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

Open [`index.html`](./index.html) in any browser to test both variants live:
- Instant toggle between **🌙 Juma Dark** and **☀️ Juma Light**.
- Live syntax-highlighted playground for **TypeScript**, **C#**, **Python**, and **Rust**.
- Integrated Terminal ANSI preview and click-to-copy swatches with WCAG contrast ratios and photo color origins.

---

## 📜 License (MIT)

Juma Theme is distributed under the **MIT License**. See [LICENSE](./LICENSE) for full details.

---

## 🤝 Credits

- **[Neni Font](https://github.com/bentodvictor/neni-mono):** The companion ergonomic developer font engineered for 10h+ coding sessions.
- **Juma:** The best dog and coding companion in the world, whose *caramelo* coat, cream chest blaze, mauve-rose nose, and espresso eyes inspired every pastel tone in both Dark and Light variants. 🐾
