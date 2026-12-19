# Paulo Henrique Gonçalves Rezende — Portfólio

🌐 **Idioma / Language:** [English](README.md) | **Português (PT-BR)**

> Portfólio pessoal construído em HTML, CSS e JavaScript vanilla com estética inspirada no **Omarchy** e terminais **8-bit**, hospedado no **GitHub Pages**.

🔗 **Acesse online:** [rezendepauloh.github.io](https://rezendepauloh.github.io/)

![Preview do Portfólio](./og-image.png)

---

## Principais Funcionalidades

- **6 Temas Omarchy** com persistência em `localStorage` e sincronização entre abas: `Tokyo Night`, `Hackerman`, `Catppuccin Mocha`, `Everforest`, `Kanagawa` e `Flexoki Light`.
- **Bilíngue (EN-US / PT-BR)** com detecção automática do idioma do navegador (inglês como padrão, português quando `navigator.language` começa com `pt`), persistência em `localStorage` (`phr-lang`), troca instantânea sem recarregar a página e suporte via querystring (`?lang=en` ou `?lang=pt`).
- **Menu Lateral Retrátil (Desktop) & Drawer Nativo (Mobile):**
  - Botão hambúrguer na barra superior (`.waybar`) + atalho **`Ctrl+B`** (`Cmd+B`) para recolher/expandir a sidebar.
  - Drawer mobile em `<dialog>` nativo com suporte a deslize (*scroll-snap*).
- **Paleta de Comandos (`Ctrl+K`):** navegação rápida entre seções, troca de tema/idioma, alternância da sidebar, impressão de CV e cópia de e-mail.
- **Hero com Canvas 8-bit & Terminal Interativo:** alternância entre o card `fastfetch` e um `shell` funcional e redimensionável verticalmente (`help`, `whoami`, `projects`, `skills`, `papers`, `theme`, `lang`, `cv`, `contact`, `clear` + chips de comandos rápidos).
- **Projetos (8), *Case Studies* e Contribuições Open Source:**
  - Filtro por categoria (*Automação*, *Web & Dados*, *Desktop & Linux*, *ML & Pesquisa*), incluindo projetos corporativos, `Pop!_OS Workstation Setup` e `UmbrelOS Scripts`.
  - Modais nativos (`<dialog>`) detalhando *Problema*, *Arquitetura* e *Impacto* de cada projeto.
  - Bloco dedicado de **Contribuições Open Source** em Rust (ecossistema Artcraft / Storytold): **WordCraft** (*Issues & Pull Requests*) e **PdfCraft** (*Issues & QA*).
- **GitHub Telemetria ao Vivo:**
  - 6 indicadores em tempo real (contribuições nos últimos 12 meses, commits recentes, repositórios públicos, Pull Requests, Issues e total de estrelas).
  - **Mapa de Contribuições 8-bit (Heatmap)** que acompanha dinamicamente as cores de todos os 6 temas Omarchy.
  - **Feed de Atividade Pública Recente** (pushes, PRs, issues e novos repositórios), tudo em cache no `sessionStorage` (TTL de 30 min).
- **Publicações & Notas Técnicas (`~/papers`):** destaque para o artigo publicado na *Brazilian Journal of Development*, apresentação na 71ª SBPC e notas de engenharia expansíveis (`<details>`).
- **PWA Instalável & Offline (`manifest.webmanifest` + `sw.js`):** o portfólio e todas as ferramentas podem ser instalados como aplicativo no celular ou desktop e funcionam offline.
- **Efeitos Sonoros 8-bit Opcionais (`sfx.js`):** sintetizador chiptune leve via Web Audio API (desligado por padrão, botão `SFX: OFF/ON` na barra superior, paleta `Ctrl+K` e comando `sfx` no shell).
- **Página `404.html` temática de Terminal:** fallback customizado para o GitHub Pages herdando o tema Omarchy e idioma ativos.
- **Ferramentas Web (`tools.html` / `~/tools`):** página dedicada 100% client-side com **busca rápida**, **favoritos (`★`)** salvos em `localStorage`, zero upload e 11 utilitários:
  - **01 · Gerador de Senhas & Passphrases** (`crypto.getRandomValues()` + cálculo de entropia em bits).
  - **02 · Compressor & Conversor de Imagens** (WebP / JPG / PNG + redimensionamento via Canvas API).
  - **03 · Calculadora de Sub-redes IPv4 / CIDR** (rede, broadcast, máscara, wildcard, hosts e binário).
  - **04 · Kit Dev Rápido** (Formatador/Validador JSON, Base64/URL UTF-8 e Gerador de UUID v4).
  - **05 · Hash & Comparador de Checksum** (MD5, SHA-1, SHA-256, SHA-384 e SHA-512 para textos e arquivos locais + verificação automática e comparador direto de dois hashes).
  - **06 · Criptografar & Descriptografar Texto** (`AES-256-GCM`, `AES-128-GCM` e `AES-256-CBC` nativo via Web Crypto API + `PBKDF2-SHA256` com salt e IV aleatórios).
  - **07 · Conversor Universal** (`JSON ↔ YAML ↔ TOML ↔ XML` em todas as combinações + `Markdown ↔ HTML` com prévia renderizada).
  - **08 · Conversor de Data & Hora** (Local, ISO 8601, ISO 9075/SQL, RFC 3339, UTC, Unix, ms, Mongo ObjectID e Excel Serial + relógio ao vivo).
  - **09 · Conversor de Cores** (seletor HSVA em dropdown com opacidade + conversão bidirecional HEX/HEXA, RGB/RGBA, HSL, HWB, OKLCH, CMYK, nome CSS e contraste WCAG).
  - **10 · Diff de Texto & Código** (comparação linha a linha via LCS com destaque `+`/`-`, contagem e opção de ignorar espaços/maiúsculas).
  - **11 · Testador de Regex ao Vivo** (destaque de ocorrências, grupos de captura `$1..$n` e presets rápidos).
- **Blog & Notas Técnicas (`blog.html` / `~/blog`):** motor de blog em Markdown client-side lendo `blog/*.md` + `blog/posts.json`, com YAML frontmatter (`title`, `date`, `tags`, `summary`), tempo de leitura, busca full-text e filtro por tags.
- **Arcade 8-bit (`arcade.html` / `~/arcade`):** Snake 8-bit em Canvas (com teclado + D-pad mobile + recorde local) e Code Typing Test (WPM e precisão em Python, Rust, C# e Bash).
- **Finanças & Contabilidade (`finance.html` / `~/financas`):** Juros Compostos com gráfico em Canvas, Simulador SAC vs Price (com tabela das parcelas) e Rentabilidade Real via Equação de Fisher.
- **Meu Setup (`uses.html` / `~/uses`):** cena **WebGL2 3D interativa a 60 FPS** (zero dependências) reproduzindo a workstation (Monitor Ultrawide + TV superior + PC Rig com fans girando à direita + Homelab Mini PC UmbrelOS vertical à esquerda), câmeras `Room / Desk / PC Rig / Server / Orbit`, raycasting clicável com pop-up de specs e inventário completo.
- **Lab Visual ML & Algoritmos (`lab.html` / `~/lab`):** Regressão Linear (OLS) e K-Means Clustering interativos em Canvas + Pathfinding em grade **A\*** vs **BFS**.
- **Currículo Colorido em PDF (`@media print`):** botão **CV / PDF** que formata o portfólio em layout limpo para papel branco, preservando cores, barras 8-bit de skills, heatmap e links completos em linhas separadas.
- **Formulário de Contato Direto:** integrado ao **Web3Forms** com validação acessível (`:user-invalid` + `aria-invalid`), proteção anti-spam (*honeypot*) e fallback automático para `mailto:`.
- **SEO & Compartilhamento Social:** imagem Open Graph (`og-image.png`), Twitter Card (`summary_large_image`) e dados estruturados `Person` em `JSON-LD`.

---

## Estrutura do Projeto

```text
.
├── index.html                  # Portfólio principal (entrada na raiz do GitHub Pages)
├── 404.html                    # Página 404 temática de terminal (raiz do GitHub Pages)
├── sw.js                       # Service Worker (Network-First + cache offline, escopo '/')
├── manifest.webmanifest        # Manifesto PWA (instalável no mobile e desktop)
├── .nojekyll                   # Desativa processamento Jekyll no GitHub Pages
├── README.md                   # Documentação em inglês (padrão)
├── README.pt-BR.md             # Documentação em português
└── src/
    ├── pages/                  # Módulos secundários do workspace
    │   ├── tools.html          # Suíte dedicada de 11 ferramentas web offline (~/tools)
    │   ├── blog.html           # Motor de Blog & Notas bilíngue em Markdown (~/blog)
    │   ├── arcade.html         # Arcade 8-bit: Snake, Typing, Breakout, 2048 e Memory (~/arcade)
    │   ├── finance.html        # Finanças & Contabilidade: 8 simuladores interativos (~/financas)
    │   ├── uses.html           # Setup 3D Interativo & Inventário de Hardware (~/uses)
    │   └── lab.html            # Lab Visual: ML (OLS/K-Means) e Pathfinding A*/BFS (~/lab)
    ├── css/
    │   └── styles.css          # Design tokens dos 6 temas, layout responsivo e @media print
    ├── js/
    │   ├── app.js              # Lógica do portfólio, terminal, telemetria GitHub e contato
    │   ├── nav.js              # Sidebar adaptável, submenus, paleta Ctrl+K e rodapé unificado
    │   ├── shell.js            # Shell compartilhada entre os módulos secundários
    │   ├── sfx.js              # Sintetizador opcional de sons 8-bit (Web Audio API) + PWA
    │   ├── tools.js            # Lógica das 11 ferramentas offline, busca e favoritos
    │   ├── blog.js             # Parser Markdown bilíngue PT/EN, imagens e filtro por tags
    │   ├── arcade.js           # 5 jogos retrô 8-bit + favoritos e recordes locais
    │   ├── finance.js          # 8 simuladores financeiros/contábeis + gráfico Canvas e favoritos
    │   ├── uses.js             # Localização, modais de hardware e integração 3D
    │   ├── setup3d.js          # Engine WebGL2 60 FPS (shaders GLSL, câmera orbital e raycasting)
    │   └── lab.js              # Regressão Linear, K-Means e Pathfinding A*/BFS em Canvas
    ├── assets/
    │   ├── favicon.svg         # Ícone vetorial 8-bit
    │   ├── icon-192.png        # Ícone PWA 192×192
    │   ├── icon-512.png        # Ícone PWA 512×512
    │   └── og-image.png        # Cartão de prévia para redes sociais (1200×630)
    └── blog/
        ├── posts.json          # Índice de artigos do blog
        ├── img/                # Prints e imagens dos artigos
        └── *.md                # Artigos bilíngues PT/EN em Markdown
```

---

## Como Rodar Localmente

Como o site é 100% estático (sem etapa de build), basta subir um servidor HTTP local com Python 3 na raiz do repositório:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Depois abra no navegador:

```text
http://127.0.0.1:8000
```

Para encerrar o servidor, pressione `Ctrl+C` no terminal.

---

## Configuração do Formulário de Contato (Web3Forms)

Em `src/js/app.js`, informe sua **Access Key** pública do [Web3Forms](https://web3forms.com):

```js
const CONTACT_FORM_CONFIG = {
  web3formsAccessKey: 'sua-access-key-aqui'
};
```

> **Nota de segurança:** a `access_key` do Web3Forms é um identificador público client-side (não dá acesso à sua conta nem ao seu e-mail). Enquanto estiver vazia, o formulário usa fallback automático abrindo o cliente de e-mail (`mailto:`).

---

## Deploy

O deploy é automático pelo **GitHub Pages** a partir da branch principal (`main`):

```bash
git add .
git commit -m "feat: atualiza portfólio"
git push origin main
```

---

## Contato

- **E-mail:** rezendepauloh@gmail.com
- **LinkedIn:** [linkedin.com/in/rezendepaulo](https://www.linkedin.com/in/rezendepaulo/)
- **GitHub:** [github.com/rezendepauloh](https://github.com/rezendepauloh)
- **X:** [@dash_01](https://x.com/dash_01)
