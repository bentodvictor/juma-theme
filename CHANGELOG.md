# Change Log

All notable changes to the **Juma Theme** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.0] - 2026-12-19

### Changed
- **5 Canonical Juma Base Anchors (`palette/colors.json`, `themes/vscode/juma-dark.json`, `themes/vscode/juma-light.json`)**:
  - Anchored both **Juma Dark** and **Juma Light** directly on Victor's 5 base colors and their tonal variations: **Branco Creme** (`#F2EDE7`), **Mel Suave** (`#DDB17D`), **Caramelo Juma** (`#BC7437`), **Canela Tostada** (`#874823`), and **Café Profundo** (`#2E1F1B`).
  - **Juma Dark** uses **Grafite Noir Quente** (`#181615`) as canvas, softened **Branco Creme** (`#E6DFD6`, `13.65:1`) as primary foreground, **Café Profundo** (`#2E1F1B`) for active list selection, **Mel Suave** (`#DDB17D`, `9.15:1`) as keywords, and **Caramelo Juma** (`#BC7437`, `4.89:1` AA) for cursor/active borders.
  - **Juma Light** uses **Papel Alabastro** (`#F7F5F2`) as canvas, softened **Café Profundo** (`#332520`, `13.53:1`) as primary ink, **Canela Tostada** (`#874823`, `6.47:1`) as keywords, **Mel Suave** (`#DDB17D55`) as selection wash, and **Caramelo Juma** (`#BC7437`) for cursor/active borders.
  - Preserved all Noir anti-rainbow, WCAG AA (`>= 4.5:1`), anti-halation (`13.65:1` / `13.53:1`), pastel chroma (`<= 0.12`), OKLab separation (`>= 0.090`), and Deuteranopia/Protanopia CVD status safety (`>= 0.072`).
- **Validator & Specimen (`scripts/validate.js`, `index.html`)**: Enforced presence of all 5 `base_anchors` and added a dedicated **5 Canonical Base Colors** bar to the web specimen.

## [3.0.0] - 2026-12-18

### Changed
- **Warm Noir Pastel Redesign (`palette/colors.json`, `themes/vscode/juma-dark.json`, `themes/vscode/juma-light.json`)**:
  - Shifted to a sober, anti-rainbow **Warm Noir** monochrome hierarchy (`#161311` / `#E4DDD3` Dark `13.72:1`; `#F6F2EC` / `#2B2622` Light `13.42:1`) where properties, operators, punctuation, and comments sit quietly in warm grayscale while pastel Juma accents (*caramelo* `#E6AA6C`/`#9E5B14`, honey-cream `#EEDBB0`/`#6B5118`, clay-auburn `#D6867A`/`#8C3C3A`, mauve-rose `#CE9EC0`/`#7A4372`) highlight key syntax.
  - **Colorblind-Safe (CVD) Status & Diff System**: Replaced red-vs-green reliance with coral-rose errors (`#D86E74` / `#9E2F3C`), mineral-teal strings/additions (`#7EC2B4` / `#236B62`), higher-luminance Juma amber warnings (`#E8BE78` / `#946312`), and sober Noir slate info (`#8FAAC4` / `#355D80`), plus `italic`, `underline`, and `strikethrough` typographic cues.
- **Automated CVD Gate (`scripts/validate.js`)**: Added Viénot 1999 Deuteranopia & Protanopia simulation checks (`OKLab d >= 0.065` across `error`, `warning`, and `inserted`).
- **Specimen (`index.html`)**: Added **SQL / JSON** specimen tab and an Accessibility & Status strip.

## [2.4.0] - 2026-12-17

### Changed
- **Soft Pastel True-to-Juma Palette (`palette/colors.json`, `themes/vscode/juma-dark.json`, `themes/vscode/juma-light.json`)**:
  - Softened all syntax and UI tokens into gentle, low-fatigue pastel tones (`OKLab C <= 0.13` enforced by `scripts/validate.js`) inspired by Juma's *caramelo* fur, honey-vanilla ear feathering, milky-cream chest blaze, dusty mauve-rose nose, espresso eyes, and clover sage.
  - Preserved strict WCAG AA (`>= 4.5:1`), anti-halation primary text (`12.72:1` Dark / `12.30:1` Light), OKLab core syntax separation (`0.0984` Dark / `0.0889` Light), and 100% Dark/Light key parity.
