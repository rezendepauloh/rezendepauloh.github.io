// ============================================================================
// Paulo Henrique Rezende — Portfolio Interactive Engine (Omarchy × 8-bit)
// ============================================================================

const TRANSLATIONS = {
  pt: {
    docTitle: 'Paulo Henrique Rezende — Engenheiro de Software | Automação & Full-Stack',
    docDesc: 'Portfólio de Paulo Henrique Gonçalves Rezende — Engenheiro de Software, Especialista em Infraestrutura e Mestre em Computação Aplicada (UFMS).',
    skipToContent: 'Pular para o conteúdo principal',
    openMenuLabel: 'Abrir menu de navegação',
    closeMenuLabel: 'Fechar menu',
    navDrawerLabel: 'Menu de navegação',
    mobileNavLabel: 'Navegação mobile',
    primaryNavLabel: 'Navegação principal',
    sidebarAria: 'Painel lateral e navegação',
    toggleLangAria: 'Alternar idioma para inglês',
    openCmdAria: 'Abrir paleta de comandos (Ctrl+K)',
    closeCmdAria: 'Fechar paleta de comandos',
    selectLangAria: 'Selecionar idioma',
    selectThemeAria: 'Selecionar tema de cores',
    terminalCardAria: 'Resumo técnico em formato de terminal',
    filterProjectsAria: 'Filtrar projetos por categoria',

    sidebarRole: 'Eng. de Software • M.Sc.',
    availabilityShort: 'DISPONÍVEL P/ PROJETOS',
    cmdTriggerText: 'Menu rápido...',
    navIndexLabel: 'ÍNDICE // WORKSPACE',
    navHome: 'Início',
    navAbout: 'Sobre Mim',
    navServices: 'Especialidades',
    navProjects: 'Projetos',
    navStack: 'Stack Técnica',
    navExperience: 'Trajetória',
    navContact: 'Contato',
    langLabel: 'IDIOMA // LANG',
    themeLabel: 'TEMA // OMARCHY',

    heroBadge: '8-BIT // TERMINAL EDITION',
    heroLocation: 'Campo Grande, MS · Brasil',
    heroSubtitle: 'Engenheiro de Software, Especialista em Infraestrutura e Mestre em Computação Aplicada (UFMS). Transformo processos manuais e gargalos operacionais em sistemas rápidos, confiáveis e fáceis de usar.',
    ctaProjects: 'Ver Projetos →',
    ctaContact: 'Entrar em Contato',
    ctaCopyEmail: 'Copiar E-mail',

    specRoleKey: 'CARGO',
    specRoleVal: 'Engenheiro de Software & Especialista em Automação',
    specExpKey: 'EXPERIÊNCIA',
    specExpVal: '+13 anos em TI, infraestrutura crítica e sistemas em produção',
    specDegreeKey: 'FORMAÇÃO',
    specDegreeVal: 'Mestre em Computação Aplicada (UFMS) · Pós Redes (ESAB)',
    specStackKey: 'STACK CORE',
    specEnvKey: 'AMBIENTES',
    specStatusKey: 'STATUS',
    specStatusVal: '● Aberto a projetos sob medida e consultoria técnica',

    metricYears: 'Anos em TI & Engenharia',
    metricMaster: 'Computação Aplicada (UFMS)',
    metricOrgs: 'Instituições Críticas (MPMS, UFMS, TJMS, Enersul)',
    metricCross: 'Desktop Nativo, Web & Infra',

    aboutTitle: 'Sobre Mim',
    aboutLead: 'Sou <strong>Paulo Henrique Gonçalves Rezende</strong>, engenheiro de software, especialista em infraestrutura e <strong>Mestre em Computação Aplicada pela UFMS</strong>, com mais de 13 anos conectando a base sólida de redes e operações à engenharia de software moderna.',
    aboutBody: 'Meu trabalho nasce no mundo real: identificar gargalos repetitivos, fluxos manuais lentos e integrações frágeis — e substituí-los por ferramentas rápidas, observáveis e agradáveis de operar, tanto em ambientes Linux quanto Windows corporativo.',
    hl1Tag: '01 // SETOR PÚBLICO &amp; DATA CENTER',
    hl1: 'Trajetória consolidada em ambientes críticos: atuação no <strong>MPMS</strong>, <strong>UFMS</strong>, <strong>CGI/Enersul</strong> (Data Center) e <strong>TJMS</strong>.',
    hl2Tag: '02 // PESQUISA &amp; MACHINE LEARNING',
    hl2: 'Mestrado em Computação Aplicada (UFMS) com pesquisa em IoT e ML na <strong>Embrapa Gado de Corte</strong>, artigo publicado na <em>Brazilian Journal of Development</em> e apresentação na 71ª SBPC.',
    hl3Tag: '03 // CERTIFICAÇÕES &amp; BASE SÓLIDA',
    hl3: 'Pós-graduação em Redes de Computadores (ESAB), <strong>Microsoft Azure Fundamentals (AZ-900)</strong> e <strong>ITIL Foundations</strong>.',
    hl4Tag: '04 // ENTREGAS EM PRODUÇÃO',
    hl4: 'Automação de provisionamento e Active Directory (PowerShell) no MPMS, mapeamento de fibra óptica da UFMS (<code>fibras.ufms.br</code>) e automação de relatórios de backup em Data Center.',

    servicesTitle: 'Como Posso Ajudar Seu Projeto',
    servicesSubtitle: 'Engenharia pragmática ponta a ponta: da arquitetura ao deploy em produção.',
    svc1Title: 'Automação Corporativa & Produtividade',
    svc1Desc: 'Eliminação de tarefas repetitivas, classificação inteligente de chamados, integração de sistemas, bots de monitoramento (ex.: diários oficiais) e suítes de produtividade para Windows e Linux.',
    svc2Title: 'Aplicações Web & Dashboards de Dados',
    svc2Desc: 'Desenvolvimento de sistemas web completos, painéis analíticos e plataformas financeiras/operacionais com Python (Streamlit, Django), TypeScript / React / Next.js e bancos relacionais.',
    svc3Title: 'Software Desktop Nativo & Multiplataforma',
    svc3Desc: 'Ferramentas corporativas modernas e responsivas construídas com C# / .NET 8 (WPF-UI Fluent Mica) para Windows 11 e Rust (libcosmic) para Linux.',
    svc4Title: 'Machine Learning, NLP & Infraestrutura',
    svc4Desc: 'Modelos preditivos com scikit-learn, automações com processamento de linguagem natural, containerização com Docker e provisionamento automatizado de workstations e servidores.',

    projectsTitle: 'Projetos em Destaque',
    projectsSubtitle: 'Sistemas reais construídos para automação de TI, produtividade nativa, análise financeira e pesquisa aplicada.',
    filterAll: 'Todos (7)',
    filterAutomation: 'Automação',
    filterWebData: 'Web & Dados',
    filterDesktop: 'Desktop & Linux',
    filterML: 'ML & Pesquisa',
    repoLinkLabel: 'Ver no GitHub ↗',

    stackTitle: 'Stack Tecnológica',
    stackSubtitle: 'Ferramentas escolhidas pela confiabilidade, performance e facilidade de manutenção em produção.',
    stackLangsTitle: 'Linguagens',
    stackFrameworksTitle: 'Frameworks, Dados & UI',
    stackInfraTitle: 'Dados, Cloud & Infraestrutura',

    expTitle: 'Trajetória, Pesquisa & Credenciais',
    expSubtitle: 'Combinação prática de ambientes públicos de alta criticidade, Data Center e pesquisa acadêmica aplicada.',
    expWorkHeading: 'Atuação & Entregas',
    expEduHeading: 'Formação & Certificações',
    tlMpmsTitle: 'Ministério Público de MS — Automação & Engenharia de TI',
    tlMpmsDesc: 'Desenvolvimento de plataformas internas (Sistema Bancada STI, Ambientes Hub, suítes Espanso com NLP), automação de Active Directory e provisionamento de estações em escala via PowerShell, Python e .NET 8.',
    tlUfmsTitle: 'Universidade Federal de MS — Infraestrutura & Sistemas',
    tlUfmsDesc: 'Atuação em infraestrutura crítica e desenvolvimento do mapeamento da rede de fibra óptica institucional (<code>fibras.ufms.br</code>), além de pesquisa aplicada em computação.',
    tlCgiTitle: 'CGI / Enersul & TJMS — Operações e Confiabilidade',
    tlCgiDesc: 'Experiência em operação de Data Center e setor judiciário (TJMS), incluindo automação de relatórios de backup, rotinas de suporte especializado e continuidade de serviços.',
    credMasterType: 'MESTRADO',
    credMasterTitle: 'Mestre em Computação Aplicada — UFMS',
    credMasterDesc: 'Pesquisa em IoT e Machine Learning aplicada na Embrapa Gado de Corte. Artigo publicado na <em>Brazilian Journal of Development</em> e trabalho apresentado na 71ª SBPC.',
    credPostType: 'PÓS-GRADUAÇÃO',
    credPostTitle: 'Especialização em Redes de Computadores — ESAB',
    credPostDesc: 'Arquitetura de redes, segurança operacional, conectividade corporativa e alta disponibilidade.',
    credCertType: 'CERTIFICAÇÕES',
    credCertDesc: 'Governança de serviços de TI, boas práticas operacionais e fundamentos de arquitetura em nuvem.',

    contactTitle: 'Vamos Conversar?',
    contactSubtitle: 'Tem um processo que precisa ser automatizado, um sistema sob medida para tirar do papel ou busca um engenheiro versátil para o seu time?',
    contactEmailHint: 'Enviar e-mail direto →',
    contactLinkedinHint: 'Conectar profissionalmente ↗',
    contactGithubHint: 'Explorar repositórios ↗',
    contactXHint: 'Acompanhar atualizações ↗',
    contactAvailability: 'Disponível para projetos remotos, consultoria em automação e oportunidades estratégicas.',
    copyEmailLong: 'Copiar rezendepauloh@gmail.com',

    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS',
    footerStyle: 'Estética inspirada em Omarchy & terminais 8-bit',
    backToTop: '↑ Topo',

    cmdDialogTitle: 'Paleta de comandos',
    cmdPlaceholder: 'Ir para seção, trocar tema ou idioma...',
    cmdHintNav: 'navegar',
    cmdHintRun: 'executar',
    cmdHintClose: 'fechar',
    cmdEmpty: 'Nenhum comando encontrado.',
    cmdGroupNav: 'IR PARA',
    cmdGroupTheme: 'TEMA',
    cmdGroupAction: 'AÇÃO',

    toastCopied: 'E-mail copiado: rezendepauloh@gmail.com',
    toastLangSwitched: 'Idioma alterado para Português (BR)',
    toastThemeSwitched: 'Tema aplicado:',
    announceFilterCount: (n) => `Exibindo ${n} projetos`
  },

  en: {
    docTitle: 'Paulo Henrique Rezende — Software Engineer | Automation & Full-Stack',
    docDesc: 'Portfolio of Paulo Henrique Gonçalves Rezende — Software Engineer, Infrastructure Specialist, and M.Sc. in Applied Computing (UFMS). Enterprise automation, Full-Stack, Native Desktop & ML.',
    skipToContent: 'Skip to main content',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close menu',
    navDrawerLabel: 'Navigation menu',
    mobileNavLabel: 'Mobile navigation',
    primaryNavLabel: 'Primary navigation',
    sidebarAria: 'Sidebar and navigation',
    toggleLangAria: 'Switch language to Portuguese',
    openCmdAria: 'Open command palette (Ctrl+K)',
    closeCmdAria: 'Close command palette',
    selectLangAria: 'Select language',
    selectThemeAria: 'Select color theme',
    terminalCardAria: 'Technical overview in terminal format',
    filterProjectsAria: 'Filter projects by category',

    sidebarRole: 'Software Eng. • M.Sc.',
    availabilityShort: 'OPEN TO PROJECTS',
    cmdTriggerText: 'Quick menu...',
    navIndexLabel: 'INDEX // WORKSPACE',
    navHome: 'Home',
    navAbout: 'About Me',
    navServices: 'Services',
    navProjects: 'Projects',
    navStack: 'Tech Stack',
    navExperience: 'Experience',
    navContact: 'Contact',
    langLabel: 'LANGUAGE // LANG',
    themeLabel: 'THEME // OMARCHY',

    heroBadge: '8-BIT // TERMINAL EDITION',
    heroLocation: 'Campo Grande, MS · Brazil',
    heroSubtitle: 'Software Engineer, Infrastructure Specialist, and M.Sc. in Applied Computing (UFMS). I turn manual workflows and operational bottlenecks into fast, reliable, user-friendly software.',
    ctaProjects: 'Explore Projects →',
    ctaContact: 'Get in Touch',
    ctaCopyEmail: 'Copy Email',

    specRoleKey: 'ROLE',
    specRoleVal: 'Software Engineer & Enterprise Automation Specialist',
    specExpKey: 'EXPERIENCE',
    specExpVal: '13+ years across IT, critical infrastructure & production apps',
    specDegreeKey: 'EDUCATION',
    specDegreeVal: 'M.Sc. in Applied Computing (UFMS) · Computer Networks (ESAB)',
    specStackKey: 'CORE STACK',
    specEnvKey: 'PLATFORMS',
    specStatusKey: 'STATUS',
    specStatusVal: '● Open for custom projects & technical consulting',

    metricYears: 'Years in IT & Engineering',
    metricMaster: 'Applied Computing (UFMS)',
    metricOrgs: 'Mission-Critical Orgs (MPMS, UFMS, TJMS, Enersul)',
    metricCross: 'Native Desktop, Web & Infra',

    aboutTitle: 'About Me',
    aboutLead: 'I am <strong>Paulo Henrique Gonçalves Rezende</strong>, a software engineer, infrastructure specialist, and <strong>M.Sc. in Applied Computing (UFMS)</strong> with 13+ years bridging systems/network foundations and modern software engineering.',
    aboutBody: 'My work starts from real operational bottlenecks: eliminating repetitive manual workflows and brittle scripts, replacing them with fast, maintainable tools across both Linux and enterprise Windows environments.',
    hl1Tag: '01 // PUBLIC SECTOR &amp; DATA CENTER',
    hl1: 'Proven track record in mission-critical & public-sector environments: <strong>MPMS</strong>, <strong>UFMS</strong>, <strong>CGI/Enersul</strong> (Data Center), and <strong>TJMS</strong>.',
    hl2Tag: '02 // RESEARCH &amp; MACHINE LEARNING',
    hl2: 'M.Sc. in Applied Computing (UFMS) with applied IoT & Machine Learning research at <strong>Embrapa Beef Cattle</strong>, published in the <em>Brazilian Journal of Development</em> (71st SBPC).',
    hl3Tag: '03 // CERTIFICATIONS &amp; FOUNDATION',
    hl3: 'Postgraduate degree in Computer Networks (ESAB), <strong>Microsoft Azure Fundamentals (AZ-900)</strong>, and <strong>ITIL Foundations</strong>.',
    hl4Tag: '04 // PRODUCTION DELIVERIES',
    hl4: 'Real-world production deliveries: PowerShell workstation provisioning & Active Directory automation at MPMS, optical fiber mapping for UFMS (<code>fibras.ufms.br</code>), and Data Center backup reporting automation.',

    servicesTitle: 'How I Can Help Your Team or Business',
    servicesSubtitle: 'Pragmatic end-to-end engineering: from architecture to production deployment.',
    svc1Title: 'Enterprise Automation & Productivity',
    svc1Desc: 'Eliminating repetitive workflows, intelligent IT ticket classification, system integrations, automated monitoring bots (e.g., official gazettes), and productivity suites for Windows and Linux.',
    svc2Title: 'Full-Stack Web Apps & Data Dashboards',
    svc2Desc: 'End-to-end web applications, analytical dashboards, and financial/operational platforms built with Python (Streamlit, Django), TypeScript / React / Next.js, and relational databases.',
    svc3Title: 'Native & Cross-Platform Desktop Software',
    svc3Desc: 'Modern, responsive corporate desktop tools built with C# / .NET 8 (WPF-UI Fluent Mica) for Windows 11 and Rust (libcosmic) for Linux.',
    svc4Title: 'Machine Learning, NLP & Infrastructure',
    svc4Desc: 'Predictive models with scikit-learn, NLP-powered automations, Docker containerization, and automated workstation/server provisioning.',

    projectsTitle: 'Featured Projects',
    projectsSubtitle: 'Production software built for IT automation, native productivity, financial intelligence, and applied research.',
    filterAll: 'All (7)',
    filterAutomation: 'Automation',
    filterWebData: 'Web & Data',
    filterDesktop: 'Desktop & Linux',
    filterML: 'ML & Research',
    repoLinkLabel: 'View on GitHub ↗',

    stackTitle: 'Tech Stack',
    stackSubtitle: 'Tools chosen for reliability, speed, and long-term maintainability in production.',
    stackLangsTitle: 'Languages',
    stackFrameworksTitle: 'Frameworks, Data & UI',
    stackInfraTitle: 'Databases, Cloud & Infrastructure',

    expTitle: 'Experience, Research & Credentials',
    expSubtitle: 'Combining high-reliability public-sector IT, Data Center operations, and applied academic research.',
    expWorkHeading: 'Track Record & Deliveries',
    expEduHeading: 'Education & Certifications',
    tlMpmsTitle: 'Public Prosecutor’s Office of MS (MPMS) — Automation & IT Engineering',
    tlMpmsDesc: 'Built internal platforms (IT Service Desk Automation, Ambientes Hub, cross-platform Espanso NLP suite), Active Directory automation, and large-scale workstation provisioning with PowerShell, Python, and .NET 8.',
    tlUfmsTitle: 'Federal University of MS (UFMS) — Infrastructure & Systems',
    tlUfmsDesc: 'Worked on critical campus infrastructure and developed the institutional optical fiber mapping system (<code>fibras.ufms.br</code>), alongside applied computing research.',
    tlCgiTitle: 'CGI / Enersul & TJMS — Operations & Reliability',
    tlCgiDesc: 'Experience in Data Center operations and judiciary IT (TJMS), including automated backup reporting, specialized support workflows, and service continuity.',
    credMasterType: 'MASTER’S DEGREE',
    credMasterTitle: 'M.Sc. in Applied Computing — UFMS',
    credMasterDesc: 'IoT and Machine Learning research applied at Embrapa Beef Cattle. Published in the <em>Brazilian Journal of Development</em> and presented at the 71st SBPC.',
    credPostType: 'POSTGRADUATE',
    credPostTitle: 'Specialization in Computer Networks — ESAB',
    credPostDesc: 'Network architecture, operational security, enterprise connectivity, and high availability.',
    credCertType: 'CERTIFICATIONS',
    credCertDesc: 'IT service governance, operational best practices, and cloud architecture fundamentals.',

    contactTitle: 'Let’s Work Together',
    contactSubtitle: 'Looking to automate a workflow, build a custom system from scratch, or bring a versatile engineer onto your team?',
    contactEmailHint: 'Send direct email →',
    contactLinkedinHint: 'Connect professionally ↗',
    contactGithubHint: 'Explore repositories ↗',
    contactXHint: 'Follow updates ↗',
    contactAvailability: 'Available for remote projects, enterprise automation consulting, and strategic collaborations.',
    copyEmailLong: 'Copy rezendepauloh@gmail.com',

    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS (Brazil)',
    footerStyle: 'Aesthetic inspired by Omarchy & 8-bit terminals',
    backToTop: '↑ Top',

    cmdDialogTitle: 'Command palette',
    cmdPlaceholder: 'Jump to section, switch theme or language...',
    cmdHintNav: 'navigate',
    cmdHintRun: 'run',
    cmdHintClose: 'close',
    cmdEmpty: 'No matching commands.',
    cmdGroupNav: 'JUMP TO',
    cmdGroupTheme: 'THEME',
    cmdGroupAction: 'ACTION',

    toastCopied: 'Email copied: rezendepauloh@gmail.com',
    toastLangSwitched: 'Language switched to English (US)',
    toastThemeSwitched: 'Theme applied:',
    announceFilterCount: (n) => `Showing ${n} projects`
  }
};

