# Change Log

All notable changes to the **Juma Theme** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
