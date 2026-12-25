🌐 **Language / Idioma:** [English](temas_omarchy_i18n_e_design_system.md) | **Português (PT-BR)**

# Temas Omarchy, i18n e Design System

[← Voltar ao Índice Docs](../README.pt-BR.md)

## 6 Temas Omarchy

Definidos via variáveis CSS em `src/css/styles.css`, persistidos em `localStorage` e sincronizados entre abas abertas:

1. **Tokyo Night** (escuro padrão)
2. **Hackerman**
3. **Catppuccin Mocha**
4. **Everforest**
5. **Kanagawa**
6. **Flexoki Light**

O heatmap 8-bit de contribuições do GitHub, os detalhes WebGL2, o `404.html` e os comentários Giscus se adaptam dinamicamente ao tema ativo.

## Sistema Bilíngue (EN-US / PT-BR)

- **Idioma padrão:** Inglês, alternando automaticamente para Português quando `navigator.language` começa com `pt`.
- **Persistência:** Chave `phr-lang` no `localStorage`.
- **Parâmetro de URL:** Suporta `?lang=en` e `?lang=pt`.
- **Troca instantânea:** Atualiza o conteúdo do DOM sem recarregar a página.

## Layout & Currículo em PDF (`@media print`)

- **Desktop:** Sidebar recolhível pelo botão na `.waybar` ou atalho `Ctrl+B` (`Cmd+B`).
- **Mobile:** Drawer nativo `<dialog>` com scroll-snap.
- **Paleta de Comandos:** `Ctrl+K` para navegação rápida, troca de tema/idioma, SFX, impressão de currículo e cópia de e-mail.
- **CV / PDF:** As regras `@media print` formatam o portfólio em papel branco preservando cores, barras de habilidades 8-bit, heatmap e links completos.
