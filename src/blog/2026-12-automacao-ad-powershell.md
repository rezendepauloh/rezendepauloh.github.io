---
title: Automação de Active Directory e Provisionamento de Estações com PowerShell
title_en: Active Directory Automation and Workstation Provisioning with PowerShell
date: 2026-12-13
tags: [powershell, active-directory, automacao, windows]
tags_en: [powershell, active-directory, automation, windows]
summary: Como estruturar scripts idempotentes em PowerShell e interfaces .NET 8 para reduzir horas de configuração manual a poucos minutos.
summary_en: How to structure idempotent PowerShell scripts and .NET 8 interfaces to cut hours of manual workstation setup down to a few minutes.
---

<!-- lang:pt -->
# Por que automatizar o provisionamento?

Em ambientes corporativos e no setor público, preparar novas estações Windows 11 e manter políticas no **Active Directory** manualmente consome tempo precioso da equipe de TI e abre margem para inconsistências.

> Regra de ouro em infraestrutura: se uma rotina manual se repete mais de três vezes por semana, ela merece virar um script idempotente e auditável.

## Pilares da arquitetura

1. **Scripts idempotentes:** rodar o script duas vezes na mesma máquina não deve quebrar configurações existentes.
2. **Logs estruturados:** registrar cada etapa (ingresso no domínio, instalação de pacotes, mapeamento de permissões) facilita auditoria e troubleshooting.
3. **Interface amigável (.NET 8 / WPF-UI):** encapsular scripts PowerShell em um hub desktop nativo reduz drasticamente erros de digitação de operadores.

## Exemplo rápido de verificação no AD

```powershell
Get-ADComputer -Filter "OperatingSystem -like '*Windows 11*'" -Properties LastLogonDate |
  Select-Object Name, OperatingSystem, LastLogonDate |
  Sort-Object LastLogonDate -Descending
```

## Resultados práticos

- Padronização completa das estações entregues.
- Redução expressiva no tempo de bancada por máquina.
- Menos chamados recorrentes por configuração faltante.

Confira implementações relacionadas no [GitHub (@rezendepauloh)](https://github.com/rezendepauloh).

<!-- lang:en -->
# Why automate workstation provisioning?

In enterprise and public-sector environments, manually preparing new Windows 11 workstations and maintaining **Active Directory** policies consumes valuable IT time and opens the door to configuration drift.

> Golden rule of infrastructure: if a manual routine repeats more than three times a week, it deserves to become an idempotent, auditable script.

## Architectural pillars

1. **Idempotent scripts:** running the script twice on the same machine must never break existing configurations.
2. **Structured logs:** recording each step (domain join, package installation, permission mapping) simplifies auditing and troubleshooting.
3. **Operator-friendly UI (.NET 8 / WPF-UI):** wrapping PowerShell scripts inside a native desktop hub drastically reduces typing mistakes by technicians.

## Quick Active Directory audit example

```powershell
Get-ADComputer -Filter "OperatingSystem -like '*Windows 11*'" -Properties LastLogonDate |
  Select-Object Name, OperatingSystem, LastLogonDate |
  Sort-Object LastLogonDate -Descending
```

## Practical results

- Full standardization across all delivered workstations.
- Significant reduction in bench preparation time per machine.
- Fewer recurring support tickets caused by missed settings.

Explore related implementations on [GitHub (@rezendepauloh)](https://github.com/rezendepauloh).