const PROJECTS = [
  {
    slug: 'automacao-chamados-sti',
    url: 'https://github.com/rezendepauloh/automacao-chamados-sti',
    categories: ['automation', 'web-data'],
    org: 'MPMS',
    tech: ['Python', 'Streamlit', 'PostgreSQL', 'Docker'],
    catLabel: { pt: 'AUTOMAÇÃO // WEB', en: 'AUTOMATION // WEB' },
    title: {
      pt: 'Sistema Bancada STI',
      en: 'IT Service Desk Automation'
    },
    desc: {
      pt: 'Plataforma de automação e classificação inteligente de chamados de TI desenvolvida para o Ministério Público de MS.',
      en: 'Automation and intelligent classification platform for IT support tickets built for MPMS.'
    }
  },
  {
    slug: 'automacao-ambientes-mp',
    url: 'https://github.com/rezendepauloh/automacao-ambientes-mp',
    categories: ['automation', 'desktop-linux'],
    org: 'MPMS',
    tech: ['C#', '.NET 8', 'WPF-UI', 'PowerShell'],
    catLabel: { pt: 'DESKTOP // WIN11', en: 'DESKTOP // WIN11' },
    title: {
      pt: 'Ambientes Hub',
      en: 'Ambientes Hub'
    },
    desc: {
      pt: 'Aplicação desktop corporativa com visual Fluent Mica para gestão de ambientes de trabalho e produtividade no Windows 11.',
      en: 'Corporate Fluent Mica desktop application for workspace management and productivity on Windows 11.'
    }
  },
  {
    slug: 'espanso-automacoes-sti',
    url: 'https://github.com/rezendepauloh/espanso-automacoes-sti',
    categories: ['automation', 'desktop-linux', 'ml'],
    org: 'WIN + LINUX',
    tech: ['Python', '.NET 8', 'Rust', 'Espanso'],
    catLabel: { pt: 'MULTIPLATAFORMA // NLP', en: 'CROSS-PLATFORM // NLP' },
    title: {
      pt: 'Espanso Automações STI',
      en: 'Espanso IT Automations'
    },
    desc: {
      pt: 'Suíte multiplataforma (Windows & Linux) de respostas técnicas, formulários dinâmicos nativos e corretor assistido por NLP.',
      en: 'Cross-platform (Windows & Linux) productivity suite with native dynamic forms and NLP-assisted technical replies.'
    }
  },
  {
    slug: 'verifica-nomes-diarios-oficiais',
    url: 'https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais',
    categories: ['automation', 'web-data'],
    org: 'GOV MONITORING',
    tech: ['Python', 'Streamlit', 'SQLite'],
    catLabel: { pt: 'BOT // DADOS', en: 'BOT // DATA' },
    title: {
      pt: 'Verifica Nomes em Diários Oficiais',
      en: 'Official Gazette Monitor'
    },
    desc: {
      pt: 'Robô de varredura automatizada em fontes oficiais e central inteligente de editais com armazenamento incremental em SQLite.',
      en: 'Automated scraping and monitoring tool for official government gazettes with incremental SQLite storage.'
    }
  },
  {
    slug: 'paulo-investimentos-pessoais',
    url: 'https://github.com/rezendepauloh/paulo-investimentos-pessoais',
    categories: ['web-data'],
    org: 'FINTECH // DATA',
    tech: ['Python', 'Streamlit', 'SQLite', 'Google Sheets'],
    catLabel: { pt: 'DASHBOARD // FINANÇAS', en: 'DASHBOARD // FINANCE' },
    title: {
      pt: 'Inteligência Patrimonial',
      en: 'Personal Investments Platform'
    },
    desc: {
      pt: 'Plataforma financeira em Python para consolidação de carteira, análise de desempenho e acompanhamento de investimentos pessoais.',
      en: 'Python financial intelligence dashboard for portfolio tracking, consolidation, and performance analysis.'
    }
  },
  {
    slug: 'popos-workstation-setup',
    url: 'https://github.com/rezendepauloh/popos-workstation-setup',
    categories: ['desktop-linux', 'automation'],
    org: 'LINUX // COSMIC',
    tech: ['Rust', 'Shell', 'Docker', 'Linux'],
    catLabel: { pt: 'INFRA // LINUX', en: 'INFRA // LINUX' },
    title: {
      pt: 'Pop!_OS Workstation Setup',
      en: 'Pop!_OS Workstation Setup'
    },
    desc: {
      pt: 'Provisionamento automatizado de ambiente de desenvolvimento Linux com Pop!_OS COSMIC, Wayland, Docker e WinApps.',
      en: 'Automated Linux developer workstation provisioning featuring Pop!_OS COSMIC, Wayland, Docker, and WinApps.'
    }
  },
  {
    slug: 'monitoramento-e-predicao-bovina',
    url: 'https://github.com/rezendepauloh/monitoramento-e-predicao-bovina',
    categories: ['ml', 'web-data'],
    org: 'EMBRAPA / UFMS',
    tech: ['Python', 'scikit-learn', 'Django'],
    catLabel: { pt: 'MESTRADO // ML', en: 'M.SC. // ML' },
    title: {
      pt: 'Monitoramento e Predição Bovina',
      en: 'Livestock Monitoring & Prediction'
    },
    desc: {
      pt: 'Sistema preditivo desenvolvido no mestrado (UFMS) para a Embrapa Gado de Corte aplicando IoT e aprendizado de máquina.',
      en: 'Master’s thesis predictive system built at UFMS for Embrapa Beef Cattle using IoT and machine learning.'
    }
  }
];

