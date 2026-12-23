---
title: Como Escalei o Zero Fill de HDs em 8× com ShredOS e PowerShell no MPMS
title_en: Scaling Hard Drive Zero Fill 8× with ShredOS and PowerShell at MPMS
date: 2026-12-23
tags: [shredos, powershell, seguranca, infraestrutura, automacao, mpms]
tags_en: [shredos, powershell, security, infrastructure, automation, mpms]
summary: Como substituí o gargalo de um único Tableau TX1 por 8 pen drives com ShredOS e um script PowerShell automatizado, sanitizando até 24 HDs simultaneamente com laudos em PDF.
summary_en: How I replaced the bottleneck of a single borrowed Tableau TX1 with 8 ShredOS USB drives and an automated PowerShell script, wiping up to 24 drives in parallel with PDF audit reports.
---

<!-- lang:pt -->
# O problema: doar máquinas sem vazar dados sigilosos

Nos processos de desfazimento e doação de computadores antigos no **Ministério Público do Estado de Mato Grosso do Sul (MPMS)**, uma exigência é inegociável: **nenhum disco pode sair do órgão com dados residuais**.

O desafio? Nunca tivemos uma ferramenta dedicada e escalável para isso. O máximo disponível — e ainda assim **emprestado de outro setor**, com uma série de regras para retirada e uso — era um [Tableau TX1 Forensic Imager (PDF oficial OpenText)](https://www.opentext.com/assets/documents/en-US/pdf/opentext-po-tableau-tx1-en.pdf). Apesar de excelente para perícia, ele tinha um gargalo óbvio para volume de doação: **só limpava 3 HDs por vez**.

Foi aí que fui pesquisar uma alternativa open source, auditável e independente de hardware caro — e encontrei o [ShredOS](https://github.com/PartialVolume/shredos.x86_64) ([shredos.com](https://shredos.com/)).

## A solução: 8 pen drives, 8 máquinas, 24 HDs em paralelo

A ideia é simples e absurdamente eficiente: em vez de depender de um único equipamento forense, usei as próprias máquinas separadas para doação como estação de sanitização.

- **8 pen drives** com a mesma imagem do ShredOS (clonados a partir de uma matriz com boot **UEFI** e **Legacy BIOS**);
- **3 portas SATA** conectadas por máquina;
- Até **24 HDs sendo zerados simultaneamente** — um salto de **8× na capacidade** comparado ao Tableau TX1 sozinho.

![Bancada em operação com múltiplas máquinas de doação rodando ShredOS em paralelo, cada uma higienizando até 3 HDs SATA ao mesmo tempo](/src/blog/img/2026/12/bancada_realizando_zero_fill.jpg)

![Um dos 8 pen drives SanDisk preparados com a imagem bootável do ShredOS (UEFI e Legacy) e os scripts de organização automática](/src/blog/img/2026/12/pen_drive_com_schredos.jpg)

### Configuração de boot automático (Autonuke)

Nos arquivos `EFI/BOOT/grub.cfg` e `boot/grub/grub.cfg`, o ShredOS já sobe pronto para trabalhar sem exigir interação manual:

```bash
linux /boot/bzImage console=tty3 loglevel=3 shredos_exclude_boot_disc="yes" nwipe_options="--autonuke --method=prng --verify=last --autopoweroff"
```

1. **`shredos_exclude_boot_disc="yes"`**: protege o pen drive para que nunca seja apagado por engano.
2. **`--method=prng`**: sobrescreve todo o disco com stream pseudoaleatório de alta performance.
3. **`--verify=last`**: valida ao final que os blocos foram gravados corretamente.
4. **`--autopoweroff`**: desliga a máquina automaticamente ao concluir, servindo como sinal visual imediato na bancada.
5. **Laudos automáticos**: o `nwipe` gera relatórios individuais em **PDF**, relatório de sistema, `nwipe_log_*.txt` e `dmesg_*.txt` diretamente na raiz do pen drive.

![Exemplo de lote concluído com 100% de sucesso: três HDs WD Blue de 500 GB marcados como Zero Fill Feito](/src/blog/img/2026/12/zero_fill_funcionou.jpg)

![Exemplo de lote com falha: dois discos zerados corretamente e o terceiro identificado como defeituoso](/src/blog/img/2026/12/uma_falha_zero_fill.jpg)

## Automação pós-processo: dois cliques para organizar tudo

Depois que o Zero Fill termina, o único trabalho manual era plugar o pen drive no Windows e separar logs, PDFs e relatórios de hardware por máquina e data. Para eliminar esse atrito (e permitir que qualquer pessoa da equipe execute sem errar), coloquei **dois arquivos dentro de cada pen drive**:

- `executar_organizador.cmd` — atalho de duplo clique que chama o PowerShell com `-ExecutionPolicy Bypass`.
- `organizar_logs_shredos.ps1` — script que faz toda a leitura, validação, organização em pastas e geração de resumo.

![Raiz do pen drive ShredOS no TExplorer (github.com/Textic/TExplorer) antes da execução do script, com logs e PDFs soltos](/src/blog/img/2026/12/diretorio_pen_drive_antes_script.png)

O que o script faz automaticamente:

1. **Detecta o pen drive** automaticamente (inclusive quando executado de dentro da própria unidade).
2. **Corrige relógio de BIOS resetado**: máquinas antigas costumam vir com bateria CMOS morta (registrando datas como `2004`). Se o ano do log for anterior a `2025`, o script usa a data/hora real do Windows e preserva o aviso da data original.
3. **Evita colisões de pasta**: adiciona um hash curto (4 caracteres SHA-256) do log e cria a estrutura `Relatorios\<Ano>\<MM - Mês>\<Modelo>_<Serial>_<Data>_<Hash>`.
4. **Analisa o `dmesg_*.txt`**: se uma máquina esperada (como `HP ProDesk 600 G1`, configurada para 3 HDs) tiver menos discos detectados, o script alerta e aponta pistas SATA (`COMRESET failed`, `SATA link down`).
5. **Gera uma tabela colorida e salva `RESUMO_ZERO_FILL.txt`** dentro da pasta final da máquina.

![Saída real do script (caminhos internos ofuscados) exibindo os três cenários: HD MORREU, ZERADO COM SUCESSO e ZERADO COM AVISOS](/src/blog/img/2026/12/script_tres_coisas_que_podem_acontecer.png)

![Raiz do pen drive ShredOS no TExplorer (github.com/Textic/TExplorer) após o script rodar, limpa para o próximo ciclo](/src/blog/img/2026/12/diretorio_pen_drive_depois_script.png)

### Exemplo real de `RESUMO_ZERO_FILL.txt`

```text
========================================================
RESUMO ZERO FILL - SHREDOS
========================================================
Serial  : BRJ535X9GB
Data    : 2026-12-10_14h14 (BIOS desconfigurada: 2004-01-06_00h01)
HDs     : 3 HD(s) detectado(s)

+-----+------------------+---------------+---------+--------------------+----------+---------+
| Dev | Modelo do HD     | Serial Number | Tam.    | Status / Aviso     | Tempo    | Vel.    |
+-----+------------------+---------------+---------+--------------------+----------+---------+
| sda | TOSHIBA MQ02ABD1 | 872OTP17T     | 1000 GB | ZERADO COM SUCESSO | 09:51:49 | 84 MB/s |
| sdb | TOSHIBA MQ02ABD1 | 872OTP3KT     | 1000 GB | ZERADO COM SUCESSO | 09:54:33 | 84 MB/s |
| sdc | TOSHIBA MQ02ABD1 | 778NTH59T     | 1000 GB | ZERADO COM SUCESSO | 09:12:39 | 90 MB/s |
+-----+------------------+---------------+---------+--------------------+----------+---------+
```

## O valor do software livre no setor público brasileiro

Esse projeto é um ótimo exemplo de como **instituições públicas no Brasil** podem ganhar muito ao adotar ferramentas gratuitas e de código aberto:

- **Economia de recursos públicos:** nenhum licenciamento recorrente ou compra de múltiplos equipamentos forenses dedicados — apenas pen drives comuns e as próprias máquinas em desfazimento.
- **Auditabilidade e transparência:** código aberto pode ser inspecionado pela própria equipe de TI e de segurança da informação, além de gerar laudos completos em PDF para prestação de contas.
- **Independência e autonomia (sem vendor lock-in):** em vez de ficar preso às limitações de uma ferramenta proprietária fechada, é possível adaptar o boot e integrar automações próprias em PowerShell conforme a rotina real do órgão.
- **Escala e eficiência iguais ou superiores:** na prática, um fluxo bem orquestrado com open source entregou **8× mais vazão** do que a ferramenta comercial disponível.

## Conclusão

Com software livre ([ShredOS](https://github.com/PartialVolume/shredos.x86_64)), alguns pen drives e uma automação bem feita em PowerShell, foi possível transformar um processo limitado e dependente de empréstimo em uma **linha de sanitização paralela, auditável e à prova de erro humano**.

Menos dependência de equipamento forense caro, mais segurança para a instituição e laudos organizados em segundos com dois cliques.

<!-- lang:en -->
# The problem: donating legacy PCs without leaking sensitive data

When decommissioning and donating old computers at the **Public Prosecutor's Office of Mato Grosso do Sul (MPMS)**, one requirement is non-negotiable: **no hard drive may leave the institution with residual data**.

The challenge? We never had a dedicated, scalable tool for the job. The best option available — and still **borrowed from another department**, with strict checkout rules — was a [Tableau TX1 Forensic Imager (OpenText official PDF)](https://www.opentext.com/assets/documents/en-US/pdf/opentext-po-tableau-tx1-en.pdf). Great for forensics, but a huge bottleneck for donation volume: **it could only wipe 3 drives at a time**.

That pushed me to research an open-source, auditable alternative that didn't depend on expensive hardware — and I found [ShredOS](https://github.com/PartialVolume/shredos.x86_64) ([shredos.com](https://shredos.com/)).

## The solution: 8 USB drives, 8 machines, 24 drives in parallel

The idea is simple and wildly efficient: instead of relying on a single forensic unit, use the donation machines themselves as wiping stations.

- **8 USB drives** flashed with the same ShredOS image (supporting both **UEFI** and **Legacy BIOS**);
- **3 SATA ports** connected per machine;
- Up to **24 drives wiped simultaneously** — an **8× throughput jump** over a single Tableau TX1.

![Bench in action with multiple donation machines running ShredOS in parallel, each wiping up to 3 SATA drives simultaneously](/src/blog/img/2026/12/bancada_realizando_zero_fill.jpg)

![One of the 8 SanDisk USB drives flashed with the bootable ShredOS image (UEFI & Legacy) and the automatic log organizer scripts](/src/blog/img/2026/12/pen_drive_com_schredos.jpg)

### Automated boot configuration (Autonuke)

In both `EFI/BOOT/grub.cfg` and `boot/grub/grub.cfg`, ShredOS boots straight into wiping mode with no manual prompts:

```bash
linux /boot/bzImage console=tty3 loglevel=3 shredos_exclude_boot_disc="yes" nwipe_options="--autonuke --method=prng --verify=last --autopoweroff"
```

1. **`shredos_exclude_boot_disc="yes"`**: protects the USB stick so it is never accidentally wiped.
2. **`--method=prng`**: overwrites the entire disk using a high-throughput PRNG stream.
3. **`--verify=last`**: verifies the final pass completed cleanly.
4. **`--autopoweroff`**: automatically powers off the machine when done, giving an instant visual cue on the bench.
5. **Automatic audit reports**: `nwipe` writes individual **PDF** reports, system hardware PDFs, `nwipe_log_*.txt`, and `dmesg_*.txt` directly to the USB root.

![Sample batch completed with 100% success: three 500 GB WD Blue drives labeled Zero Fill Done](/src/blog/img/2026/12/zero_fill_funcionou.jpg)

![Sample batch with a failure: two drives wiped cleanly while the third was flagged as defective](/src/blog/img/2026/12/uma_falha_zero_fill.jpg)

## Post-process automation: two clicks to organize everything

Once wiping finishes, the only remaining chore was plugging the USB drive into Windows and sorting logs, PDFs, and hardware reports by machine and date. To eliminate friction, I placed **two files inside every USB drive**:

- `executar_organizador.cmd` — double-click launcher that invokes PowerShell with `-ExecutionPolicy Bypass`.
- `organizar_logs_shredos.ps1` — parses metadata, validates results, organizes folders, and generates a summary report.

![ShredOS USB root in TExplorer (github.com/Textic/TExplorer) before running the organizer script, with loose logs and PDFs](/src/blog/img/2026/12/diretorio_pen_drive_antes_script.png)

What the script handles automatically:

1. **Auto-detects the USB drive** (even when launched directly from inside it).
2. **Handles dead CMOS clocks**: legacy machines often log dates like `2004`. When the log year is earlier than `2025`, the script falls back to the current Windows timestamp while preserving the warning.
3. **Prevents folder collisions**: appends a 4-character SHA-256 hash of the log and writes to `Relatorios\<Year>\<MM - Month>\<Model>_<Serial>_<Date>_<Hash>`.
4. **Parses `dmesg_*.txt`**: if a mapped machine model (such as `HP ProDesk 600 G1`, expected to have 3 drives) reports fewer disks, it flags the missing slot and surfaces SATA errors (`COMRESET failed`, `SATA link down`).
5. **Prints a color-coded table and writes `RESUMO_ZERO_FILL.txt`** inside the destination folder.

![Actual script output (internal paths blurred) displaying all three verdicts: failed drive, wiped cleanly, and wiped with HPA/SG_IO warning](/src/blog/img/2026/12/script_tres_coisas_que_podem_acontecer.png)

![ShredOS USB root in TExplorer (github.com/Textic/TExplorer) after running the organizer script, clean for the next batch](/src/blog/img/2026/12/diretorio_pen_drive_depois_script.png)

### Real `RESUMO_ZERO_FILL.txt` sample

```text
========================================================
RESUMO ZERO FILL - SHREDOS
========================================================
Serial  : BRJ535X9GB
Data    : 2026-12-10_14h14 (BIOS desconfigurada: 2004-01-06_00h01)
HDs     : 3 HD(s) detectado(s)

+-----+------------------+---------------+---------+--------------------+----------+---------+
| Dev | Modelo do HD     | Serial Number | Tam.    | Status / Aviso     | Tempo    | Vel.    |
+-----+------------------+---------------+---------+--------------------+----------+---------+
| sda | TOSHIBA MQ02ABD1 | 872OTP17T     | 1000 GB | ZERADO COM SUCESSO | 09:51:49 | 84 MB/s |
| sdb | TOSHIBA MQ02ABD1 | 872OTP3KT     | 1000 GB | ZERADO COM SUCESSO | 09:54:33 | 84 MB/s |
| sdc | TOSHIBA MQ02ABD1 | 778NTH59T     | 1000 GB | ZERADO COM SUCESSO | 09:12:39 | 90 MB/s |
+-----+------------------+---------------+---------+--------------------+----------+---------+
```

## The value of open source in Brazil's public sector

This project is a clear example of how **public institutions in Brazil** benefit hugely from adopting free and open-source software:

- **Cost savings for taxpayers:** no recurring licenses or purchases of multiple dedicated forensic units — just commodity USB drives and the decommissioned machines themselves.
- **Auditability and transparency:** open-source code can be inspected by internal IT and security teams, while producing complete PDF audit reports for compliance.
- **No vendor lock-in:** instead of being constrained by closed commercial hardware, teams can customize boot flags and integrate their own PowerShell automations to match real-world workflows.
- **Equal or superior scale and efficiency:** in practice, a well-orchestrated open-source pipeline delivered **8× higher throughput** than the available commercial device.

## Conclusion

With open-source software ([ShredOS](https://github.com/PartialVolume/shredos.x86_64)), a handful of USB sticks, and a solid PowerShell script, I turned a bottlenecked, borrowed-hardware workflow into a **parallel, auditable, mistake-proof wiping pipeline**.

Less reliance on costly forensic equipment, stronger institutional data protection, and organized audit reports in seconds with two clicks.
