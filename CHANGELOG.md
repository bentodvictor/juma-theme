# Change Log

All notable changes to the **Juma Theme** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-12-03

### Added
- **Automated Ergonomics & Parity Validator (`scripts/validate.js` / `npm test`)**: Validates JSON integrity, 100% Dark/Light key parity, WCAG 2.1 AA contrast (`>= 4.5:1`), anti-halation primary text ceiling (`<= 14:1`), minimum OKLab perceptual separation across core syntax roles, and distinct interactive UI states.
- **Juma Twilight Sky Accent (`#84A9C7` Dark / `#2B5E86` Light)**: Sampled directly from the golden-hour sky behind Juma in `assets/Juma.jpeg` and desaturated to eliminate blue-light glare, applied to **Types, Classes, Interfaces, Info diagnostics, Links, and Terminal ANSI Blue** for effortless warm/cool syntactic scanning during 10h+ sessions.
- **Complete Modern VS Code Workbench Coverage**: Added dedicated Dark & Light styling for Command Palette (`quickInput.*`), Command Center (`commandCenter.*`), Context Menus (`menu.*`), Find/Replace widgets (`editorWidget.*`), Overview Ruler, Git Merge Conflicts (`merge.*`), Settings UI (`settings.*`, `checkbox.*`), Debugging (`debugToolBar.*`, `debugIcon.*`), Test Explorer (`testing.*`), AI Chat & Inline Chat (`chat.*`, `inlineChat.*`), Markdown/Hover docs (`textLink.*`, `textCodeBlock.*`, `textBlockQuote.*`), Keybinding labels, and Terminal Shell Integration decorations.
- **Expanded Multi-Language Syntax & LSP Scopes**: Added string escape sequences (`constant.character.escape`), template literal interpolation punctuation & embedded foreground resets (`meta.template.expression` / `meta.embedded`), italicized `self`/`this` (`variable.language`, `selfKeyword`) and function parameters, primitive type separation, JSON/YAML keys, CSS selectors/units, Markdown quotes/fenced code/lists, and `*.deprecated` strikethrough.
- **Upgraded Web Specimen (`index.html`)**: Added C# (.NET) specimen tab, Integrated Terminal ANSI preview, WCAG contrast & `Juma.jpeg` origin metadata on every swatch, and copy-to-clipboard toast feedback with `file://` fallback.

### Changed
- **Doubled Core Syntax Perceptual Separation (OKLab)**: Eliminated orange/brown token clustering in both Dark (`min OKLab d >= 0.107`) and Light (`min OKLab d >= 0.088`) while keeping Juma's golden-amber fur, honey highlights, and warm sepia/oat canvases front and center.
- **WCAG AA Compliance Across All Syntax & UI Surfaces**: Raised Comments (`4.52:1` Dark / `4.70:1` Light), Line Numbers (`~3.15:1`), Status Bar, Inactive Tabs, and Inlay Hints in both variants so nothing requires squinting.
- **Integrated Terminal ANSI 16 Overhaul**: Replaced muddy brown ANSI Blue/Magenta with distinct twilight sky blue, dusty rose magenta, and eucalyptus cyan; fixed Light ANSI White/BrightWhite for colored CLI badges and raised Dark BrightBlack readability.

### Fixed
- **Invisible Inactive Sidebar Selection**: Fixed `list.inactiveSelectionBackground` matching `sideBar.background` in both Dark and Light; separated `list.hoverBackground`, `list.inactiveSelectionBackground`, `list.activeSelectionBackground`, and `sideBarSectionHeader.background`.
- **Search vs Selection Highlight Collision**: Separated `editor.selectionHighlightBackground`, `editor.inactiveSelectionBackground`, `editor.findMatchBackground`, and `editor.findMatchHighlightBackground` (twilight sky halo for non-active search matches).
- **Over-Broad HTML/JSX `meta.tag` Scope**: Replaced `meta.tag` with targeted `entity.name.tag` and `punctuation.definition.tag` rules so angle brackets and tag names are properly styled.
- **Leaner VSIX Packaging**: Updated `.vscodeignore` to exclude `scripts/**` and `index.html`.

## [2.0.0] - 2026-11-22

### Added
- **Juma Light (`themes/vscode/juma-light.json`)**: New daytime warm oat-parchment variant (`#F4ECE0` background, `#2E251B` deep espresso foreground) engineered for zero white-glare and zero harsh blue light during 10h+ daytime coding sessions.
- **LSP Semantic Highlighting**: Enabled `semanticHighlighting: true` and full `semanticTokenColors` mapping in both **Juma Dark** and **Juma Light**.
- **Modern VS Code Workbench Coverage**: Added ergonomic tokens for Inlay Hints (`editorInlayHint.*`), Sticky Scroll (`editorStickyScroll.*`), Ghost Text / Copilot (`editorGhostText.*`), Breadcrumbs, Hover/Suggest widgets, and Diff editor backgrounds.
- **Interactive Dark / Light Web Specimen (`index.html`)**: Live theme switcher between **Juma Dark** and **Juma Light**, interactive language tabs, **Neni** font integration, and dynamic click-to-copy color swatches.

### Changed
- **10h+ Optical Token Separation in Juma Dark (`themes/vscode/juma-dark.json`)**:
  - Softened primary foreground (`#E2D3BA`, `12.11:1`) to eliminate halation/astigmatism bloom on OLED and IPS displays.
  - Separated syntactic token hues so **Keywords** (`#E5A94E`), **Functions** (`#E8C27A`), **Strings** (`#B5BA78` warm sage-olive), **Types** (`#D4844A` terracotta caramel), and **Constants** (`#DF936B` warm copper) are immediately distinguishable without eye strain.
  - Raised **Comment** (`#84745B`, `3.93:1`) and **Line Number** (`#6B5E4C`, `2.83:1`) contrast for effortless peripheral scanning.
- **Canonical Palette Specification (`palette/colors.json`)**: Upgraded to v2.0.0 with structured `variants.dark` and `variants.light` definitions.
- **Fixed Extension Icon & Asset Paths**: Updated `package.json` and `index.html` to reference `assets/Juma.jpeg` and updated pairing instructions for the **Neni** (`Neni` / `Neni NF`) font family.

## [1.0.0] - 2026-07-26

### Added
- Initial release of **Juma Dark** theme port for VS Code.
- Warm-sepia palette inspired by Juma the dog, designed for low eye strain and long coding marathons.
- Centralized `palette/colors.json` single source of truth for cross-editor porting.
- Comprehensive UI workbench and syntax highlight definitions.
- Visual icon asset and documentation updates.
