# Juma Theme (Dark & Light) 🐾

**Juma Theme** is a dual-variant (**Dark & Light**) warm-sepia color theme family engineered for **10h+ daily software development sessions**, sampled directly from the colors of my companion, **Juma** ([`assets/Juma.jpeg`](./assets/Juma.jpeg)).

Both variants keep Juma's signature warm golden-amber coat and cozy espresso/parchment surfaces front and center while pairing them with muted natural accents from her photo (twilight sky blue, sunlit countryside olive, and auburn-copper ear) for effortless, low-fatigue syntax scanning all day and night.

![Juma the Mascot](./assets/Juma.jpeg)

---

## 📦 Theme Variants & Architecture

### 1. VS Code Themes (`themes/vscode/`)
* **`Juma Dark`** ([`themes/vscode/juma-dark.json`](./themes/vscode/juma-dark.json)) — Warm espresso-sepia canvas (`#1B1712`) with anti-halation cream text (`#E3D5BE`), Juma golden-amber keywords (`#E59A3D`), honey-champagne functions (`#EED38F`), twilight sky types (`#84A9C7`), sage-olive strings (`#A0BC75`), and auburn-copper constants (`#D47B6A`).
* **`Juma Light`** ([`themes/vscode/juma-light.json`](./themes/vscode/juma-light.json)) — Warm oat-parchment canvas (`#F4ECE0`, zero `#FFFFFF` glare) with deep espresso ink (`#2E251B`), burnt Juma amber keywords (`#A8530F`), toasted bronze functions (`#684B14`), twilight sky types (`#2B5E86`), olive-moss strings (`#406425`), and auburn russet constants (`#A13A44`).

### 2. Canonical Color Specification ([`palette/colors.json`](./palette/colors.json))
* Single source of truth defining `variants.dark` and `variants.light` across `base`, `text`, `syntax`, `status`, and `ansi` tokens.

### 3. Automated Ergonomics & Parity Validator ([`scripts/validate.js`](./scripts/validate.js))
* Run `npm test` (or `npm run validate`) to verify JSON validity, 100% Dark/Light key parity, WCAG 2.1 AA contrast (`>= 4.5:1`), anti-halation primary text ceiling (`<= 14:1`), OKLab perceptual separation between core syntax roles, and UI state distinctness.

---

## 🛠️ Ergonomic Engineering for 10h+ Daily Coding

1. **Anti-Halation Contrast Band (`~12.3:1` – `12.8:1` Primary Text)**
   - **Juma Dark** pairs `#1B1712` with `#E3D5BE` (`12.33:1`), eliminating the harsh `18:1+` halation bloom of pure white on pitch black during late-night coding.
   - **Juma Light** pairs warm oat paper `#F4ECE0` with `#2E251B` (`12.83:1`), eliminating the blinding glare of `#FFFFFF` backgrounds in bright daylight.
   - Over 90% of screen pixels remain warm espresso or warm parchment — keeping overall blue-light output low.

2. **Perceptually Separated Syntax Grounded in `Juma.jpeg` (Zero Monochrome Fatigue)**
   - Every core syntax token is tuned in OKLab so adjacent grammatical roles are effortlessly distinct without loud neon colors:
     - **Keywords**: Juma Sunlit Golden-Amber Fur (`#E59A3D` Dark / `#A8530F` Light)
     - **Functions & Methods**: Juma Honey-Champagne Highlight (`#EED38F` Dark / `#684B14` Light)
     - **Types, Classes & Interfaces**: Muted Twilight Sky from `Juma.jpeg` (`#84A9C7` Dark / `#2B5E86` Light)
     - **Strings**: Sunlit Countryside Sage-Olive (`#A0BC75` Dark / `#406425` Light)
     - **Numbers, Booleans & Constants**: Juma Auburn-Copper Ear (`#D47B6A` Dark / `#A13A44` Light)
     - **HTML / JSX Tags & `self`/`this`**: Juma Chestnut Coat (`#C98258` Dark / `#8E4424` Light)

