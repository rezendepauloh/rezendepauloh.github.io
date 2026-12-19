// ============================================================================
// ~/uses — Real Hardware, OS, Dotfiles + Interactive 60 FPS WebGL2 3D Setup
// ============================================================================

import { createWorkspaceShell } from './shell.js';
import { initSetup3D } from './setup3d.js';

let sceneApi = null;

const SETUP_SPECS = {
  pc: {
    slug: 'pc-rig-hardware.spec',
    badge: 'PC RIG // POP!_OS 24.04 LTS',
    title: { pt: 'PC Rig Principal (Desktop)', en: 'Primary Desktop PC Rig' },
    summary: {
      pt: 'Workstation principal à direita da mesa rodando Pop!_OS 24.04 LTS (COSMIC / Wayland) e ambiente híbrido Windows 11 + Docker + WinApps.',
      en: 'Primary desktop workstation on the right side of the desk running Pop!_OS 24.04 LTS (COSMIC / Wayland) plus hybrid Windows 11 + Docker + WinApps.'
    },
    specs: {
      pt: [
        ['Processador (CPU)', 'Intel Core i5-13400F (13ª Gen · 10C / 16T)'],
        ['Placa de Vídeo (GPU)', 'NVIDIA GeForce RTX 4070 SUPER (12 GB GDDR6X)'],
        ['Placa-Mãe', 'ASUS TUF GAMING B760M-PLUS WIFI II (AURA / OpenRGB)'],
        ['Memória RAM', '32 GB RAM + 16 GB ZRAM (zstd · vm.swappiness=10)'],
        ['Armazenamento NVMe', '2× 1 TB Kingston NVMe (SNV3S1000G + SNV2S1000G)'],
        ['Armazenamento Extra', '1 TB WD + 750 GB WD Black (SATA)'],
        ['Sistema Operacional', 'Pop!_OS 24.04 LTS · COSMIC Desktop (Wayland)']
      ],
      en: [
        ['Processor (CPU)', 'Intel Core i5-13400F (13th Gen · 10C / 16T)'],
        ['Graphics (GPU)', 'NVIDIA GeForce RTX 4070 SUPER (12 GB GDDR6X)'],
        ['Motherboard', 'ASUS TUF GAMING B760M-PLUS WIFI II (AURA / OpenRGB)'],
        ['Memory (RAM)', '32 GB RAM + 16 GB ZRAM (zstd · vm.swappiness=10)'],
        ['NVMe Storage', '2× 1 TB Kingston NVMe (SNV3S1000G + SNV2S1000G)'],
        ['Secondary Storage', '1 TB WD + 750 GB WD Black (SATA)'],
        ['Operating System', 'Pop!_OS 24.04 LTS · COSMIC Desktop (Wayland)']
      ]
    },
    link: { href: 'https://github.com/rezendepauloh/popos-workstation-setup', label: 'popos-workstation-setup ↗' }
  },
  ultrawide: {
    slug: 'display-ultrawide-c920.spec',
    badge: 'DISPLAY 21:9 + WEBCAM',
    title: { pt: 'Monitor Ultrawide 3440×1440 + Webcam C920', en: '3440×1440 Ultrawide Monitor + C920 Webcam' },
    summary: {
      pt: 'Monitor principal ultrawide 21:9 conectado via DisplayPort com tiling nativo do COSMIC, Kando Radial Menu e Webcam Logitech C920 PRO HD no topo.',
      en: 'Primary 21:9 ultrawide monitor over DisplayPort with native COSMIC tiling, Kando Radial Menu, and a Logitech C920 PRO HD Webcam mounted on top.'
    },
    specs: {
      pt: [
        ['Resolução', '3440 × 1440 (UWQHD · 21:9 · DisplayPort)'],
        ['Window Manager', 'Pop!_OS COSMIC Tiling (Wayland)'],
        ['Webcam', 'Logitech C920 PRO HD (Full HD 1080p)'],
        ['Menu Radial', 'Kando (ativado sob o ponteiro via botão do mouse)']
      ],
      en: [
        ['Resolution', '3440 × 1440 (UWQHD · 21:9 · DisplayPort)'],
        ['Window Manager', 'Pop!_OS COSMIC Tiling (Wayland)'],
        ['Webcam', 'Logitech C920 PRO HD (Full HD 1080p)'],
        ['Radial Menu', 'Kando (triggered under cursor via mouse button)']
      ]
    }
  },
  tv: {
    slug: 'overhead-smart-tv.spec',
    badge: 'OVERHEAD TV // STREAMING',
    title: { pt: 'TV Superior (Acima do Monitor)', en: 'Overhead Smart TV' },
    summary: {
      pt: 'Smart TV montada acima do monitor ultrawide, integrada ao ecossistema de casa conectada com Sunshine / Moonlight (auto-switch 21:9 ↔ 16:9) e controle via rede LAN.',
      en: 'Smart TV mounted above the ultrawide monitor, integrated with Sunshine / Moonlight low-latency streaming (auto 21:9 ↔ 16:9 switching) and LAN remote control.'
    },
    specs: {
      pt: [
        ['Montagem', 'Suporte elevado acima do Ultrawide'],
        ['Game & Desktop Stream', 'Sunshine Host + Moonlight Tizen (baixa latência)'],
        ['Automação LAN', 'Controle Tizen/ADB & Wake-on-LAN via scripts Python']
      ],
      en: [
        ['Mount', 'Wall-mounted above the Ultrawide'],
        ['Game & Desktop Stream', 'Sunshine Host + Moonlight Tizen (low latency)'],
        ['LAN Automation', 'Tizen/ADB remote control & Wake-on-LAN via Python']
      ]
    }
  },
  keyboard: {
    slug: 'redragon-horus-pro.spec',
    badge: 'PERIPHERAL // KEYBOARD',
    title: { pt: 'Redragon Horus Pro (Low-Profile Wireless)', en: 'Redragon Horus Pro (Low-Profile Wireless)' },
    summary: {
      pt: 'Teclado mecânico low-profile sem fio (2.4GHz / Bluetooth / USB-C) com teclado numérico, rolagem dedicada de volume, layout US-Intl com cedilha nativo, NumLock automático no boot (evdev/uinput) e Alt Codes no Wayland.',
      en: 'Low-profile wireless mechanical keyboard (2.4GHz / Bluetooth / USB-C) with numpad, dedicated volume roller, US-Intl layout with native cedilla, boot-time NumLock via evdev/uinput, and Wayland-native Alt Codes.'
    },
    specs: {
      pt: [
        ['Modelo', 'Redragon Horus Pro (Mecânico Low-Profile Full-Size)'],
        ['Conectividade', 'Tri-Mode Wireless 2.4GHz · Bluetooth · USB-C'],
        ['Layout & Wayland', 'US-Intl (ç nativo) + numpad:mac + Alt Codes'],
        ['Automação de Texto', 'Espanso Multiplataforma + CopyQ'],
        ['Atalhos Globais', 'COSMIC Tiling · Ctrl+K · Ctrl+B']
      ],
      en: [
        ['Model', 'Redragon Horus Pro (Full-Size Low-Profile Mechanical)'],
        ['Connectivity', 'Tri-Mode 2.4GHz Wireless · Bluetooth · USB-C'],
        ['Layout & Wayland', 'US-Intl + numpad:mac + Wayland Alt Codes'],
        ['Text Automation', 'Cross-platform Espanso + CopyQ'],
        ['Global Shortcuts', 'COSMIC Tiling · Ctrl+K · Ctrl+B']
      ]
    },
    link: { href: 'https://github.com/rezendepauloh/espanso-automacoes-sti', label: 'espanso-automacoes-sti ↗' }
  },
  headsets: {
    slug: 'dual-headset-stand.spec',
    badge: 'AUDIO // DUAL HEADSET STAND',
    title: { pt: 'Suporte Duplo: Logitech G733 + QCY H3S', en: 'Dual Headset Stand: Logitech G733 + QCY H3S' },
    summary: {
      pt: 'Suporte duplo na mesa abrigando meus dois headsets principais, integrados a um daemon próprio em Python (PipeWire + BlueZ + HID++ 2.0) que alterna o áudio automaticamente ao ligar ou desligar qualquer um deles.',
      en: 'Dual desk stand holding both of my daily headsets, integrated with a custom Python daemon (PipeWire + BlueZ + HID++ 2.0) that automatically migrates audio streams when either headset powers on or off.'
    },
    specs: {
      pt: [
        ['Headset 1 (Gaming / Calls)', 'Logitech G733 LIGHTSPEED Wireless (monitorado via HID++ 2.0)'],
        ['Headset 2 (ANC / Foco)', 'QCY H3S Bluetooth ANC (monitorado via BlueZ D-Bus)'],
        ['Comutação Automática', 'bt-audio-switcher.service (Python + PipeWire auto-migrate)'],
        ['Fallback de Áudio', 'Retorna automaticamente às caixas estéreo da mesa ao desligar']
      ],
      en: [
        ['Headset 1 (Gaming / Calls)', 'Logitech G733 LIGHTSPEED Wireless (monitored via HID++ 2.0)'],
        ['Headset 2 (ANC / Focus)', 'QCY H3S Bluetooth ANC (monitored via BlueZ D-Bus)'],
        ['Auto-Switch Daemon', 'bt-audio-switcher.service (Python + PipeWire auto-migrate)'],
        ['Audio Fallback', 'Automatically reverts streams to desk stereo speakers on power-off']
      ]
    },
    link: { href: 'https://github.com/rezendepauloh/popos-workstation-setup', label: 'popos-workstation-setup ↗' }
  },
  chair: {
    slug: 'xt-racer-chair.spec',
    badge: 'ERGONOMICS // GAMING CHAIR',
    title: { pt: 'Cadeira Gamer XT Racer', en: 'XT Racer Gaming Chair' },
    summary: {
      pt: 'Cadeira ergonômica estilo racing XT Racer projetada para longas maratonas de engenharia de software, infraestrutura, estudos em Ciências Contábeis e gaming.',
      en: 'XT Racer ergonomic racing-style gaming chair built for long software engineering sessions, infrastructure work, accounting studies, and gaming.'
    },
    specs: {
      pt: [
        ['Marca / Linha', 'XT Racer (Ergonômica Estilo Racing)'],
        ['Apoio Ergônomico', 'Encosto alto reclinável + almofada lombar + apoio cervical'],
        ['Estrutura & Base', 'Base estrela metálica com pistão hidráulico e rodízios reforçados'],
        ['Apoio de Braços', 'Apoios ajustáveis alinhados à altura da mesa']
      ],
      en: [
        ['Brand / Line', 'XT Racer (Ergonomic Racing Series)'],
        ['Ergonomic Support', 'High reclining backrest + lumbar pillow + headrest cushion'],
        ['Frame & Base', '5-star metal wheelbase with hydraulic lift & heavy-duty casters'],
        ['Armrests', 'Adjustable armrests aligned with desk height']
      ]
    }
  },
  mouse: {
    slug: 'logitech-g502x-ls.spec',
    badge: 'PERIPHERAL // MOUSE',
    title: { pt: 'Logitech G502 X LIGHTSPEED', en: 'Logitech G502 X LIGHTSPEED' },
    summary: {
      pt: 'Mouse gamer sem fio de 1000Hz com perfil flat e macros gravadas diretamente na memória interna (EEPROM) via libratbag / Piper.',
      en: '1000Hz wireless gaming mouse with flat acceleration profile and custom macros stored directly in onboard EEPROM via libratbag / Piper.'
    },
    specs: {
      pt: [
        ['Modelo', 'Logitech G502 X LIGHTSPEED (Wireless 1000Hz)'],
        ['Botões 3 & 5', 'Colar (Btn 3) e Copiar (Btn 5) na EEPROM'],
        ['Botão 4 (Polegar)', 'Ativa Kando Radial Menu (Ctrl+Shift+F10)'],
        ['Tilt Wheel (6 & 7)', 'Rolagem horizontal nativa em código e planilhas']
      ],
      en: [
        ['Model', 'Logitech G502 X LIGHTSPEED (Wireless 1000Hz)'],
        ['Buttons 3 & 5', 'Paste (Btn 3) & Copy (Btn 5) stored on EEPROM'],
        ['Thumb Button 4', 'Triggers Kando Radial Menu (Ctrl+Shift+F10)'],
        ['Tilt Wheel (6 & 7)', 'Native horizontal scroll for code & spreadsheets']
      ]
    }
  },
  server: {
    slug: 'blackview-mp100-pro-umbrelos.spec',
    badge: 'HOMELAB // BLACKVIEW MP100 PRO',
    title: { pt: 'Homelab Blackview MP100 Pro (UmbrelOS)', en: 'Blackview MP100 Pro Homelab (UmbrelOS)' },
    summary: {
      pt: 'Mini PC Blackview MP100 Pro em posição vertical à esquerda da mesa rodando UmbrelOS 24/7 com 3 HDs externos USB (3 TB úteis), transcodificação Intel Quick Sync, backup automatizado 3-2-1 e suíte idempotente umbrelos-scripts.',
      en: 'Vertical Blackview MP100 Pro Mini PC on the left side of the desk running UmbrelOS 24/7 with 3 external USB HDDs (3 TB usable), Intel Quick Sync hardware transcoding, automated 3-2-1 backup, and idempotent umbrelos-scripts.'
    },
    specs: {
      pt: [
        ['Hardware', 'Mini PC Blackview MP100 Pro (Posição Vertical)'],
        ['Processador & iGPU', 'Intel Core i5-12450H (8C / 12T · 4.4 GHz) + Intel Quick Sync'],
        ['RAM & Disco Interno', '16 GB DDR4 · 1 TB NVMe SSD M.2 (UmbrelOS, Docker, PostgreSQL)'],
        ['Armazenamento Externo', '3× 1 TB USB ext4 (Seagate Mídia · A-DATA Nuvem/Immich · Samsung Backups)'],
        ['Stack Self-Hosted', 'Jellyfin + Arr-Stack · Immich · Nextcloud · Home Assistant · AdGuard · Tailscale'],
        ['Backup & Operação', 'Regra 3-2-1 (rsync SSH → Pop!_OS) · Samba · Hub GUI em Rust (libcosmic)']
      ],
      en: [
        ['Hardware', 'Blackview MP100 Pro Mini PC (Vertical Stand)'],
        ['Processor & iGPU', 'Intel Core i5-12450H (8C / 12T · 4.4 GHz) + Intel Quick Sync'],
        ['RAM & Internal SSD', '16 GB DDR4 · 1 TB NVMe M.2 SSD (UmbrelOS, Docker, PostgreSQL)'],
        ['External Storage', '3× 1 TB USB ext4 (Seagate Media · A-DATA Cloud/Immich · Samsung Backups)'],
        ['Self-Hosted Stack', 'Jellyfin + Arr-Stack · Immich · Nextcloud · Home Assistant · AdGuard · Tailscale'],
        ['Backup & Ops', '3-2-1 Rule (SSH rsync → Pop!_OS) · Samba · Custom Rust GUI Hub (libcosmic)']
      ]
    },
    link: { href: 'https://github.com/rezendepauloh/umbrelos-scripts', label: 'umbrelos-scripts ↗' }
  },
  ups: {
    slug: 'svc-v1500-lcd-ups.spec',
    badge: 'POWER // UPS NOBREAK',
    title: { pt: 'Nobreak UPS SVC V-1500-LCD-EU', en: 'SVC V-1500-LCD-EU UPS Battery Backup' },
    summary: {
      pt: 'Nobreak de 1500VA / 900W posicionado sob a mesa, logo abaixo do Mini PC, protegendo o Homelab Blackview MP100 Pro e o PC Rig contra quedas de energia e surtos na rede elétrica.',
      en: '1500VA / 900W battery backup UPS positioned under the desk directly below the Mini PC, protecting both the Blackview MP100 Pro Homelab and primary PC Rig from outages and surges.'
    },
    specs: {
      pt: [
        ['Modelo', 'SVC V-1500-LCD-EU (110V)'],
        ['Capacidade', '1500 VA / 900 W'],
        ['Painel Frontal', 'Display LCD iluminado (tensão, carga e bateria)'],
        ['Comunicação', 'Porta USB para monitoramento e shutdown seguro'],
        ['Equipamentos Protegidos', 'Homelab Blackview MP100 Pro (UmbrelOS) + PC Rig']
      ],
      en: [
        ['Model', 'SVC V-1500-LCD-EU (110V)'],
        ['Capacity', '1500 VA / 900 W'],
        ['Front Panel', 'Backlit LCD display (voltage, load & battery level)'],
        ['Interface', 'USB port for power monitoring & graceful shutdown'],
        ['Protected Load', 'Blackview MP100 Pro Homelab (UmbrelOS) + Primary PC Rig']
      ]
    }
  },
  desk: {
    slug: 'workspace-desk-decor.spec',
    badge: 'WORKSPACE // DESK & LIGHTING',
    title: { pt: 'Mesa, Iluminação & Ecossistema de Áudio', en: 'Desk, Lighting & Audio Ecosystem' },
    summary: {
      pt: 'Bancada de trabalho com caixas estéreo de mesa, iluminação ambiente sincronizada (OpenRGB + ASUS AURA), lightbar no monitor e comutação inteligente para o suporte duplo de headsets.',
      en: 'Workstation desk equipped with stereo speakers, synced ambient lighting (OpenRGB + ASUS AURA), monitor lightbar, and automatic audio handoff to the dual headset stand.'
    },
    specs: {
      pt: [
        ['Áudio de Mesa', 'Par estéreo com fallback automático via bt-audio-switcher.service'],
        ['Headsets no Suporte', 'Logitech G733 Wireless + QCY H3S ANC (clique no suporte!)'],
        ['Iluminação', 'OpenRGB + ASUS AURA + Lightbar de monitor + LED ambiente'],
        ['Ergonomia', 'Cadeira Gamer XT Racer + Deskmat estendido']
      ],
      en: [
        ['Desk Audio', 'Stereo speaker pair with automatic fallback via bt-audio-switcher.service'],
        ['Headsets on Stand', 'Logitech G733 Wireless + QCY H3S ANC (click the stand!)'],
        ['Lighting', 'OpenRGB + ASUS AURA + Monitor Lightbar + Ambient LEDs'],
        ['Ergonomics', 'XT Racer Gaming Chair + Extended Deskmat']
      ]
    }
  }
};