const THEMES = {
  'tokyo-night': { name: 'Tokyo Night', scheme: 'dark', metaColor: '#1a1b26' },
  hackerman: { name: 'Hackerman', scheme: 'dark', metaColor: '#0b0c16' },
  catppuccin: { name: 'Catppuccin Mocha', scheme: 'dark', metaColor: '#1e1e2e' },
  everforest: { name: 'Everforest', scheme: 'dark', metaColor: '#2d353b' },
  kanagawa: { name: 'Kanagawa', scheme: 'dark', metaColor: '#1f1f28' },
  'flexoki-light': { name: 'Flexoki Light', scheme: 'light', metaColor: '#fffcf0' }
};

const SECTION_PATHS = {
  home: '~/home',
  about: '~/sobre',
  services: '~/servicos',
  projects: '~/projetos',
  stack: '~/stack',
  experience: '~/carreira',
  contact: '~/contato'
};

// State
let currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';
let currentTheme = document.documentElement.dataset.theme || 'tokyo-night';
let currentFilter = 'all';
let toastTimer = null;

// DOM refs
const srAnnouncer = document.getElementById('sr-announcer');
const toastEl = document.getElementById('toast');
const projectsGrid = document.getElementById('projects-grid');
const waybarCwd = document.getElementById('waybar-cwd');
const waybarThemeLabel = document.getElementById('waybar-theme-label');
const waybarClock = document.getElementById('waybar-clock');

