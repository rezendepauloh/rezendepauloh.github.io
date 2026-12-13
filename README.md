# Paulo Henrique Gonçalves Rezende — Portfólio

> Portfólio pessoal construído em HTML, CSS e JavaScript vanilla com estética inspirada no **Omarchy** e terminais **8-bit**, hospedado no **GitHub Pages**.

🔗 **Acesse online:** [rezendepauloh.github.io](https://rezendepauloh.github.io/)

![Preview do Portfólio](./og-image.png)

---

## Principais Funcionalidades

- **6 Temas Omarchy** com persistência em `localStorage` e sincronização entre abas: `Tokyo Night`, `Hackerman`, `Catppuccin Mocha`, `Everforest`, `Kanagawa` e `Flexoki Light`.
- **Bilíngue (PT-BR / EN-US)** com troca instantânea sem recarregar a página e suporte via querystring (`?lang=en` ou `?lang=pt`).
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
- **Ferramentas Web (`tools.html` / `~/tools`):** página dedicada 100% client-side (zero upload, herdando temas Omarchy e PT/EN) com:
  - **Gerador de Senhas & Passphrases** (`crypto.getRandomValues()` + cálculo de entropia em bits).
  - **Compressor & Conversor de Imagens** (WebP / JPG / PNG + redimensionamento via Canvas API).
  - **Calculadora de Sub-redes IPv4 / CIDR** (rede, broadcast, máscara, wildcard, hosts e binário).
  - **Kit Dev Rápido** (Formatador/Validador JSON, Base64/URL UTF-8 e Gerador de UUID v4).
  - **Hash & Comparador de Checksum** (MD5, SHA-1, SHA-256, SHA-384 e SHA-512 para textos e arquivos locais + verificação automática e comparador direto de dois hashes).
  - **Criptografar & Descriptografar Texto** (`AES-256-GCM`, `AES-128-GCM` e `AES-256-CBC` nativo via Web Crypto API + `PBKDF2-SHA256` com salt e IV aleatórios).
  - **Conversor Universal** (`JSON ↔ YAML ↔ TOML ↔ XML` em todas as combinações + `Markdown ↔ HTML` com prévia renderizada).
  - **Conversor de Data & Hora** (Local, ISO 8601, ISO 9075/SQL, RFC 3339, UTC, Unix, ms, Mongo ObjectID e Excel Serial + relógio ao vivo).
  - **Conversor de Cores** (seletor visual + conversão bidirecional HEX, RGB, HSL, HWB, OKLCH, CMYK, nome CSS e razão de contraste WCAG).
- **Currículo Colorido em PDF (`@media print`):** botão **CV / PDF** que formata o portfólio em layout limpo para papel branco, preservando cores, barras 8-bit de skills, heatmap e links completos em linhas separadas.
- **Formulário de Contato Direto:** integrado ao **Web3Forms** com validação acessível (`:user-invalid` + `aria-invalid`), proteção anti-spam (*honeypot*) e fallback automático para `mailto:`.
- **SEO & Compartilhamento Social:** imagem Open Graph (`og-image.png`), Twitter Card (`summary_large_image`) e dados estruturados `Person` em `JSON-LD`.

---

## Estrutura do Projeto

```text
.
├── index.html      # Portfólio principal: SEO, JSON-LD, seções e dialogs nativos
├── tools.html      # Página dedicada de ferramentas web client-side (~/tools)
├── styles.css      # Design tokens dos 6 temas, layout responsivo, tools e @media print
├── app.js          # i18n, temas, sidebar, Ctrl+K, shell, GitHub stats e formulário
├── tools.js        # Lógica das ferramentas (Passgen, ImgConv, CIDR, JSON/Base64/UUID)
├── favicon.svg     # Ícone vetorial 8-bit
├── og-image.png    # Cartão de prévia para redes sociais (1200×630)
├── .nojekyll       # Desativa processamento Jekyll no GitHub Pages
└── README.md       # Documentação do projeto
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

Em `app.js`, informe sua **Access Key** pública do [Web3Forms](https://web3forms.com):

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