3. **WCAG AA Legibility Everywhere (Including Comments, Status Bar & Terminal)**
   - **Comments** sit cleanly at WCAG AA (`4.52:1` Dark `#8E7E66` / `4.70:1` Light `#786650`, italic) — receding gently without forcing you to squint at docblocks.
   - **Line Numbers** sit at `~3.15:1` (`#726552` Dark / `#95826B` Light) with active-line amber highlight.
   - **Integrated Terminal ANSI 16** features genuine twilight-sky blue, dusty-rose magenta, and eucalyptus cyan so `git`, test runners (`vitest`, `jest`, `pytest`, `dotnet test`), and shells stay crystal clear.

4. **Complete Modern VS Code Workbench & Multi-Language Coverage**
   - Full LSP `semanticTokenColors` + TextMate scopes for **TypeScript/React, C#/.NET, Python, Rust, Go, JSON, CSS, HTML, YAML, and Markdown** (including string escapes, template interpolation resets, `self`/`this`, italic parameters, and deprecated strikethrough).
   - Full coverage for **Command Palette (`quickInput`), Command Center, Context Menus, Find/Replace, Diff & Git Merge Conflicts, Debugging, Test Explorer, Settings UI, AI Chat / Inline Chat, Inlay Hints, Sticky Scroll, Ghost Text, and 6-level Rainbow Brackets**.

---

## 🎨 Color Palette Reference

| Token Role | Inspiration in `Juma.jpeg` | Juma Dark | Juma Light |
| :--- | :--- | :---: | :---: |
| **Main Editor Background** | Car interior espresso / Sunlit oat horizon | `#1B1712` | `#F4ECE0` |
| **Sidebar & Terminal** | Deep espresso / Warm sand | `#17130F` | `#ECE2D3` |
| **Activity & Status Bar** | Outer dark / parchment frame | `#14100C` | `#E3D7C5` |
| **Primary Foreground** | Sunlit cream fluff / Deep espresso ink | `#E3D5BE` | `#2E251B` |
| **Parameters (Italic)** | Warm secondary parchment / sepia | `#C2B094` | `#524333` |
| **Keywords & Control** | Juma golden-amber fur | `#E59A3D` | `#A8530F` |
| **Functions & Methods** | Juma honey-champagne highlight | `#EED38F` | `#684B14` |
| **Types & Classes** | Twilight sky behind Juma | `#84A9C7` | `#2B5E86` |
| **Strings** | Countryside meadow sage-olive | `#A0BC75` | `#406425` |
| **Numbers & Constants** | Juma auburn-copper ear | `#D47B6A` | `#A13A44` |
| **HTML / JSX Tags** | Juma warm chestnut coat | `#C98258` | `#8E4424` |
| **Properties & JSON Keys** | Warm sunlit biscuit / hazelnut | `#CEB692` | `#594530` |
| **Comments (Italic)** | Warm sepia umber (WCAG AA) | `#8E7E66` | `#786650` |
| **Errors** | Earthy terracotta / brick red | `#D66552` | `#AD3426` |

---

## 🚀 Installation Guide

### VS Code / Cursor / Windsurf

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Validate palette contrast & Dark/Light parity:
   ```bash
   npm test
   ```
3. Package into a `.vsix` extension (using `@vscode/vsce`):
   ```bash
   npx @vscode/vsce package
   ```
4. In your editor, open Extensions (`Ctrl+Shift+X`), click `...` -> **Install from VSIX...**, and select `juma-theme-2.1.0.vsix`.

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
- Integrated Terminal ANSI preview and click-to-copy swatches with WCAG contrast ratios and `Juma.jpeg` color origins.

---

## 📜 License (MIT)

Juma Theme is distributed under the **MIT License**. See [LICENSE](./LICENSE) for full details.

---

## 🤝 Credits

- **[Neni Font](https://github.com/bentodvictor/neni-mono):** The companion ergonomic developer font engineered for 10h+ coding sessions.
- **Juma:** The best dog and coding companion in the world, whose warm coat, sunlit meadow, and twilight sky colors inspired both the Dark and Light palettes. 🐾
