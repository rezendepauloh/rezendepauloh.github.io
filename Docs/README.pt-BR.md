🌐 **Language / Idioma:** [English](README.md) | **Português (PT-BR)**

# 📚 Documentação Técnica — rezendepauloh.github.io

> **Hub unificado de engenharia, arquitetura, manuais operacionais e guias do sistema.**  
> Portfólio pessoal com estética **Omarchy × terminal 8-bit** e PWA offline-first construído em **HTML, CSS e JavaScript puros (vanilla)** — com workstation 3D WebGL2 a 60 FPS, 11 ferramentas dev client-side, blog Markdown bilíngue, arcade 8-bit, simuladores financeiros e laboratório visual de ML/algoritmos.

---

## 🗂️ Estrutura da Documentação & Mapa de Navegação

```text
Docs/
├── README.md                                         # Índice mestre unificado (Inglês)
├── README.pt-BR.md                                   # Este índice mestre unificado (Português)
│
├── 🏛️ arquitetura/                                   # Decisões centrais de engenharia e design
│   ├── dossie_arquitetura_sistema.pt-BR.md           # Arquitetura global, mapa de diretórios e fluxo de dados
│   ├── modulos_frontend_e_webgl2.pt-BR.md            # Módulos do portfólio, cena 3D WebGL2, tools, arcade e lab
│   ├── motor_blog_markdown_e_seo.pt-BR.md            # Motor Markdown client-side, SEO estático e geração de sitemap
│   ├── pwa_service_worker_e_offline.pt-BR.md         # Service Worker (Network-First), cache e PWA instalável
│   └── temas_omarchy_i18n_e_design_system.pt-BR.md   # 6 temas Omarchy, i18n EN/PT-BR, sidebar e @media print
│
├── 📖 guias/                                         # Manuais práticos de operação, build e deploy
│   ├── desenvolvimento_local_e_build.pt-BR.md        # Servidor local (serve.py), build.sh e URLs amigáveis
│   ├── publicacao_artigos_blog.pt-BR.md              # Como escrever, registrar e publicar artigos bilíngues
│   ├── deploy_github_pages_e_actions.pt-BR.md        # Pipeline CI/CD GitHub Actions e configuração do Pages
│   └── configuracao_formulario_contato.pt-BR.md      # Integração Web3Forms, honeypot e fallback mailto:
│
├── 🧪 testes/                                        # Scripts de validação e checagens de qualidade
│   └── validacao_sintaxe_e_checklist_build.pt-BR.md  # Validação automática JS, integridade de posts e QA manual
│
└── 🚨 issues/                                        # Roadmap, backlog e registro de melhorias
    └── backlog_e_historico_de_issues.pt-BR.md        # Histórico de entregas e melhorias planejadas
```

---

## 🚀 Links Rápidos Mais Usados

### 1. Desenvolvimento Local & Operação
- **Como rodar o site localmente com URLs amigáveis:** [Guia de Desenvolvimento Local e Build](guias/desenvolvimento_local_e_build.pt-BR.md)
- **Como publicar um novo artigo no blog:** [Guia de Publicação de Artigos no Blog](guias/publicacao_artigos_blog.pt-BR.md)
- **Como funciona o deploy automático:** [Deploy GitHub Pages e Actions](guias/deploy_github_pages_e_actions.pt-BR.md)
- **Como configurar o formulário de contato:** [Configuração do Formulário de Contato (Web3Forms)](guias/configuracao_formulario_contato.pt-BR.md)

### 2. Engenharia de Software & Arquitetura
- **Visão macro e estrutura do repositório:** [Dossiê de Arquitetura do Sistema](arquitetura/dossie_arquitetura_sistema.pt-BR.md)
- **Módulos secundários e cena 3D WebGL2 a 60 FPS:** [Módulos Frontend e Motor WebGL2](arquitetura/modulos_frontend_e_webgl2.pt-BR.md)
- **Parser Markdown e build automático de SEO:** [Motor de Blog Markdown e SEO](arquitetura/motor_blog_markdown_e_seo.pt-BR.md)
- **Cache offline-first e instalabilidade:** [PWA, Service Worker e Estratégia Offline](arquitetura/pwa_service_worker_e_offline.pt-BR.md)
- **Temas, troca EN/PT-BR e layout de impressão:** [Temas Omarchy, i18n e Design System](arquitetura/temas_omarchy_i18n_e_design_system.pt-BR.md)

### 3. Qualidade, Validação & Roadmap
- **Validação no build e checklist de QA:** [Validação de Sintaxe e Checklist de Build](testes/validacao_sintaxe_e_checklist_build.pt-BR.md)
- **Melhorias planejadas e histórico:** [Backlog e Histórico de Issues](issues/backlog_e_historico_de_issues.pt-BR.md)

---

## 📎 Arquivos Relacionados na Raiz
- [README.md](../README.md) — Visão geral do projeto (Inglês)
- [README.pt-BR.md](../README.pt-BR.md) — Visão geral do projeto (Português)
- [build.sh](../build.sh) — Script de build e validação
- [scripts/build.mjs](../scripts/build.mjs) — Montador estático do site (`_site/`)
- [scripts/serve.py](../scripts/serve.py) — Servidor local compatível com GitHub Pages
