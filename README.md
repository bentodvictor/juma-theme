# Juma Dev Theme (Dark & Light) 🐾

**Juma Dev Theme** is a dual-variant (**Dark & Light**) warm-sepia color theme family engineered for **10h+ daily software development sessions**, inspired by the coat and colors of my sweet companion, **Juma**!

Both variants are calibrated to eliminate harsh blue light emissions, prevent contrast halation on high-brightness monitors, and provide effortless syntactic separation across all day and night lighting conditions.

![Juma the Mascot](./assets/Juma.jpeg)

---

## 📦 Theme Variants & Architecture

The repository contains pre-built theme definitions organized under [`themes/`](./themes) and [`palette/`](./palette):

### 1. VS Code Themes (`themes/vscode/`)
* **`Juma Dark`** ([`themes/vscode/juma-dark.json`](./themes/vscode/juma-dark.json)) — Warm espresso-sepia background (`#1B1712`) with anti-halation parchment text (`#E2D3BA`), golden-amber keywords, honey-champagne functions, and sage-olive strings.
* **`Juma Light`** ([`themes/vscode/juma-light.json`](./themes/vscode/juma-light.json)) — Warm oat-parchment background (`#F4ECE0`) with zero white-glare, deep espresso text (`#2E251B`), burnt-amber keywords, terracotta types, and olive-moss strings.

### 2. Canonical Color Specification ([`palette/colors.json`](./palette/colors.json))
* Central single-source-of-truth JSON specification defining both `variants.dark` and `variants.light` across `base`, `text`, `syntax`, and `status` tokens.

---

## 🛠️ Ergonomic Engineering for 10h+ Daily Coding

1. **Zero Blue Light & Anti-Halation Contrast (`~12:1` Primary Text)**
   - **Juma Dark** pairs `#1B1712` with `#E2D3BA` (`12.11:1`), avoiding the harsh `18:1+` contrast of pure white on pitch black that causes halation (letter bleeding/blurring) after hours of reading.
   - **Juma Light** pairs `#F4ECE0` (warm oat paper, ~83% reflectance) with `#2E251B` (`12.83:1`), eliminating the blinding `100%` white glare (`#FFFFFF`) of traditional light themes in bright rooms.

2. **Instant Syntactic Separation (No Monochrome Confusion)**
   - Instead of mapping keywords, functions, and constants to nearly identical shades of orange, v2.0.0 separates each grammatical role across a warm, natural earthy spectrum:
     - **Keywords**: Golden Amber (`#E5A94E` Dark / `#9E5614` Light)
     - **Functions & Methods**: Honey Champagne (`#E8C27A` Dark) / Caramel Bronze (`#7D4E1D` Light)
     - **Strings**: Warm Sage-Olive (`#B5BA78` Dark) / Deep Olive-Moss (`#4D6328` Light)
     - **Types, Classes & Interfaces**: Terracotta Caramel (`#D4844A` Dark) / Deep Sienna (`#8C3B1E` Light)
     - **Numbers, Booleans & Constants**: Warm Copper (`#DF936B` Dark) / Rust Copper (`#A64429` Light)
     - **Properties & Keys**: Warm Biscuit (`#C9B28B` Dark) / Dark Hazelnut (`#5C4832` Light)

3. **Calibrated Peripheral Readability (Comments & Line Numbers)**
   - **Comments** sit at an exact `~4.0:1` contrast ratio (`#84745B` Dark / `#826F58` Light) — receding visually behind active code while remaining legible without squinting.
   - **Line Numbers** sit at `~2.8:1` (`#6B5E4C` Dark / `#9E8B74` Light) with active-line elevation.

4. **Full LSP Semantic Highlighting & Modern Workbench Coverage**
   - Native `semanticHighlighting: true` and `semanticTokenColors` support for TypeScript, Rust, Go, Python, C++, and Java LSP servers.
   - Dedicated low-fatigue styling for **Inlay Hints**, **Sticky Scroll**, **Copilot / Ghost Text**, **Rainbow Brackets** (6 distinct warm levels), **Diff Editor**, and **Integrated Terminal ANSI 16 palettes**.

---

## 🎨 Color Palette Reference

| Token Role | Juma Dark | Juma Light | Code Context |
| :--- | :---: | :---: | :--- |
| **Main Editor Background** | `#1B1712` | `#F4ECE0` | Main editor canvas |
| **Sidebar / Panel Background** | `#18140F` | `#EDE3D4` | Explorer, sidebar, and integrated terminal |
| **Activity / Status Bar** | `#15110D` | `#E5D9C7` | Outer workbench frame |
| **Primary Foreground** | `#E2D3BA` | `#2E251B` | Standard code, variables, and identifiers |
| **Parameters / Muted Text** | `#C7B494` | `#544534` | Function parameters and secondary labels |
| **Keywords & Storage** | `#E5A94E` | `#9E5614` | Control flow (`if`, `return`, `class`, `fn`, `async`) |
| **Functions & Methods** | `#E8C27A` | `#7D4E1D` | Function declarations and invocations |
| **Strings** | `#B5BA78` | `#4D6328` | String literals and template strings |
| **Types & Classes** | `#D4844A` | `#8C3B1E` | Types, structs, classes, interfaces, namespaces |
| **Numbers & Constants** | `#DF936B` | `#A64429` | Numeric literals, booleans, enums, constants |
| **Properties & Keys** | `#C9B28B` | `#5C4832` | Object properties, struct fields, JSON keys |
| **Comments** | `#84745B` | `#826F58` | Code comments and docstrings (`italic`) |
| **Errors** | `#CC664E` | `#A83825` | Earthy terracotta/brick red (zero visual shock) |

---

## 🚀 Installation Guide

### VS Code / Cursor / Windsurf

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Package into a `.vsix` extension (using `@vscode/vsce`):
   ```bash
   npx @vscode/vsce package
   ```
3. In your editor, open Extensions (`Ctrl+Shift+X`), click `...` -> **Install from VSIX...**, and select `juma-theme-2.0.0.vsix`.

### Automatic Day / Night Switching in `settings.json`

Pair **Juma Dark** and **Juma Light** with the **[Neni Font](https://github.com/bentodvictor/neni-mono)** for the complete 10h+ ergonomic setup:

```json
{
  "workbench.colorTheme": "Juma Dark",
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
- Live syntax-highlighted code playground for **Python**, **TypeScript**, and **Rust**.
- Font switcher featuring **Neni**, JetBrains Mono, and Fira Code.
- Dynamic click-to-copy color swatches for every token in both Dark and Light palettes.

---

## 📜 License (MIT)

Juma Dev Theme is distributed under the **MIT License**. See [LICENSE](./LICENSE) for full details.

---

## 🤝 Credits

- **[Neni Font](https://github.com/bentodvictor/neni-mono):** The companion ergonomic developer font engineered for 10h+ coding sessions.
- **Juma:** The best dog and coding assistant in the world, whose warm coat colors inspired both the Dark and Light palettes. 🐾
