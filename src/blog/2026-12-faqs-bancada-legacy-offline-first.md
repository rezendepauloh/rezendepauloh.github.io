---
title: FAQs Bancada (Legacy): Uma Base de Conhecimento Offline-First Sem Backend
title_en: FAQs Bancada (Legacy): A Zero-Backend Offline-First Knowledge Base
date: 2026-12-21
tags: [legado, offline-first, javascript, suporte-ti, leaflet, datatables]
tags_en: [legacy, offline-first, javascript, it-support, leaflet, datatables]
summary: Retrospectiva técnica do FAQs Bancada (2021): como uma aplicação estática em HTML/CSS/JS com DataTables, Leaflet e D3 resolveu o dia a dia do suporte de bancada sem precisar de servidor.
summary_en: Technical retrospective of FAQs Bancada (2021): how a static HTML/CSS/JS app with DataTables, Leaflet, and D3 streamlined IT support bench workflows with zero backend.
---

<!-- lang:pt -->
# Por que manter um projeto legado no portfólio?

Projetos legados contam uma história que projetos novos não mostram sozinhos: **evolução de engenharia e pragmatismo**. Em 2021, antes de adotar arquiteturas mais modernas, nasceu o **[FAQs Bancada (Legacy)](https://github.com/rezendepauloh/faqs-bancada-legacy)** — uma aplicação web 100% estática e *offline-first* feita para centralizar procedimentos, tabelas técnicas, organogramas e mapas para a equipe de suporte de bancada.

> Nota: O repositório foi arquivado como legado para fins históricos e de portfólio. Todos os dados internos (`data/data.js`) e arquivos de mídia foram removidos do repositório e do histórico Git.

## 1. O problema real na bancada de TI

No atendimento de suporte técnico, perder minutos procurando um procedimento em planilhas espalhadas, PDFs antigos ou anotações pessoais custa caro. Além disso, depender de servidor interno ou de uma intranet sempre disponível nem sempre era viável em bancadas de manutenção.

A decisão de projeto foi simples e direta: **rodar 100% no navegador, sem backend, sem etapa de build e sem banco de dados externo**.

## 2. Escolhas de stack pragmáticas

Para entregar velocidade de busca e navegação rica sem complexidade de infraestrutura, a aplicação combinou bibliotecas consolidadas:

- **HTML5 / CSS3 / JavaScript estático:** abertura instantânea local (ou via `python3 -m http.server 8000`).
- **Bootstrap + Bootstrap TOC:** layout responsivo com sumário dinâmico para pular direto para cada procedimento.
- **jQuery + DataTables:** tabelas pesquisáveis com **normalização de acentos** (essencial em português para buscar "impressao" e encontrar "impressão").
- **Leaflet (Fullscreen & Search):** mapas interativos para localização rápida de unidades e pontos de atendimento.
- **d3-mitch-tree:** visualização interativa de hierarquias e árvores organizacionais.

## 3. Higiene de repositório e lições levadas adiante

Ao preparar o projeto para arquivamento público como legado, um passo essencial foi a **sanitização completa**: isolar no `.gitignore` e purgar do histórico Git qualquer dataset interno (`data/`), capturas de tela (`img/`, `video/`) e arquivos internos (`download/`).

Mesmo sendo um projeto de 2021, a filosofia central dele — **simplicidade operacional, funcionamento offline-first e foco em resolver gargalos reais** — continua sendo a mesma base que hoje guia sistemas muito mais maduros que construo em Python, Rust e C#/.NET.

<!-- lang:en -->
# Why keep a legacy project in a portfolio?

Legacy projects tell a story that brand-new repos alone cannot: **engineering evolution and pragmatism**. Back in 2021, **[FAQs Bancada (Legacy)](https://github.com/rezendepauloh/faqs-bancada-legacy)** was built as a 100% static, offline-first web application to centralize technical procedures, searchable reference tables, organizational trees, and interactive maps for IT support bench (*bancada*) workflows.

> Note: This repository is preserved as an archived legacy project for historical and portfolio reference. All internal datasets (`data/data.js`) and media assets have been purged from both the repository and its Git history.

## 1. The real-world IT bench bottleneck

During day-to-day IT support, wasting time hunting for procedures across scattered spreadsheets, old PDFs, or personal notes slows everyone down. Relying on an always-on backend server wasn't practical on maintenance benches either.

The design goal was deliberately simple: **run completely offline in the browser, with zero backend, zero build step, and zero external database**.

## 2. Pragmatic stack choices

To deliver fast search and rich navigation with minimal moving parts, the app combined battle-tested libraries:

- **Static HTML5 / CSS3 / JavaScript:** instant local startup (or via `python3 -m http.server 8000`).
- **Bootstrap + Bootstrap TOC:** clean layout with automatic table-of-contents navigation across procedures.
- **jQuery + DataTables:** searchable reference tables with **accent-neutralized filtering** (crucial for Portuguese terms).
- **Leaflet (Fullscreen & Search plugins):** interactive location maps for quick site lookup.
- **d3-mitch-tree:** interactive organizational and hierarchy tree views.

## 3. Repository hygiene & lasting lessons

Before archiving the codebase publicly, an important step was **full data sanitization**: ignoring and purging all internal datasets (`data/`), screenshots/videos (`img/`, `video/`), and local downloads (`download/`) from Git history.

Even as a 2021 legacy tool, its core philosophy — **operational simplicity, offline-first reliability, and solving real bottlenecks** — is the exact same foundation behind the modern local-first systems I build today in Python, Rust, and C#/.NET.