const shell = createWorkspaceShell({
  nav: {
    pageId: 'uses',
    groupLabel: { pt: 'SETUP // /USES', en: 'SETUP // /USES' },
    sections: [
      { id: 'uses-3d', path: '3d-rig', label: { pt: 'Setup 3D (WebGL2)', en: '3D Setup (WebGL2)' } },
      { id: 'uses-os', path: 'sys_01', label: { pt: 'Hardware & OS', en: 'Hardware & OS' } },
      { id: 'uses-dev', path: 'dev_02', label: { pt: 'Stack & Código', en: 'Code Stack' } },
      { id: 'uses-ops', path: 'ops_03', label: { pt: 'Periféricos & CLI', en: 'Peripherals & CLI' } },
      { id: 'uses-ui', path: 'ui_04', label: { pt: 'Temas & Fontes', en: 'Themes & UI' } }
    ]
  },
  translations: {
    pt: {
      docTitle: 'Meu Setup (/uses) — Paulo Henrique Rezende | ~/uses',
      usesSideSub: 'Hardware, Setup & Dotfiles',
      usesBadge: 'INVENTÁRIO // /USES',
      usesKicker: 'USES.TECH // WORKSTATION SPECS',
      usesLoc: 'i5-13400F · RTX 4070 SUPER · Blackview MP100 Pro · Pop!_OS 24.04',
      usesTitlePrefix: 'Meu Setup',
      usesSubtitle: 'Hardware real, periféricos, cadeira XT Racer, sistemas operacionais, dotfiles e homelab Blackview MP100 Pro que uso diariamente para engenharia, automação e produtividade.',
      u3dTitle: 'Workstation 3D Interativa (WebGL2)',
      u3dSubtitle: 'Arraste para girar, use o scroll ou gesto de pinça para zoom e clique no PC Rig, Monitor Ultrawide, TV superior, Server MP100 Pro, Suporte Duplo de Headsets, Teclado Redragon Horus Pro, Mouse G502 X ou Cadeira XT Racer para ver as specs reais.',
      u3dCamAria: 'Controles de câmera 3D',
      u3dCamMonitors: 'Monitores',
      u3dCamHeadsets: 'Headsets',
      u3dTourBtn: '▶ Tour',
      u3dTourStopBtn: '■ Parar',
      u3dLightTheme: '💡 Tema',
      u3dLightRainbow: '🌈 RGB',
      u3dLightNeon: '⚡ Neon',
      u3dLightStudio: '☀ Studio',
      u3dShotSaved: '📷 Screenshot salvo (PNG)',
      u3dMaxBtn: '⛶ Maximizar',
      u3dMinBtn: '✕ Fechar',
      u3dHoverHint: 'Clique no PC Rig, Server, Headsets, Horus Pro, G502 X, XT Racer ou Telas',
      u3dInspectPrefix: 'Clique para inspecionar:',
      u3dFallback: 'WebGL2 indisponível neste navegador.',
      uOsTitle: 'Hardware Principal & Sistemas',
      uOsPop: 'Pop!_OS 24.04 LTS (COSMIC Wayland) em Intel i5-13400F, ASUS TUF B760M-PLUS WIFI II, RTX 4070 SUPER e 32 GB RAM + 2 TB Kingston NVMe.',
      uOsWin: 'Ambiente corporativo Windows 11, Active Directory, builds C#/.NET 8 e WinApps sob demanda.',
      uOsUmbrel: 'Mini PC Blackview MP100 Pro (i5-12450H / 16 GB RAM / 1 TB NVMe + 3× 1 TB USB) rodando UmbrelOS 24/7 com Jellyfin, Immich, Nextcloud e Home Assistant.',
      uDevTitle: 'Stack de Código & Frameworks',
      uDevPy: 'Automações, Streamlit, scikit-learn, daemons PipeWire/BlueZ e pipelines NLP.',
      uDevCs: 'Aplicações desktop corporativas rápidas para Windows 11 (WPF-UI Fluent Mica).',
      uDevRs: 'Hub GUI nativo em libcosmic e contribuições open source (WordCraft / PdfCraft).',
      uDevTs: 'React, Next.js e interfaces leves (HTML/CSS/JS vanilla + WebGL2).',
      uProdTitle: 'Periféricos, Áudio & Ergonomia',
      uProdEsp: 'Redragon Horus Pro (Low-Profile Wireless) + Logitech G502 X LIGHTSPEED (EEPROM + Kando Radial) + Espanso & CopyQ.',
      uProdSh: 'Suporte duplo com Logitech G733 Wireless + QCY H3S ANC (troca automática HID++ 2.0 / BlueZ) + Webcam C920 PRO HD.',
      uProdDock: 'Monitor Ultrawide 3440×1440 (21:9) + TV superior (Sunshine/Moonlight) + Cadeira Gamer XT Racer.',
      uAesTitle: 'Estética, Fontes & Temas',
      uAesTheme: 'Paleta Tokyo Night / Omarchy + OpenRGB / ASUS AURA (alternando com Hackerman, Catppuccin e Kanagawa).',
      uAesFonts: 'JetBrains Mono + Silkscreen para leitura limpa de código com detalhes 8-bit retrô.',
      uAesKeys: 'Fluxo 100% keyboard-first (COSMIC Tiling, Kando, Ctrl+K, Ctrl+B).'
    },
    en: {
      docTitle: 'My Setup (/uses) — Paulo Henrique Rezende | ~/uses',
      usesSideSub: 'Hardware, Setup & Dotfiles',
      usesBadge: 'INVENTORY // /USES',
      usesKicker: 'USES.TECH // WORKSTATION SPECS',
      usesLoc: 'i5-13400F · RTX 4070 SUPER · Blackview MP100 Pro · Pop!_OS 24.04',
      usesTitlePrefix: 'My Setup',
      usesSubtitle: 'Real hardware, peripherals, XT Racer chair, operating systems, dotfiles, and Blackview MP100 Pro homelab I rely on daily for engineering, automation, and productivity.',
      u3dTitle: 'Interactive 3D Workstation (WebGL2)',
      u3dSubtitle: 'Drag to orbit, scroll or pinch to zoom, and click the PC Rig, Ultrawide Monitor, Overhead TV, MP100 Pro Server, Dual Headset Stand, Redragon Horus Pro, G502 X Mouse, or XT Racer Chair to inspect real specs.',
      u3dCamAria: '3D camera presets',
      u3dCamMonitors: 'Monitors',
      u3dCamHeadsets: 'Headsets',
      u3dTourBtn: '▶ Tour',
      u3dTourStopBtn: '■ Stop',
      u3dLightTheme: '💡 Theme',
      u3dLightRainbow: '🌈 RGB',
      u3dLightNeon: '⚡ Neon',
      u3dLightStudio: '☀ Studio',
      u3dShotSaved: '📷 Screenshot saved (PNG)',
      u3dMaxBtn: '⛶ Maximize',
      u3dMinBtn: '✕ Close',
      u3dHoverHint: 'Click PC Rig, Server, Headsets, Horus Pro, G502 X, XT Racer, or Displays',
      u3dInspectPrefix: 'Click to inspect:',
      u3dFallback: 'WebGL2 is unavailable in this browser.',
      uOsTitle: 'Primary Hardware & Systems',
      uOsPop: 'Pop!_OS 24.04 LTS (COSMIC Wayland) on Intel i5-13400F, ASUS TUF B760M-PLUS WIFI II, RTX 4070 SUPER, 32 GB RAM & 2 TB Kingston NVMe.',
      uOsWin: 'Corporate Windows 11 environment, Active Directory, C#/.NET 8 builds, and on-demand WinApps.',
      uOsUmbrel: 'Blackview MP100 Pro Mini PC (i5-12450H / 16 GB RAM / 1 TB NVMe + 3× 1 TB USB) running UmbrelOS 24/7 with Jellyfin, Immich, Nextcloud & Home Assistant.',
      uDevTitle: 'Code Stack & Frameworks',
      uDevPy: 'Automations, Streamlit, scikit-learn, PipeWire/BlueZ daemons, and NLP pipelines.',
      uDevCs: 'Fast corporate Windows 11 desktop applications (WPF-UI Fluent Mica).',
      uDevRs: 'Native libcosmic GUI Hub and open-source contributions (WordCraft / PdfCraft).',
      uDevTs: 'React, Next.js, and lightweight dependency-free web UIs (+ WebGL2).',
      uProdTitle: 'Peripherals, Audio & Ergonomics',
      uProdEsp: 'Redragon Horus Pro (Low-Profile Wireless) + Logitech G502 X LIGHTSPEED (onboard EEPROM + Kando Radial) + Espanso & CopyQ.',
      uProdSh: 'Dual stand with Logitech G733 Wireless + QCY H3S ANC (HID++ 2.0 / BlueZ auto-switch) + Logitech C920 PRO HD Webcam.',
      uProdDock: '3440×1440 (21:9) Ultrawide Monitor + Overhead Smart TV (Sunshine/Moonlight) + XT Racer Gaming Chair.',
      uAesTitle: 'Aesthetics, Fonts & Themes',
      uAesTheme: 'Tokyo Night / Omarchy palette + OpenRGB / ASUS AURA (also switching with Hackerman, Catppuccin, and Kanagawa).',
      uAesFonts: 'JetBrains Mono + Silkscreen for crisp code readability paired with retro 8-bit accents.',
      uAesKeys: 'Keyboard-first workflow (COSMIC Tiling, Kando, Ctrl+K, Ctrl+B).'
    }
  },
  onThemeChange: () => {
    if (sceneApi) sceneApi.refreshTheme();
  }
});