// ============================================================================
// Utilities: Announcements & Toast
// ============================================================================

function announce(message) {
  if (!srAnnouncer) return;
  srAnnouncer.textContent = '';
  requestAnimationFrame(() => {
    srAnnouncer.textContent = message;
  });
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  announce(message);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2800);
}

// ============================================================================
// Localization (PT-BR / EN-US)
// ============================================================================

function renderProjects() {
  if (!projectsGrid) return;
  const dict = TRANSLATIONS[currentLang];
  const visible = currentFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.categories.includes(currentFilter));

  projectsGrid.innerHTML = visible.map((project) => {
    const tags = project.tech.map((t) => `<li>${t}</li>`).join('');
    return `
      <article class="project-card">
        <div class="project-header">
          <span class="project-cat">${project.catLabel[currentLang]}</span>
          <span class="project-org">${project.org}</span>
        </div>
        <h3 class="project-title">${project.title[currentLang]}</h3>
        <p class="project-desc">${project.desc[currentLang]}</p>
        <ul role="list" class="tag-list">${tags}</ul>
        <div class="project-footer">
          <a
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
            aria-label="${dict.repoLinkLabel} — ${project.title[currentLang]}"
          >
            ${dict.repoLinkLabel}
          </a>
          <span class="project-repo-slug">${project.slug}</span>
        </div>
      </article>
    `;
  }).join('');
}

