---
title: Karteman: Arquitetura Local-First, Segurança Fail-Closed e IA Clínica
title_en: Karteman: Local-First Architecture, Fail-Closed Security & Clinical AI
date: 2026-12-13
tags: [arquitetura, local-first, python, seguranca, ia, case-study]
tags_en: [architecture, local-first, python, security, ai, case-study]
summary: Estudo de caso de um sistema privado de gestão clínica em Python + SQLite com 3 níveis de resiliência (Homelab, Hub Local e WebRTC P2P), RBAC Fail-Closed e OCR sanitário com Gemini.
summary_en: Architecture case study of a private clinical management system built with Python + SQLite featuring 3-tier resilience (Homelab, Local Hub & WebRTC P2P), Fail-Closed RBAC, and Gemini Multimodal OCR.
---

<!-- lang:pt -->
# Por que projetar um sistema clínico Local-First?

Em uma clínica real de biomedicina estética, ficar sem sistema porque a internet oscilou ou porque um serviço de nuvem caiu simplesmente não é uma opção. O **Karteman** nasceu com essa premissa: **operação ininterrupta, baixa latência na rede local e controle total dos dados**.

> Nota: O Karteman é um projeto privado em produção. Este artigo documenta apenas decisões de arquitetura, segurança e engenharia — sem expor código proprietário ou dados clínicos.

![Site público editorial do Karteman isolado na raiz (/), separado da aplicação clínica](/src/blog/img/2026/12/karteman-home.png)

## 1. Backend enxuto e independência de runtime

Em vez de carregar uma pilha pesada no servidor, o backend foi construído em **Python nativo** com HTTP multithreaded e banco relacional **SQLite3**, eliminando Node.js em produção. A infraestrutura complementar (WhatsApp via Evolution API v2, PostgreSQL 15 e Redis) roda 100% containerizada via **Docker**.

## 2. Três níveis de resiliência operacional

Para garantir continuidade mesmo em quedas de rede ou energia, o sistema opera em **3 camadas com sincronização LWW (Last-Write-Wins)**:

1. **Homelab Central:** servidor principal da clínica rodando 24/7 via Docker.
2. **Hub Local (Windows 11):** fallback imediato na rede Wi-Fi interna caso o servidor central fique indisponível.
3. **P2P Direto (WebRTC):** sincronização direta entre dispositivos na ausência total de servidor intermediário.

## 3. Segurança Fail-Closed & RBAC

Dados de prontuários e documentos exigem defesa em profundidade:

- **Fail-Closed na inicialização:** o backend recusa subir se segredos críticos estiverem ausentes ou fracos no `.env`, além de fazer bind padrão em `127.0.0.1`.
- **Autenticação robusta:** hashing `PBKDF2-HMAC-SHA256` (100k iterações) com salt de 16 bytes, sessões `HMAC-SHA256` em cookies `HttpOnly; SameSite=Lax`, rate limiting (`429`) e validação CSRF/Origin/Host.
- **Separação estrita de perfis (RBAC):** permissões isoladas entre `admin`, `biomedica` e `recepcao`.
- **Isolamento de superfície:** o site público editorial (`/`) e o blog SEO ficam totalmente isolados da aplicação clínica (`/sistema/login`).

![Tela de autenticação isolada do sistema clínico (/sistema/login) com RBAC e segurança Fail-Closed](/src/blog/img/2026/12/karteman-login.png)

## 4. IA aplicada e UX pensada para tablet

- **Rastreabilidade Sanitária (ANVISA):** OCR multimodal com **Google Gemini** que lê fotos de etiquetas de produtos e extrai automaticamente lote, validade e registro.
- **Emissão Documental & Face Chart:** contratos, TCLEs e prontuários com **Face Chart vetorial de 21 zonas faciais** e assinatura touch com *palm-rejection* para iPads e tablets.

## 5. Pipeline de build próprio (-79,2% de tráfego)

Um script dedicado (`scripts/build.py`) resolve partials HTML, empacota e minifica bundles, aplica cache-busting automático e gera compressão Gzip — reduzindo o tráfego de rede em **79,2%** nas cargas de produção.

<!-- lang:en -->
# Why design a Local-First clinical system?

In a real aesthetic biomedicine clinic, losing access to patient records or consent forms because the internet hiccuped is simply not an option. **Karteman** was architected around one core requirement: **uninterrupted local operation, low latency, and full data ownership**.

> Note: Karteman is a private production project. This case study focuses strictly on architecture, security, and engineering trade-offs — without exposing proprietary code or clinical data.

![Karteman public editorial website served at root (/), fully decoupled from the clinical app](/src/blog/img/2026/12/karteman-home.png)

## 1. Lean backend & runtime independence

Instead of running a heavy server stack, the core backend is built in **native Python** with multithreaded HTTP and **SQLite3** relational persistence — zero Node.js in production. Supporting services (WhatsApp automation via Evolution API v2, PostgreSQL 15, and Redis) run 100% containerized with **Docker**.

## 2. Three-tier operational resilience

To keep the clinic running through network or power disruptions, Karteman uses **3 fallback layers with LWW (Last-Write-Wins) batch sync**:

1. **Central Homelab:** primary 24/7 Docker server.
2. **Local Hub (Windows 11):** instant local Wi-Fi fallback if the central server goes offline.
3. **Direct P2P (WebRTC):** peer-to-peer device synchronization when no central hub is reachable.

## 3. Fail-Closed Security & RBAC

Clinical records demand defense in depth:

- **Fail-Closed startup:** the backend refuses to boot if critical secrets are missing or weak in `.env`, and defaults to binding on `127.0.0.1`.
- **Hardened authentication:** `PBKDF2-HMAC-SHA256` (100k rounds) with 16-byte salts, `HMAC-SHA256` sessions in `HttpOnly; SameSite=Lax` cookies, brute-force rate limiting (`429`), and CSRF/Origin/Host validation.
- **Strict Role-Based Access Control (RBAC):** isolated scopes for `admin`, `biomedica`, and `recepcao`.
- **Surface isolation:** the public editorial website (`/`) and SEO blog are completely decoupled from the clinical app (`/sistema/login`).

![Isolated clinical system login screen (/sistema/login) protected by RBAC and Fail-Closed security](/src/blog/img/2026/12/karteman-login.png)

## 4. Applied AI & tablet-first clinical UX

- **Regulatory Traceability (ANVISA):** multimodal OCR powered by **Google Gemini** extracts batch number, expiration date, and registration directly from product label photos.
- **Document Engine & Face Chart:** continuous-sheet contracts, consent forms, and records featuring a **21-zone vector Face Chart** and touch signature with palm rejection for tablets/iPads.

## 5. Custom build pipeline (-79.2% payload)

A custom Python build script (`scripts/build.py`) resolves HTML partials, creates minified bundles with automatic cache-busting, and pre-compresses assets with Gzip — cutting production network traffic by **79.2%**.