// Wire 3D Scene + Spec Modal
const modal = document.getElementById('setup-spec-modal');
const modalSlug = document.getElementById('spec-modal-slug');
const modalBody = document.getElementById('spec-modal-body');
const hoverPill = document.getElementById('u3d-hover-label');
const orbitBtn = document.getElementById('cam-orbit-btn');
const camBtns = [...document.querySelectorAll('[data-cam-view]')];

function openSpecModal(id) {
  const item = SETUP_SPECS[id];
  if (!item || !modal || !modalBody) return;
  const lang = shell.getLang();
  shell.sfx.open();
  if (modalSlug) modalSlug.textContent = item.slug;

  const rowsHtml = item.specs[lang].map(([k, v]) => `
    <div class="tool-spec-row"><dt>${k}</dt><dd>${v}</dd></div>
  `).join('');

  const linkHtml = item.link
    ? `<div class="case-footer"><span class="project-repo-slug">github.com/rezendepauloh</span><a href="${item.link.href}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${item.link.label}</a></div>`
    : '';

  modalBody.innerHTML = `
    <div class="case-meta-row"><span class="project-cat">${item.badge}</span></div>
    <h2 id="spec-modal-title" class="case-title">${item.title[lang]}</h2>
    <p style="margin:0;color:var(--text-secondary)">${item.summary[lang]}</p>
    <dl class="tool-spec-list">${rowsHtml}</dl>
    ${linkHtml}
  `;
  modal.showModal();
}

modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

const tourBtn = document.getElementById('cam-tour-btn');
const lightBtn = document.getElementById('cam-light-btn');
const zoomInBtn = document.getElementById('u3d-zoom-in');
const zoomOutBtn = document.getElementById('u3d-zoom-out');
const resetBtn = document.getElementById('u3d-reset-btn');
const shotBtn = document.getElementById('u3d-shot-btn');

const TOUR_STOPS = [
  { view: 'room', pt: 'Visão Geral do Setup', en: 'Full Workstation Overview' },
  { view: 'monitors', pt: 'Ultrawide 21:9 + TV Superior', en: '21:9 Ultrawide + Overhead TV' },
  { view: 'pc', pt: 'PC Rig · i5-13400F + RTX 4070 SUPER', en: 'PC Rig · i5-13400F + RTX 4070 SUPER' },
  { view: 'server', pt: 'Homelab Blackview MP100 Pro (UmbrelOS)', en: 'Blackview MP100 Pro Homelab (UmbrelOS)' },
  { view: 'headsets', pt: 'Suporte Duplo · G733 + QCY H3S ANC', en: 'Dual Stand · G733 + QCY H3S ANC' },
  { view: 'desk', pt: 'Horus Pro + G502 X LIGHTSPEED', en: 'Horus Pro + G502 X LIGHTSPEED' }
];