function applyLanguage(lang, { persist = true, notify = false } = {}) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.documentElement.dataset.lang = lang;
  document.title = dict.docTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.docDesc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.dataset.i18nAriaLabel;
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
  });

  document.querySelectorAll('.lang-quick-text').forEach((span) => {
    span.textContent = lang === 'pt' ? 'EN' : 'PT';
  });

  renderProjects();

  if (persist) {
    try {
      localStorage.setItem('phr-lang', lang);
    } catch (_) { /* ignore storage restrictions */ }
  }

  if (notify) {
    showToast(dict.toastLangSwitched);
  }
}

// ============================================================================
// Omarchy Theme Engine
// ============================================================================

let redrawPixelField = null;

function applyTheme(themeId, { persist = true, notify = false } = {}) {
  const theme = THEMES[themeId];
  if (!theme) return;
  currentTheme = themeId;

  document.documentElement.dataset.theme = themeId;

  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) schemeMeta.content = theme.scheme;

  const colorMeta = document.querySelector('meta[name="theme-color"]');
  if (colorMeta) colorMeta.content = theme.metaColor;

  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setTheme === themeId));
  });

  if (waybarThemeLabel) {
    waybarThemeLabel.textContent = `THEME: ${themeId.toUpperCase()}`;
  }

  if (persist) {
    try {
      localStorage.setItem('phr-theme', themeId);
    } catch (_) { /* ignore storage restrictions */ }
  }

  if (typeof redrawPixelField === 'function') {
    redrawPixelField();
  }

  if (notify) {
    const dict = TRANSLATIONS[currentLang];
    showToast(`${dict.toastThemeSwitched} ${theme.name}`);
  }
}

