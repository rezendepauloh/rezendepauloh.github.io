---
title: Workstation Linux Híbrida com Pop!_OS COSMIC, Wayland, Docker e WinApps
title_en: Hybrid Linux Workstation with Pop!_OS COSMIC, Wayland, Docker & WinApps
date: 2026-12-10
tags: [linux, popos, cosmic, docker, produtividade]
tags_en: [linux, popos, cosmic, docker, productivity]
summary: Notas práticas sobre como manter um ambiente Linux reprodutível para desenvolvimento e ainda rodar ferramentas corporativas Windows sob demanda.
summary_en: Practical notes on maintaining a reproducible Linux development workstation while still running corporate Windows apps on demand.
---

<!-- lang:pt -->
# O melhor dos dois mundos

Trabalhar com **Python, Rust, Docker e C#/.NET** no dia a dia exige um ambiente rápido, estável e fácil de reconstruir após uma formatação limpa.

## O que compõe minha estação

- **Pop!_OS COSMIC (Wayland):** tiling nativo de janelas em Rust (`libcosmic`) com excelente fluidez.
- **Docker:** bancos PostgreSQL, serviços de teste e ambientes isolados sem sujar o sistema base.
- **Espanso:** base unificada de snippets e automações funcionando tanto no Linux quanto no Windows 11.
- **WinApps:** integração transparente para rodar aplicações estritamente Windows quando necessário.

## Provisionamento reproduzível

Manter um repositório dedicado (`popos-workstation-setup`) garante que qualquer nova máquina fique pronta com poucos comandos:

```bash
git clone https://github.com/rezendepauloh/popos-workstation-setup.git
cd popos-workstation-setup
chmod +x setup.sh && ./setup.sh
```

---

Veja o repositório completo em [popos-workstation-setup](https://github.com/rezendepauloh/popos-workstation-setup).

<!-- lang:en -->
# The best of both worlds

Working daily with **Python, Rust, Docker, and C#/.NET** calls for a fast, reliable environment that can be rebuilt cleanly after a fresh OS install.

## What powers my workstation

- **Pop!_OS COSMIC (Wayland):** native Rust-based (`libcosmic`) window tiling with smooth performance.
- **Docker:** PostgreSQL instances, test services, and isolated stacks without polluting the host OS.
- **Espanso:** a unified snippets and text-expansion base shared seamlessly between Linux and Windows 11.
- **WinApps:** transparent integration to run Windows-only corporate tools whenever needed.

## Reproducible provisioning

Keeping a dedicated repository (`popos-workstation-setup`) ensures any fresh install is ready in just a few commands:

```bash
git clone https://github.com/rezendepauloh/popos-workstation-setup.git
cd popos-workstation-setup
chmod +x setup.sh && ./setup.sh
```

---

Check out the full repository at [popos-workstation-setup](https://github.com/rezendepauloh/popos-workstation-setup).