let tourTimer = null;
let tourIndex = 0;

function setActiveCamBtn(viewName) {
  camBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.camView === viewName)));
}

function stopTour() {
  if (!tourTimer) return;
  clearInterval(tourTimer);
  tourTimer = null;
  if (tourBtn) {
    tourBtn.setAttribute('aria-pressed', 'false');
    tourBtn.textContent = shell.getDict().u3dTourBtn;
  }
  if (hoverPill) {
    hoverPill.textContent = shell.getDict().u3dHoverHint;
  }
}

function applyTourStop(idx) {
  if (!sceneApi) return;
  const stop = TOUR_STOPS[idx % TOUR_STOPS.length];
  sceneApi.setView(stop.view);
  setActiveCamBtn(stop.view);
  orbitBtn?.setAttribute('aria-pressed', 'false');
  if (hoverPill) {
    const lang = shell.getLang();
    hoverPill.textContent = `Tour ${idx + 1}/${TOUR_STOPS.length} · ${stop[lang]}`;
  }
}

function startTour() {
  if (!sceneApi) return;
  stopTour();
  tourIndex = 0;
  if (tourBtn) {
    tourBtn.setAttribute('aria-pressed', 'true');
    tourBtn.textContent = shell.getDict().u3dTourStopBtn;
  }
  applyTourStop(tourIndex);
  tourTimer = setInterval(() => {
    tourIndex = (tourIndex + 1) % TOUR_STOPS.length;
    applyTourStop(tourIndex);
  }, 4200);
}