window.addEventListener('storage', (event) => {
  if (event.key === 'phr-theme' && event.newValue && THEMES[event.newValue]) {
    applyTheme(event.newValue, { persist: false, notify: false });
  }
  if (event.key === 'phr-lang' && event.newValue && TRANSLATIONS[event.newValue]) {
    applyLanguage(event.newValue, { persist: false, notify: false });
  }
});

// ============================================================================
// Mobile Navigation Drawer (<dialog> with scroll-snap & fallbacks)
// ============================================================================

function initDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.drawer-scroller');
  const sheet = drawer.querySelector('.drawer-sheet');

  async function openDrawer() {
    if (drawer.open) return;
    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    if (!drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  function onDrawerOpened() {
    openBtn.setAttribute('aria-expanded', 'true');
  }

  function onDrawerClosed() {
    if (drawer.open) {
      drawer.close();
    }
    openBtn.setAttribute('aria-expanded', 'false');
  }

  // Fallback for browsers without scroll-driven animations
  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener('scroll', () => {
      if (sheet.offsetWidth > 0) {
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
        drawer.style.setProperty('--drawer-backdrop', ratio.toFixed(3));
      }
    }, { passive: true });
  }

  const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
      if (entry.intersectionRatio >= 0.99) onDrawerOpened();
    },
    { root: drawer, threshold: [visibleThreshold, 0.99] }
  );
  observer.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  // Close drawer when navigating to a section
  drawer.querySelectorAll('.drawer-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });
}

