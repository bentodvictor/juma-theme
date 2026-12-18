# Juma Theme · Warm Noir Pastel (Dark & Light) 🐾

**Juma Theme** is a **Warm Noir Pastel** color theme family (**Dark & Light**) engineered for **10h+ daily software development sessions**, inspired by **Juma's** coat and colors ([`assets/Juma.jpeg`](./assets/Juma.jpeg)).

Instead of turning every line into a loud rainbow, **Juma v3.0.0** uses a sober, warm Noir monochrome base for structural noise (`variables`, `properties`, `parameters`, `operators`, `punctuation`, `comments`) and reserves gentle, pastel Juma accents (*caramelo* fur, honey-cream, clay-auburn ear, dusty mauve-rose nose) plus colorblind-safe mineral-teal for what actually needs your focus.

![Juma the Mascot](./assets/Juma.jpeg)

> **Optional Wallpaper:** [`assets/neni-juma-bg.jpeg`](./assets/neni-juma-bg.jpeg) is kept in the repository if you'd like to configure a custom background manually in your editor.

---

## 📦 Theme Variants & Architecture

### 1. VS Code Themes (`themes/vscode/`)
* **`Juma Dark`** ([`themes/vscode/juma-dark.json`](./themes/vscode/juma-dark.json)) — Warm Noir charcoal canvas (`#161311`) with anti-halation warm bone text (`#E4DDD3`, `13.72:1`), pastel *caramelo* keywords (`#E6AA6C`), honey-cream functions (`#EEDBB0`), clay-auburn types (`#D6867A`), mineral-teal strings (`#7EC2B4`), and dusty mauve-rose constants (`#CE9EC0`).
* **`Juma Light`** ([`themes/vscode/juma-light.json`](./themes/vscode/juma-light.json)) — Warm Noir alabaster canvas (`#F6F2EC`, zero `#FFFFFF` glare) with warm espresso ink (`#2B2622`, `13.42:1`), toasted *caramelo* keywords (`#9E5B14`), honey-ochre functions (`#6B5118`), chestnut-clay types (`#8C3C3A`), mineral-teal strings (`#236B62`), and cocoa-mauve constants (`#7A4372`).

### 2. Canonical Color Specification ([`palette/colors.json`](./palette/colors.json)) & Validator ([`scripts/validate.js`](./scripts/validate.js))
* Single source of truth defining `variants.dark` and `variants.light` across `base`, `text`, `syntax`, `status`, and `ansi`.
* Run `npm test` to verify JSON validity, 100% Dark/Light parity, WCAG 2.1 AA (`>= 4.5:1`), anti-halation ceiling (`<= 14:1`), pastel chroma ceiling (`<= 0.13`), OKLab core separation (`>= 0.085`), **Deuteranopia & Protanopia CVD status separation (`>= 0.065`)**, and UI state distinctness.

---

## 🛠️ Ergonomic & Accessibility Design

1. **Sober Noir Hierarchy (Anti-Rainbow)**
   - Variables, properties, operators, punctuation, and comments stay in calm warm grayscale (`OKLab C <= 0.021`), so keywords, functions, types, strings, and constants stand out effortlessly without visual fatigue.
   - Comments (`4.64:1` Dark / `4.91:1` Light, `italic`) and line numbers (`3.24:1`) remain legible without competing with active code.

2. **Colorblind-Safe States (No Red-vs-Green Reliance)**
   - Errors use **dusty coral-rose / crimson-rose** (`#D86E74` Dark / `#9E2F3C` Light), while additions/success use **mineral-teal** (`#7EC2B4` Dark / `#236B62` Light) and warnings use higher-luminance **Juma amber** (`#E8BE78` / `#946312`) — verified under Deuteranopia & Protanopia simulation, alongside icons, `italic`, `underline`, and `strikethrough` cues.

3. **Balanced Dark & Light Comfort**
   - Dark (`#161311` / `#E4DDD3`, `13.72:1`) avoids pitch-black OLED halation; Light (`#F6F2EC` / `#2B2622`, `13.42:1`) eliminates `#FFFFFF` glare in bright rooms.

---

## 🎨 Color Palette Reference

| Token Role | Noir / Juma Role | Juma Dark | Juma Light |
| :--- | :--- | :---: | :---: |
| **Main Editor Background** | Warm Noir charcoal / Alabaster | `#161311` | `#F6F2EC` |
| **Sidebar & Terminal** | Deep Noir surface / Warm sand | `#12100E` | `#EFEAE2` |
| **Activity & Status Bar** | Outer Noir frame | `#0F0D0B` | `#E7E1D8` |
| **Primary Foreground** | Warm bone / Warm ink | `#E4DDD3` | `#2B2622` |
| **Parameters (Italic)** | Noir ash / Noir umber | `#B8ADA1` | `#4F4740` |
| **Properties & Keys** | Quiet Noir stone | `#CFC5B8` | `#4E463F` |
| **Keywords & Control** | Juma pastel *caramelo* fur | `#E6AA6C` | `#9E5B14` |
| **Functions & Methods** | Juma pastel honey-cream | `#EEDBB0` | `#6B5118` |
| **Types & Classes** | Juma pastel clay-auburn ear | `#D6867A` | `#8C3C3A` |
| **Strings & Inserted** | Sober mineral-teal (CVD-safe) | `#7EC2B4` | `#236B62` |
| **Numbers & Constants** | Juma pastel mauve-rose nose | `#CE9EC0` | `#7A4372` |
| **HTML / JSX Tags** | Pastel warm cinnamon | `#D29274` | `#8A4D34` |
| **Comments (Italic)** | Discreet Noir umber (WCAG AA) | `#877E75` | `#70685F` |
| **Errors** | Dusty coral-rose / crimson (CVD-safe) | `#D86E74` | `#9E2F3C` |

---

## 🚀 Installation Guide

### VS Code / Cursor / Windsurf

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Validate contrast, pastel chroma, CVD safety & Dark/Light parity:
   ```bash
   npm test
   ```
3. Package into a `.vsix` extension (using `@vscode/vsce`):
   ```bash
   npx @vscode/vsce package
   ```
4. In your editor, open Extensions (`Ctrl+Shift+X`), click `...` -> **Install from VSIX...**, and select `juma-theme-3.0.0.vsix`.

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

Open [`index.html`](./index.html) in any browser to test both variants live across **TypeScript**, **C#**, **Python**, **Rust**, and **SQL / JSON**, plus CVD-safe status badges, Terminal ANSI preview, and click-to-copy swatches.

---

## 📜 License (MIT)

Juma Theme is distributed under the **MIT License**. See [LICENSE](./LICENSE) for full details.

---

## 🤝 Credits

- **[Neni Font](https://github.com/bentodvictor/neni-mono):** The companion ergonomic developer font engineered for 10h+ coding sessions.
- **Juma:** The best dog and coding companion in the world, whose *caramelo* coat, honey highlights, and mauve-rose nose inspired the warm accents in this Noir theme family. 🐾