sceneApi = initSetup3D({
  canvas: document.getElementById('setup-3d-canvas'),
  fpsEl: document.getElementById('u3d-fps'),
  fallbackEl: document.getElementById('u3d-fallback'),
  onSelectItem: openSpecModal,
  onUserInteract: () => {
    stopTour();
    orbitBtn?.setAttribute('aria-pressed', 'false');
  },
  onReset: () => {
    stopTour();
    setActiveCamBtn('room');
    orbitBtn?.setAttribute('aria-pressed', 'false');
    shell.sfx.click();
  },
  onHoverChange: (id) => {
    if (!hoverPill || tourTimer) return;
    const d = shell.getDict();
    const lang = shell.getLang();
    if (id && SETUP_SPECS[id]) {
      hoverPill.textContent = `${d.u3dInspectPrefix} ${SETUP_SPECS[id].title[lang]}`;
    } else {
      hoverPill.textContent = d.u3dHoverHint;
    }
  }
});

camBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!sceneApi) return;
    stopTour();
    sceneApi.setView(btn.dataset.camView);
    setActiveCamBtn(btn.dataset.camView);
    orbitBtn?.setAttribute('aria-pressed', 'false');
    shell.sfx.click();
  });
});

orbitBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  stopTour();
  const next = sceneApi.setOrbit(!sceneApi.isOrbiting());
  orbitBtn.setAttribute('aria-pressed', String(next));
  shell.sfx.click();
});

tourBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  if (tourTimer) {
    stopTour();
  } else {
    startTour();
  }
  shell.sfx.click();
});

const LIGHT_LABEL_KEYS = {
  theme: 'u3dLightTheme',
  rainbow: 'u3dLightRainbow',
  neon: 'u3dLightNeon',
  studio: 'u3dLightStudio'
};

lightBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  const mode = sceneApi.cycleLightMode();
  const d = shell.getDict();
  lightBtn.textContent = d[LIGHT_LABEL_KEYS[mode]] || d.u3dLightTheme;
  lightBtn.setAttribute('aria-pressed', String(mode !== 'theme'));
  shell.sfx.click();
});

zoomInBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  stopTour();
  sceneApi.zoomBy(-0.65);
  shell.sfx.click();
});

zoomOutBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  stopTour();
  sceneApi.zoomBy(0.65);
  shell.sfx.click();
});

resetBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  stopTour();
  sceneApi.resetView();
  setActiveCamBtn('room');
  orbitBtn?.setAttribute('aria-pressed', 'false');
  shell.sfx.click();
});

shotBtn?.addEventListener('click', () => {
  if (!sceneApi) return;
  const dataUrl = sceneApi.capturePng();
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `rezendepauloh-setup-3d-${Date.now()}.png`;
  a.click();
  shell.sfx.click();
  if (hoverPill) {
    const prev = hoverPill.textContent;
    hoverPill.textContent = shell.getDict().u3dShotSaved;
    setTimeout(() => {
      if (hoverPill.textContent === shell.getDict().u3dShotSaved) {
        hoverPill.textContent = tourTimer ? prev : shell.getDict().u3dHoverHint;
      }
    }, 2200);
  }
});

