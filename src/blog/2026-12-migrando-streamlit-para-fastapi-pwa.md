---
title: Por que migrei meus projetos de Streamlit para FastAPI + Vanilla JS + PWA Offline
title_en: Why I Migrated My Projects from Streamlit to FastAPI + Vanilla JS + Offline PWA
date: 2026-12-21
tags: [fastapi, streamlit, pwa, offline-first, python, javascript, arquitetura]
tags_en: [fastapi, streamlit, pwa, offline-first, python, javascript, architecture]
summary: Os ganhos reais de performance, controle de UI e operação offline ao migrar dois projetos em produção (Verifica Nomes em Diários Oficiais e Inteligência Patrimonial) de Streamlit para FastAPI + Vanilla JS + PWA.
summary_en: Real-world gains in performance, UI control, and offline capability after migrating two production apps (Official Gazette Monitor and Personal Investments Platform) from Streamlit to FastAPI + Vanilla JS + Offline PWA.
---

<!-- lang:pt -->
# Quando o Streamlit deixa de ser o melhor caminho

O **[Streamlit](https://streamlit.io/)** é fantástico para o que se propõe: transformar um script Python em uma interface funcional em minutos. Foi exatamente por isso que comecei com ele em projetos como o **[Verifica Nomes em Diários Oficiais](https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais)** e o **[Inteligência Patrimonial](https://github.com/rezendepauloh/paulo-investimentos-pessoais)**.

Mas, à medida que essas ferramentas deixaram de ser protótipos e passaram a fazer parte do uso diário — inclusive no celular —, os limites do modelo de *rerun* completo começaram a aparecer.

## 1. Onde o Streamlit começa a pesar

- **Ciclo de *rerun* no servidor:** cada clique ou filtro reexecuta o script Python (mesmo com `@st.cache_data`), trazendo latência perceptível em interações simples.
- **Sem suporte real a Offline / PWA:** se o servidor local estiver fora do ar ou o celular estiver sem conexão, a tela simplesmente não carrega.
- **Acoplamento entre dados e interface:** a lógica de negócio acaba misturada com widgets visuais, dificultando evoluir a API ou reaproveitar endpoints em outras automações.
- **Controle limitado de layout e UX:** customizações mais finas de teclado, responsividade mobile e microinterações exigem gambiarras em CSS/HTML injetado.

## 2. A nova arquitetura: FastAPI + Vanilla JS + PWA Offline

Trocar o Streamlit por **[FastAPI](https://fastapi.tiangolo.com/)** no backend e **[Vanilla JS](http://vanilla-js.com/)** como **PWA Offline** no frontend trouxe uma separação limpa de responsabilidades sem adicionar complexidade desnecessária de build:

- **Backend desacoplado com FastAPI:** endpoints REST tipados com Pydantic, documentação OpenAPI automática (`/docs`), respostas JSON enxutas e persistência direta no **SQLite** — reaproveitando 100% da lógica Python já existente (crawlers, cálculos patrimoniais e integração com Google Sheets).
- **Frontend leve em Vanilla JS:** zero *bundle* pesado, zero `node_modules` gigantesco, renderização instantânea no DOM e controle total sobre CSS, atalhos e responsividade no celular.
- **Experiência PWA Offline:** *Service Worker* + cache local permitem instalar o app na tela inicial do celular/desktop e consultar dados mesmo sem conexão, sincronizando assim que a rede volta.

## 3. O que mudou na prática nos dois projetos

1. **[Verifica Nomes em Diários Oficiais](https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais):** a busca por publicações e a gestão de alertas ficaram instantâneas no cliente, sem recarregar a página inteira a cada filtro, além de funcionar como app instalável.
2. **[Inteligência Patrimonial](https://github.com/rezendepauloh/paulo-investimentos-pessoais):** a consolidação da carteira, gráficos e consulta de ativos passaram a responder com fluidez nativa, mantendo o SQLite local e a sincronização com o Google Sheets sob uma API limpa.

## Conclusão

O Streamlit continua excelente para *data apps* rápidos e exploração de dados. Mas, quando o objetivo é **uso recorrente, fluidez mobile, API reutilizável e funcionamento offline**, a combinação **FastAPI + Vanilla JS + PWA** entrega muito mais controle com menos sobrecarga operacional.

<!-- lang:en -->
# When Streamlit stops being the right tool

**[Streamlit](https://streamlit.io/)** is great at what it was designed for: turning a Python script into a working web UI in minutes. That's why I originally used it to build **[Official Gazette Monitor](https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais)** and **[Personal Investments Platform](https://github.com/rezendepauloh/paulo-investimentos-pessoais)**.

However, once those tools moved from prototypes into daily drivers — especially on mobile — the trade-offs of Streamlit's server-driven rerun model became hard to ignore.

## 1. Where Streamlit starts to show friction

- **Full-script rerun model:** every click or filter triggers a server rerun (even with `@st.cache_data`), adding noticeable latency to simple UI interactions.
- **No true Offline / PWA support:** if the local server is unreachable or your phone loses signal, the app simply won't load.
- **Tight coupling between logic and UI:** business logic ends up mixed with layout widgets, making it harder to expose clean endpoints for other scripts or automations.
- **Limited UI/UX control:** fine-grained mobile responsiveness, keyboard shortcuts, and custom interactions require brittle CSS/HTML hacks.

## 2. The new stack: FastAPI + Vanilla JS + Offline PWA

Replacing Streamlit with **[FastAPI](https://fastapi.tiangolo.com/)** on the backend and **[Vanilla JS](http://vanilla-js.com/)** packaged as an **Offline PWA** on the frontend delivered a clean separation of concerns without heavy frontend build chains:

- **Decoupled FastAPI backend:** typed REST endpoints with Pydantic, automatic OpenAPI docs (`/docs`), lean JSON payloads, and direct **SQLite** persistence — reusing 100% of the existing Python core (scrapers, portfolio analytics, and Google Sheets sync).
- **Lightweight Vanilla JS frontend:** zero bloated bundles, instant DOM updates, and complete control over layout, CSS, and mobile ergonomics.
- **Offline-capable PWA:** a Service Worker + local caching let the app be installed on mobile/desktop home screens and stay usable offline, syncing cleanly once back online.

## 3. Real-world impact across both apps

1. **[Official Gazette Monitor](https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais):** searching publications and managing alerts became instant on the client with no full-page reruns, plus installable PWA convenience.
2. **[Personal Investments Platform](https://github.com/rezendepauloh/paulo-investimentos-pessoais):** portfolio consolidation, charts, and asset lookup now feel snappy and native while keeping local SQLite + Google Sheets sync behind a clean API.

## Takeaway

Streamlit is still awesome for rapid data exploration and internal prototypes. But when a project grows into a **daily-use tool that needs mobile fluidity, reusable APIs, and offline capability**, **FastAPI + Vanilla JS + PWA** gives you far better performance and control with minimal operational overhead.
