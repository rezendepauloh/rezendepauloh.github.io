🌐 **Language / Idioma:** [English](modulos_frontend_e_webgl2.md) | **Português (PT-BR)**

# Módulos Frontend e Motor WebGL2

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Módulos Centrais Compartilhados (`src/js/`)

| Arquivo | Responsabilidade |
|---|---|
| `app.js` | Lógica do portfólio principal: alternância `fastfetch` / `shell` interativo, filtros de projetos, modais `<dialog>` de estudo de caso, telemetria GitHub ao vivo (cache em `sessionStorage`, TTL de 30 min) e formulário Web3Forms. |
| `nav.js` | Sidebar adaptativa recolhível (`Ctrl+B`), drawer mobile `<dialog>`, paleta de comandos `Ctrl+K`, troca de tema/idioma e rodapé. |
| `shell.js` | Estrutura visual (shell) compartilhada entre todos os módulos secundários (`tools`, `blog`, `arcade`, `finance`, `uses`, `lab`). |
| `sfx.js` | Sintetizador opcional de efeitos sonoros 8-bit via Web Audio API (desligado por padrão) e registro do Service Worker. |

## Módulos Secundários (`src/pages/` + `src/js/`)

- **Ferramentas Web (`/tools` · `tools.js`):** 11 utilitários 100% client-side com busca rápida e favoritos no `localStorage`: Gerador de Senhas/Passphrases, Compressor/Conversor de Imagens (Canvas), Calculadora de Sub-rede IPv4/CIDR, Quick Dev Kit (JSON/Base64/URL/UUID v4), Comparador de Hashes (MD5/SHA-1/256/384/512), Criptografia de Texto AES (Web Crypto API + PBKDF2-SHA256), Conversor Universal (JSON/YAML/TOML/XML/Markdown/HTML), Conversor de Datas/Timestamps, Conversor de Cores (contraste WCAG), Diff de Texto/Código (LCS) e Testador de Regex ao vivo.
- **Blog (`/blog/` · `blog.js`):** Renderizador Markdown client-side com frontmatter YAML, busca, filtro por tags, paginação (9 posts/página) e comentários Giscus sincronizados com tema e idioma.
- **Arcade 8-bit (`/arcade` · `arcade.js`):** Jogos retrô em Canvas com recordes locais e favoritos (Snake com D-pad mobile, Code Typing Test em Python/Rust/C#/Bash, Breakout, 2048 e Memória).
- **Finanças & Contabilidade (`/finance` · `finance.js`):** Simuladores financeiros interativos com gráficos em Canvas e tabelas de parcelas (Juros Compostos, SAC vs Price, Retorno Real de Fisher e simuladores adicionais).
- **Meu Setup (`/uses` · `uses.js` + `setup3d.js`):** Cena **3D WebGL2 a 60 FPS** sem dependências externas, com shaders GLSL customizados, câmeras orbitais (`Room`, `Desk`, `PC Rig`, `Server`, `Orbit`), ventoinhas girando, raycasting clicável com modais de especificações e inventário completo.
- **Laboratório de ML & Algoritmos (`/lab` · `lab.js`):** Visualizações interativas em Canvas para Regressão Linear (OLS), Clusterização K-Means e pathfinding A\* vs BFS em grade.