const u3dCard = document.getElementById('u3d-card');
const maxBtn = document.getElementById('cam-max-btn');
let isMaximized = false;

function syncMaxUI(active) {
  if (!u3dCard || !maxBtn) return;
  isMaximized = Boolean(active);
  u3dCard.classList.toggle('is-maximized', isMaximized);
  maxBtn.setAttribute('aria-pressed', String(isMaximized));
  const d = shell.getDict();
  maxBtn.textContent = isMaximized ? d.u3dMinBtn : d.u3dMaxBtn;
  document.body.style.overflow = isMaximized ? 'hidden' : '';
}

function setMaximized(next) {
  if (!u3dCard || !maxBtn) return;
  const want = Boolean(next);
  syncMaxUI(want);

  if (want) {
    if (u3dCard.requestFullscreen && document.fullscreenElement !== u3dCard) {
      u3dCard.requestFullscreen().catch(() => {});
    }
  } else if (document.fullscreenElement === u3dCard && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

document.addEventListener('fullscreenchange', () => {
  if (isMaximized && document.fullscreenElement !== u3dCard) {
    syncMaxUI(false);
  }
});

maxBtn?.addEventListener('click', () => {
  setMaximized(!isMaximized);
  shell.sfx.click();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isMaximized && !modal?.open) {
    setMaximized(false);
    shell.sfx.click();
  }
});
