# Juma Dev Theme 🐾

Juma Dev Theme is a custom, highly ergonomic warm-sepia dark color theme designed for programming and development, inspired by the coat and colors of my sweet companion, **Juma**!

The theme was created to optimize visual comfort and eliminate harsh blue light emissions during long 10+ hour coding marathons.

![Juma the Mascot](./assets/Juma.jpeg)

---

## 📦 Theme Ports & Available Variants

The repository contains pre-built theme definitions organized under the [`themes/`](./themes) and [`palette/`](./palette) directories:

### 1. VS Code Port (`themes/vscode/`)
* Native VS Code color theme extension package:
  - `juma-dark.json` (Juma Dark — Main Warm Sepia Workbench & Syntax Theme)

### 2. Canonical Color Specification (`palette/colors.json`)
* Central single-source-of-truth JSON file defining all core hex codes, UI roles, syntax color tokens, and contrast semantics. Designed for easily porting Juma Dev Theme to other editors and terminals.

### 3. Future Editor Ports (Roadmap)
* Planned native ports under `themes/`:
  - `themes/neovim/` (Neovim Lua / Vim script palette)
  - `themes/jetbrains/` (JetBrains `.icls` scheme)
  - `themes/terminal/` (Alacritty, Kitty, WezTerm, Windows Terminal)

---

## 🎨 Visual Ergonomics & Health Principles

When spending long hours in front of code, reducing eye strain and halation is paramount. The Juma Dev Theme utilizes a professional-grade ergonomic design based on these core pillars:

- **Monochromatic Warmth (Sepia Effect):** By strictly utilizing a spectrum of brown, caramel, amber, and beige, the theme eliminates harsh blue and cool light emissions, mimicking a low-light, physical paper environment.
- **Ultra-Low Contrast Ratios:** The main background (`#1B1712`) is softened, and the text (`#E7DAC3`) is a highly muted beige. This eliminates "halation" (the blurring effect of bright white text on pitch-black backgrounds), drastically reducing eye fatigue.
- **Comprehensive Workbench Integration:** The entire editor workbench (sidebar, terminal, scrollbars, activity bar, line highlights, and Git status) shares the exact same low-contrast aesthetic.
- **Muted Alert Colors:** Error and warning colors use earthy reds (`#C6634A`) and muted ambers (`#DD9B5B`) instead of pure, bright reds and yellows, alerting you without causing a visual shock.

### Color Palette Reference

| Element             | Hex Code  | Code Context                                                 |
| :------------------ | :-------: | :----------------------------------------------------------- |
| **Main Background** | `#1B1712` | General editor and workbench background                      |
| **Foreground Text** | `#E7DAC3` | Standard text, variables, and identifiers                    |
| **Keywords**        | `#E3A857` | Warm golden for control structures (`if`, `class`, `return`) |
| **Functions**       | `#D99A4E` | Light amber for methods and function calls                   |
| **Strings**         | `#D8C9A3` | Soft cream for string literals                               |
| **Comments**        | `#7A6C55` | Opaque desaturated brown tone that visually recedes          |
| **Errors**          | `#C6634A` | Earthy red to avoid visual shock                             |

---

## 🚀 Installation Guide

### VS Code (Desktop)

1. Clone this repository:
   ```bash
   git clone https://github.com/bentodvictor/juma-theme.git
   cd juma-theme
   ```
2. Install `vsce` (VS Code Extension Manager) if you haven't already:
   ```bash
   npm install -g @vscode/vsce
   ```
3. Package the extension into a `.vsix` bundle:
   ```bash
   npm run package
   ```
4. Open VS Code, open the Extensions tab (`Ctrl+Shift+X`), click the `...` menu in the upper-right corner, and select **Install from VSIX...**.
5. Select the generated `juma-theme-1.0.0.vsix` file.

### Configuring in your Editor

In your VS Code `settings.json`:
```json
{
  "workbench.colorTheme": "Juma Dark"
}
```

### 🐾 Perfect Pairing with Neni Mono Font

For the ultimate cozy, distraction-free coding experience, pair **Juma Dev Theme** with the **[Neni Mono Font](https://github.com/bentodvictor/neni-mono)**:

```json
{
  "workbench.colorTheme": "Juma Dark",
  "editor.fontFamily": "'Neni Mono', 'NeniMono NF', monospace",
  "editor.fontSize": 15,
  "editor.lineHeight": 1.6
}
```

---

## 🌐 Web Specimen & Playground

View the live interactive theme specimen and code playground by opening [`index.html`](./index.html) in any web browser. It features:
- Interactive live code playground for Python, JavaScript, and Rust.
- Real-time syntax highlighting rendered in authentic Juma Dark palette colors.
- Font selector supporting [Neni Mono](https://github.com/bentodvictor/neni-mono), Fira Code, and JetBrains Mono.
- Real-time font size and line height controls.
- Click-to-copy color swatch grid for all palette tokens.

---

## 🔄 Cross-Editor Coexistence & Modularity

Thanks to the decoupled design, `palette/colors.json` acts as an agnostic specification. You can safely build and install Juma Theme ports alongside other color themes in VS Code, Neovim, or JetBrains without conflicting or polluting user configuration.

---

## 📜 Licensing and Terms (MIT)

Juma Dev Theme is strictly distributed under the terms of the **MIT License**.

You have total freedom to use, study, modify, and redistribute this theme for personal or commercial purposes, provided the original copyright notice is preserved (available in full in [LICENSE](LICENSE)).

---

## 🤝 Credits and Mentions

- **Neni Mono Font:** Special thanks to [Neni Mono](https://github.com/bentodvictor/neni-mono) for establishing the tradition of companion-inspired developer tools.
- **VS Code Extension API:** For providing robust workbench and syntax theme contribution specs.
- **Juma:** The best dog and coding assistant in the world, who provided all the moral support and color inspiration for this theme family.