- **Pure Theme Focus**: Kept `assets/neni-juma-bg.jpeg` in the repository for optional manual wallpaper configuration.

### Removed
- Removed all built-in VS Code workbench CSS background injection (`extension.js`, `assets/juma-background.css`, and `jumaTheme.*` commands/settings) so the extension installs cleanly with zero `[Unsupported]` checksum warnings.

## [2.3.0] - 2026-12-17

### Changed
- **100% Warm Juma Identity (Zero Cold Blue in Code/UI)**:
  - Replaced charcoal-dark canvas with warm roasted cocoa-caramel (`#221A13`) in **Juma Dark** and warm golden-cream (`#FAF2E3`) in **Juma Light**.
  - Replaced cool slate-blue syntax/UI tokens with Juma's **fox-auburn / chestnut ear** (`#E27252` Dark / `#8F2D24` Light) for Types & Classes and **warm honey-gold** (`#D4B27A` / `#684A04`) for info/links, keeping readable blue only in Terminal ANSI Blue.
  - Raised default background opacity to `0.20` (Dark) / `0.22` (Light) while keeping `>= 10.65:1` worst-case primary text contrast over the art.

### Fixed
- **Background Image Visibility in VS Code (`extension.js`, `assets/juma-background.css`)**: Added `background-color: transparent !important;` to `.monaco-editor`, `.monaco-editor-background`, `.monaco-editor .margin`, `.editor-group-container`, `.editor-container`, and `.editor-instance` inside `.part.editor` so VS Code's opaque editor layers no longer hide `.part.editor::before`.

## [2.2.0] - 2026-12-17

### Added
- **Optional Background Image for Both Juma Dark & Juma Light**:
  - Bundled `assets/juma-bg.jpeg` (optimized `1920x1080` sunset pixel-art of Juma) and `assets/juma-background.css`.
  - Added zero-dependency `extension.js` with Command Palette commands: `Juma Theme: Enable Background Image (Dark & Light)`, `Juma Theme: Disable Background Image`, and `Juma Theme: Copy Background Settings (Custom CSS / Background)`, plus `jumaTheme.background.*` configuration settings.
  - Engineered a left-to-right readability scrim (`codeScrim: 0.55`) so code on the left retains `>11:1` contrast over the art while Juma shines on the lower-right (`13%` Dark / `15%` Light).
- **Live Background Preview in Web Specimen (`index.html`)**: Added Background On/Off toggle and BG Opacity slider (`0%–25%`) across both Dark and Light variants.
- **Over-Background Readability Checks (`scripts/validate.js`)**: Validates worst-case primary text contrast (`>= 10.5:1`) over the brightest Dark background pixel and darkest Light background pixel, plus extension entry point and background asset checks.

### Changed
- **True-to-Juma Palette Calibration (`palette/colors.json`, `themes/vscode/juma-dark.json`, `themes/vscode/juma-light.json`)**:
  - Calibrated all tokens against Juma's 6 new reference photos and sunset background art: deep espresso-eye Dark canvas (`#1C1713`), milky-cream chest-blaze Light canvas (`#F6EFE4`), Brazilian *caramelo* golden-cinnamon keywords (`#E29244` / `#9E4C0E`), sunlit ear-feathering functions (`#F0CC7E` / `#66450B`), dusty mauve-rose nose constants (`#D68896` / `#8F3C56`), clover-meadow strings (`#9BBF7A` / `#3E6728`), cinnamon-auburn tags (`#CE7C4E` / `#964420`), and twilight periwinkle-slate types (`#90A4C8` / `#365985`).
  - Maintained WCAG AA contrast (`>= 4.5:1`), anti-halation primary text (`13.12:1` Dark / `13.28:1` Light), OKLab core syntax separation (`0.1108` Dark / `0.0942` Light), and 100% Dark/Light key parity (`326` workbench keys, `30` semantic rules, `34` TextMate rules).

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
