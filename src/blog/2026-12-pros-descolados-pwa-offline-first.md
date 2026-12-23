---
title: Prós Descolados: PWA Offline-First para Estoque, Etiquetas QR & PDV no Celular
title_en: Pro's Descolados: Offline-First PWA for Mobile Inventory, QR Labels & POS
date: 2026-12-21
tags: [pwa, offline-first, react, typescript, sqlite, docker, varejo]
tags_en: [pwa, offline-first, react, typescript, sqlite, docker, retail]
summary: Como construí um PWA offline-first em React 19, IndexedDB (Dexie.js), SQLite WAL e Docker para minha mãe gerenciar estoque, imprimir etiquetas QR/CODE128 e vender pelo celular mesmo sem internet.
summary_en: How I built an offline-first PWA with React 19, IndexedDB (Dexie.js), SQLite WAL, and Docker to help my mom manage retail inventory, print QR/CODE128 labels, and run mobile POS checkout even without internet.
---

<!-- lang:pt -->
# Tecnologia feita para o comércio real — mesmo sem internet

O **[Prós Descolados](https://github.com/rezendepauloh/pros-descolados)** nasceu de uma necessidade muito próxima: criar uma ferramenta prática para a minha mãe controlar melhor o estoque e vender suas mercadorias (camisetas, action figures, acessórios geek e cultura pop) com agilidade, tanto na loja quanto em feiras e eventos onde o sinal de internet falha.

![Logo oficial do Prós Descolados](/src/blog/img/2026/12/logo-pros-descolados-wide.jpg)

## 1. Arquitetura Offline-First (IndexedDB + SQLite WAL)

Em uma feira ou balcão movimentado, o PDV não pode travar esperando resposta da nuvem. Por isso, o app foi desenhado como um **PWA** ***offline-first***:

- **Frontend (PWA):** **React 19 + TypeScript + Tailwind CSS v4**, com **Workbox Service Worker** para abrir instantaneamente sem rede.
- **Persistência local:** **IndexedDB (Dexie.js)** armazenando categorias, produtos, vendas e uma fila `outbox` de mutações pendentes.
- **Sincronização automática:** quando a conexão volta, o `syncEngine.ts` envia e recebe alterações de forma idempotente (`/api/sync/push` e `/api/sync/pull`) com um container **Docker** único (`node:24-slim`) rodando **Express 5 + SQLite nativo (`node:sqlite` em modo WAL)**.

## 2. Etiquetas QR Code & Código de Barras 100% no Navegador

Um dos maiores ganhos no dia a dia foi o estúdio de etiquetas:

- Geração **100% client-side e offline** de etiquetas com **QR Code + CODE128**.
- Seleção de cópias por produto (ou preenchimento automático com base no estoque atual).
- Grade de impressão via `@media print` pronta tanto para folhas adesivas A4 quanto para impressoras térmicas de etiquetas.

## 3. PDV Rápido no Celular & Gestão Completa

- **Scanner pela câmera (`html5-qrcode`):** lê a etiqueta do produto, adiciona ao carrinho com trava de estoque, aceita múltiplos meios de pagamento (`Pix`, `Dinheiro`, `Crédito`, `Débito`), dá baixa automática e gera **recibo em 1 toque para o WhatsApp**.
- **Dashboard & Estornos:** faturamento, lucro estimado, ticket médio, ranking de mais vendidos, alertas de estoque baixo com reposição rápida (`+5`) e estorno (`Estornar`) que devolve os itens ao estoque.
- **Perfis Gerente e Equipe (PIN Offline + RBAC):** login rápido por PIN de 4 dígitos com hash `SHA-256` offline, separando visão de custos/relatórios (Gerente) do fluxo de consulta e venda (Equipe).

<!-- lang:en -->
# Practical software built for real retail — even without internet

**[Pro's Descolados](https://github.com/rezendepauloh/pros-descolados)** started from a very personal goal: building a fast, reliable tool for my mom to better manage inventory and sell her merchandise (apparel, action figures, geek & pop-culture accessories) both in-store and at street fairs or conventions where internet signal is unreliable.

![Pro's Descolados official banner](/src/blog/img/2026/12/logo-pros-descolados-wide.jpg)

## 1. Offline-First Architecture (IndexedDB + SQLite WAL)

At a busy booth or counter, a POS cannot freeze waiting for the cloud. The app was architected as a true **offline-first PWA**:

- **Frontend (PWA):** **React 19 + TypeScript + Tailwind CSS v4**, precached via **Workbox Service Worker** for instant offline startup.
- **Local storage:** **IndexedDB (Dexie.js)** storing categories, products, sales, and a pending `outbox` queue.
- **Automatic sync:** once back online, `syncEngine.ts` runs idempotent push/pull sync (`/api/sync/push` & `/api/sync/pull`) against a single lean **Docker** container (`node:24-slim`) powered by **Express 5 + native SQLite (`node:sqlite` in WAL mode)**.

## 2. 100% Client-Side QR Code & Barcode Labels

One of the biggest day-to-day wins is the built-in label studio:

- **100% offline, client-side** generation of **QR Code + CODE128** stickers.
- Per-product copy selection (or auto-fill from current stock levels).
- Clean `@media print` layouts ready for A4 sticker sheets or thermal label printers.

## 3. Fast Mobile POS & Store Operations

- **Live camera scanner (`html5-qrcode`):** scans product labels straight into a stock-guarded cart, supports multiple payment methods (`Pix`, `Cash`, `Credit`, `Debit`), deducts inventory automatically, and shares **1-tap WhatsApp receipts**.
- **Analytics & Safe Refunds:** revenue, estimated profit, average ticket, top-selling products, low-stock alerts with 1-tap `+5` restock, and refunds that automatically restore deducted stock.
- **Manager & Staff Profiles (Offline PIN + RBAC):** touch-friendly 4-digit PIN login (offline `SHA-256` hash) separating cost/dashboard access (Manager) from inventory lookup and checkout (Staff).