// ============================================================================
// Scrollspy (Native scroll-target-group + IntersectionObserver fallback)
// ============================================================================

function updateWaybarForSection(id) {
  if (!waybarCwd || !id) return;
  const suffix = SECTION_PATHS[id] || '~/home';
  waybarCwd.textContent = `paulo@rezendepauloh:${suffix}`;
}

function initScrollspy() {
  const desktopLinks = document.querySelectorAll('.desktop-nav a');
  const sections = document.querySelectorAll('main > section[id]');
  if (!desktopLinks.length || !sections.length) return;

  const supportsNative = CSS.supports('scroll-target-group: auto');

  if (supportsNative) {
    const syncAriaCurrent = () => {
      const currentLink = document.querySelector('.desktop-nav a:target-current');
      desktopLinks.forEach((link) => {
        const isCurrent = link === currentLink;
        link.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });
      if (currentLink) {
        const id = currentLink.getAttribute('href')?.slice(1);
        updateWaybarForSection(id);
      }
    };
    syncAriaCurrent();
    document.addEventListener('scrollend', syncAriaCurrent);
  } else {
    const setActive = (id) => {
      desktopLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('target-current', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
      updateWaybarForSection(id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    setActive('home');
  }
}

// ============================================================================
// Command Palette (Omarchy Walker-style Launcher via native <dialog>)
// ============================================================================

function initCommandPalette() {
  const dialog = document.getElementById('command-palette');
  const input = document.getElementById('cmd-input');
  const resultsList = document.getElementById('cmd-results');
  if (!dialog || !input || !resultsList) return;

  let activeIndex = 0;
  let currentCommands = [];

  function buildCommands() {
    const d = TRANSLATIONS[currentLang];
    const items = [
      { label: `01 · ${d.navHome}`, tag: d.cmdGroupNav, keywords: 'home inicio topo hero', run: () => jumpTo('#home') },
      { label: `02 · ${d.navAbout}`, tag: d.cmdGroupNav, keywords: 'about sobre mim bio ufms mpms', run: () => jumpTo('#about') },
      { label: `03 · ${d.navServices}`, tag: d.cmdGroupNav, keywords: 'services servicos especialidades automacao', run: () => jumpTo('#services') },
      { label: `04 · ${d.navProjects}`, tag: d.cmdGroupNav, keywords: 'projects projetos repos github portfolio', run: () => jumpTo('#projects') },
      { label: `05 · ${d.navStack}`, tag: d.cmdGroupNav, keywords: 'stack tech python rust c# dotnet docker', run: () => jumpTo('#stack') },
      { label: `06 · ${d.navExperience}`, tag: d.cmdGroupNav, keywords: 'experience carreira trajetoria mestrado embrapa', run: () => jumpTo('#experience') },
      { label: `07 · ${d.navContact}`, tag: d.cmdGroupNav, keywords: 'contact contato email linkedin', run: () => jumpTo('#contact') },
      { label: currentLang === 'pt' ? 'Switch to English (EN-US)' : 'Mudar para Português (PT-BR)', tag: d.cmdGroupAction, keywords: 'lang language idioma english portugues pt en', run: () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }) },
      { label: d.copyEmailLong, tag: d.cmdGroupAction, keywords: 'copy email copiar gmail contato', run: () => copyEmail('rezendepauloh@gmail.com') },
      { label: 'GitHub (@rezendepauloh) ↗', tag: d.cmdGroupAction, keywords: 'github repos code', run: () => window.open('https://github.com/rezendepauloh', '_blank', 'noopener,noreferrer') },
      { label: 'LinkedIn (in/rezendepaulo) ↗', tag: d.cmdGroupAction, keywords: 'linkedin profile network', run: () => window.open('https://www.linkedin.com/in/rezendepaulo/', '_blank', 'noopener,noreferrer') }
    ];

    Object.entries(THEMES).forEach(([id, t]) => {
      items.push({
        label: `${t.name}`,
        tag: d.cmdGroupTheme,
        keywords: `theme tema omarchy color ${id} ${t.name.toLowerCase()}`,
        run: () => applyTheme(id, { notify: true })
      });
    });

    return items;
  }

  function jumpTo(selector) {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    }
  }

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    const all = buildCommands();
    currentCommands = q
      ? all.filter((c) => `${c.label} ${c.tag} ${c.keywords}`.toLowerCase().includes(q))
      : all;

    activeIndex = 0;

    if (!currentCommands.length) {
      resultsList.innerHTML = `<li class="cmd-empty">${TRANSLATIONS[currentLang].cmdEmpty}</li>`;
      return;
    }

    resultsList.innerHTML = currentCommands.map((cmd, idx) => `
      <li>
        <button type="button" class="cmd-item-btn" data-cmd-idx="${idx}" data-active="${idx === activeIndex}">
          <span>${cmd.label}</span>
          <span class="cmd-item-tag">${cmd.tag}</span>
        </button>
      </li>
    `).join('');
  }

  function updateActiveHighlight() {
    resultsList.querySelectorAll('.cmd-item-btn').forEach((btn, idx) => {
      const isActive = idx === activeIndex;
      btn.dataset.active = String(isActive);
      if (isActive) {
        btn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function runCommand(idx) {
    const cmd = currentCommands[idx];
    if (!cmd) return;
    dialog.close();
    cmd.run();
  }

  function openPalette() {
    if (dialog.open) return;
    input.value = '';
    renderCommands('');
    dialog.showModal();
    input.focus();
  }

  document.querySelectorAll('.open-cmd-btn').forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  input.addEventListener('input', () => {
    renderCommands(input.value);
  });

  resultsList.addEventListener('click', (event) => {
    const btn = event.target.closest('.cmd-item-btn');
    if (!btn) return;
    runCommand(Number(btn.dataset.cmdIdx));
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  input.addEventListener('keydown', (event) => {
    if (!currentCommands.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      activeIndex = (activeIndex + 1) % currentCommands.length;
      updateActiveHighlight();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      activeIndex = (activeIndex - 1 + currentCommands.length) % currentCommands.length;
      updateActiveHighlight();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(activeIndex);
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        openPalette();
      }
    }
  });
}

// ============================================================================
// Omarchy-Inspired 8-Bit Pixel Field Canvas (Hero Background)
// ============================================================================

function initPixelField() {
  const canvas = document.getElementById('pixel-field');
  const hero = document.getElementById('home');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cellSize = 18;
  const pixelSize = 5;

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let pointer = { x: -9999, y: -9999 };
  let isVisible = true;
  let rafId = null;
  let palette = {};

  function readPalette() {
    const cs = getComputedStyle(document.documentElement);
    palette = {
      bg: cs.getPropertyValue('--field-bg').trim() || '#0e0e14',
      dim: cs.getPropertyValue('--field-dim').trim() || '#2b3822',
      mid: cs.getPropertyValue('--field-mid').trim() || '#57733c',
      lit: cs.getPropertyValue('--field-lit').trim() || '#9ece6a',
      hover: cs.getPropertyValue('--field-hover').trim() || '#bbdd97'
    };
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / cellSize);
    rows = Math.ceil(height / cellSize);
    readPalette();
    draw(performance.now());
  }

  function draw(time) {
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, width, height);

    const t = reducedMotionQuery.matches ? 1.2 : time * 0.00075;

    for (let r = 0; r < rows; r++) {
      const y = r * cellSize + 6;
      for (let c = 0; c < cols; c++) {
        const x = c * cellSize + 6;

        // Subtle quantized 8-bit interference wave concentrated on the right/top
        const wave =
          Math.sin(c * 0.24 + t) * Math.cos(r * 0.21 - t * 0.7) +
          Math.sin((c + r) * 0.14 - t * 0.5) * 0.65;

        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distSq = dx * dx + dy * dy;

        let color = null;
        if (distSq < 11000) {
          color = palette.hover;
        } else if (distSq < 26000) {
          color = palette.lit;
        } else if (wave > 0.92) {
          color = palette.lit;
        } else if (wave > 0.42) {
          color = palette.mid;
        } else if ((c + r) % 2 === 0) {
          color = palette.dim;
        }

        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, pixelSize, pixelSize);
        }
      }
    }
  }

  function loop(now) {
    if (!isVisible || reducedMotionQuery.matches) {
      rafId = null;
      return;
    }
    draw(now);
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!rafId && isVisible && !reducedMotionQuery.matches) {
      rafId = requestAnimationFrame(loop);
    }
  }

  redrawPixelField = () => {
    readPalette();
    draw(performance.now());
  };

  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    if (reducedMotionQuery.matches) draw(0);
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
    if (reducedMotionQuery.matches) draw(0);
  });

  const visObserver = new IntersectionObserver((entries) => {
    isVisible = Boolean(entries[0]?.isIntersecting);
    if (isVisible) startLoop();
  }, { threshold: 0.05 });
  visObserver.observe(hero);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(hero);

  reducedMotionQuery.addEventListener('change', () => {
    if (reducedMotionQuery.matches) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      draw(0);
    } else {
      startLoop();
    }
  });

  resize();
  startLoop();
}

