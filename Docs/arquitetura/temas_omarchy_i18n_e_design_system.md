🌐 **Language / Idioma:** **English** | [Português (PT-BR)](temas_omarchy_i18n_e_design_system.pt-BR.md)

# Omarchy Themes, i18n & Design System

[← Back to Docs Index](../README.md)

## 6 Omarchy Themes

Defined via CSS custom properties in `src/css/styles.css`, persisted in `localStorage`, and synchronized across open tabs:

1. **Tokyo Night** (default dark)
2. **Hackerman**
3. **Catppuccin Mocha**
4. **Everforest**
5. **Kanagawa**
6. **Flexoki Light**

The 8-bit GitHub contribution heatmap, WebGL2 accents, `404.html`, and Giscus comments dynamically adapt to the active theme.

## Bilingual System (EN-US / PT-BR)

- **Default language:** English, automatically switching to Portuguese when `navigator.language` starts with `pt`.
- **Persistence:** Stored in `localStorage` under key `phr-lang`.
- **URL override:** Supports `?lang=en` and `?lang=pt` query parameters.
- **Instant switch:** Updates DOM copy without reloading the page.

## Layout & Print Resume (`@media print`)

- **Desktop:** Collapsible sidebar toggled via topbar (`.waybar`) button or `Ctrl+B` (`Cmd+B`).
- **Mobile:** Native `<dialog>` drawer with scroll-snap support.
- **Command Palette:** `Ctrl+K` quick launcher for navigation, theme/language switch, SFX toggle, CV printing, and email copy.
- **Print PDF CV:** `@media print` formats the portfolio onto a crisp white-paper resume layout while preserving 8-bit skill bars, colors, heatmap, and full links.