// ============================================================================
// Clipboard & Clock & Wiring
// ============================================================================

async function copyEmail(email) {
  const dict = TRANSLATIONS[currentLang];
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(dict.toastCopied);
  } catch (_) {
    window.location.href = `mailto:${email}`;
  }
}

function initClock() {
  if (!waybarClock) return;
  const update = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    waybarClock.textContent = `${hh}:${mm}`;
  };
  update();
  setInterval(update, 30000);
}

function initControls() {
  // Language buttons (sidebar + drawer)
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.setLang, { notify: true });
    });
  });

  // Mobile quick language button
  document.querySelectorAll('.lang-quick-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true });
    });
  });

  // Omarchy Theme buttons (sidebar + drawer)
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.setTheme, { notify: true });
    });
  });

  // Project filter buttons
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderProjects();
      const count = currentFilter === 'all'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.categories.includes(currentFilter)).length;
      announce(TRANSLATIONS[currentLang].announceFilterCount(count));
    });
  });

  // Copy email buttons
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyEmail(btn.dataset.email || 'rezendepauloh@gmail.com');
    });
  });
}

// ============================================================================
// Bootstrap
// ============================================================================

applyTheme(currentTheme, { persist: false, notify: false });
applyLanguage(currentLang, { persist: false, notify: false });
initControls();
initDrawer();
initScrollspy();
initCommandPalette();
initPixelField();
initClock();
