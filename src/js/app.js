// ============================================================================
// Paulo Henrique Rezende — Portfolio Interactive Engine (Omarchy × 8-bit)
// ============================================================================

import { sfx, initSfx, registerPwa } from './sfx.js';
import { renderAdaptiveNav, renderSiteFooter, WORKSPACE_MODULES, buildWorkspacePaletteCommands } from './nav.js';

const CONTACT_FORM_CONFIG = {
  // Obtenha sua Access Key gratuita em https://web3forms.com e cole abaixo.
  // Enquanto estiver vazia, o formulário usa fallback automático via mailto:.
  web3formsAccessKey: 'f2641b60-8af8-4d7d-acc3-2fbfe7f931b4'
};

const GITHUB_USERNAME = 'rezendepauloh';
const GITHUB_CACHE_KEY = 'phr-gh-stats-v2';
const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000;

const TRANSLATIONS = {
  pt: {
    docTitle: 'Paulo Henrique Rezende — Engenheiro de Software | Automação & Full-Stack',
    docDesc: 'Portfólio de Paulo Henrique Gonçalves Rezende — Engenheiro de Software, Especialista em Infraestrutura e Mestre em Computação Aplicada (UFMS).',
    skipToContent: 'Pular para o conteúdo principal',
    openMenuLabel: 'Abrir menu de navegação',
    closeMenuLabel: 'Fechar menu',
    collapseSidebarLabel: 'Recolher menu lateral',
    expandSidebarLabel: 'Expandir menu lateral',
    navDrawerLabel: 'Menu de navegação',
    mobileNavLabel: 'Navegação mobile',
    primaryNavLabel: 'Navegação principal',
    sidebarAria: 'Painel lateral e navegação',
    toggleLangAria: 'Alternar idioma para inglês',
    openCmdAria: 'Abrir paleta de comandos (Ctrl+K)',
    closeCmdAria: 'Fechar paleta de comandos',
    closeCaseAria: 'Fechar detalhes do projeto',
    selectLangAria: 'Selecionar idioma',
    selectThemeAria: 'Selecionar tema de cores',
    sfxToggleAria: 'Ativar ou desativar sons 8-bit',
    terminalCardAria: 'Resumo técnico em formato de terminal',
    terminalModeAria: 'Alternar modo do terminal',
    shellQuickAria: 'Comandos rápidos do terminal',
    shellPlaceholder: "Digite 'help' e pressione Enter...",
    filterProjectsAria: 'Filtrar projetos por categoria',

    sidebarRole: 'Eng. de Software • M.Sc.',
    sidebarPrintCv: 'CV (PDF) ⎙',
    availabilityShort: 'DISPONÍVEL P/ PROJETOS',
    cmdTriggerText: 'Menu rápido...',
    navIndexLabel: 'ÍNDICE // WORKSPACE',
    navHome: 'Início',
    navAbout: 'Sobre Mim',
    navServices: 'Especialidades',
    navProjects: 'Projetos',
    navStack: 'Stack Técnica',
    navExperience: 'Trajetória',
    navPublications: 'Publicações',
    navContact: 'Contato',
    navTools: 'Ferramentas',
    navBlog: 'Blog & Notas',
    navArcade: 'Arcade 8-bit',
    navFinance: 'Finanças',
    navUses: 'Meu Setup',
    navLab: 'Lab ML & Algo',
    langLabel: 'IDIOMA // LANG',
    themeLabel: 'TEMA // OMARCHY',

    heroBadge: '8-BIT // TERMINAL EDITION',
    heroLocation: 'Campo Grande, MS · Brasil',
    heroSubtitle: 'Engenheiro de Software, Especialista em Infraestrutura e Mestre em Computação Aplicada (UFMS). Transformo processos manuais e gargalos operacionais em sistemas rápidos, confiáveis e fáceis de usar.',
    ctaProjects: 'Ver Projetos →',
    ctaContact: 'Entrar em Contato',
    ctaCopyEmail: 'Copiar E-mail',
    ctaPrintCv: 'CV / PDF',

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
    svc2Desc: 'Desenvolvimento de sistemas web completos, painéis analíticos e plataformas financeiras/operacionais com Python (Streamlit), Rust, TypeScript / React / Next.js e bancos relacionais.',
    svc3Title: 'Software Desktop Nativo & Multiplataforma',
    svc3Desc: 'Ferramentas corporativas modernas e responsivas construídas com C# / .NET 8 (WPF-UI Fluent Mica) para Windows 11 e Rust (libcosmic) para Linux.',
    svc4Title: 'Machine Learning, NLP & Infraestrutura',
    svc4Desc: 'Modelos preditivos com scikit-learn, automações com processamento de linguagem natural, containerização com Docker e provisionamento automatizado de workstations e servidores.',

    projectsTitle: 'Projetos em Destaque',
    projectsSubtitle: 'Sistemas reais construídos para automação de TI, produtividade nativa, análise financeira e pesquisa aplicada.',
    filterAll: 'Todos',
    filterAutomation: 'Automação',
    filterWebData: 'Web & Dados',
    filterDesktop: 'Desktop & Linux',
    filterML: 'ML & Pesquisa',
    repoLinkLabel: 'Ver no GitHub ↗',
    projectDetailsBtn: 'Case Study',
    caseProblemLabel: '01 // PROBLEMA & CONTEXTO',
    caseArchLabel: '02 // ARQUITETURA & SOLUÇÃO',
    caseImpactLabel: '03 // IMPACTO & RESULTADOS',
    caseTechLabel: 'STACK UTILIZADA',
    updatedPrefix: 'Atualizado',
    ossKicker: 'OPEN SOURCE // CONTRIBUIÇÕES',
    ossSubtitle: 'Participação ativa em projetos open source em Rust (Artcraft, Storytold e Textic).',
    ossWordcraftBadge: 'ISSUES & PULL REQUESTS',
    ossWordcraftDesc: 'Reimplementação open source do Microsoft Word em Rust puro. Contribuições com abertura de issues e submissão de pull requests.',
    ossWordcraftLink: 'Ver repositório (WordCraft) ↗',
    ossPdfcraftBadge: 'ISSUES & QA',
    ossPdfcraftDesc: 'Leitor e editor de PDF open source escrito do zero em Rust puro. Contribuições com relato técnico de issues, testes e feedback de uso.',
    ossPdfcraftLink: 'Ver repositório (PdfCraft) ↗',
    ossTexplorerBadge: 'LINUX // ISSUES & PRs',
    ossTexplorerDesc: 'Explorador de arquivos rápido com aceleração por GPU em Rust (GPUI), criado por Daniel Gonzalez Meneses (<a href="https://github.com/Textic" target="_blank" rel="noopener noreferrer">@Textic</a>). Contribuições voltadas à versão Linux com testes, issues e melhorias.',
    ossTexplorerLink: 'Ver repositório (TExplorer) ↗',
    ghTelemetryAria: 'Atividade e métricas ao vivo do GitHub',
    ghTelemetryTitle: 'GITHUB // TELEMETRIA AO VIVO',
    ghStatContribs: 'Contribuições (12m)',
    ghStatCommits: 'Commits (90d)',
    ghStatRepos: 'Repositórios',
    ghStatPrs: 'Pull Requests',
    ghStatIssues: 'Issues',
    ghStatStars: 'Estrelas (★)',
    ghHeatmapLabel: 'MAPA DE CONTRIBUIÇÕES (ÚLTIMO ANO)',
    ghLegendLess: 'Menos',
    ghLegendMore: 'Mais',
    ghRecentLabel: 'ATIVIDADE PÚBLICA RECENTE',
    ghEvPush: 'PUSH',
    ghEvPr: 'PR',
    ghEvIssue: 'ISSUE',
    ghEvCreate: 'REPO',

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
    credAccType: 'GRADUAÇÃO · EM ANDAMENTO',
    credAccTitle: 'Ciências Contábeis — Unigran Capital',
    credAccDesc: '6º semestre (previsão de conclusão: meados de 2028). Base em contabilidade, gestão financeira e governança aplicada à automação de processos administrativos, BI e sistemas corporativos.',
    credNetGradType: 'GRADUAÇÃO · 2013',
    credNetGradTitle: 'Redes de Computadores',
    credNetGradDesc: 'Formação superior concluída em 2013 com foco em infraestrutura de redes, protocolos TCP/IP, administração de servidores Linux/Windows e segurança da informação.',
    credCertType: 'CERTIFICAÇÕES',
    credCertDesc: 'Governança de serviços de TI, boas práticas operacionais e fundamentos de arquitetura em nuvem.',

    pubTitle: 'Publicações & Notas Técnicas',
    pubSubtitle: 'Produção acadêmica em computação aplicada e notas práticas de engenharia em produção.',
    pub1Type: 'ARTIGO // PERIÓDICO',
    pub1Title: 'Monitoramento e Predição em Pecuária de Precisão com IoT e Machine Learning',
    pub1Desc: 'Pesquisa aplicada do Mestrado em Computação Aplicada (UFMS) em parceria com a Embrapa Gado de Corte, combinando sensores IoT, pré-processamento de séries e modelos preditivos em Python/scikit-learn.',
    pub1Link: 'Ver código & pesquisa ↗',
    pub2Type: 'CONGRESSO // SBPC',
    pub2Title: 'Apresentação Científica — Inteligência Aplicada ao Monitoramento Bovino',
    pub2Desc: 'Apresentação dos resultados experimentais e arquitetura web em Python para visualização de dados coletados em campo durante a 71ª Reunião Anual da Sociedade Brasileira para o Progresso da Ciência.',
    notesHeading: 'Notas de Engenharia (Expandir)',
    note1Summary: '01 · Automação de Active Directory & Provisionamento de Estações em Escala',
    note1Body: 'Padronização de imagens, scripts idempotentes em PowerShell e interfaces .NET 8 (WPF-UI) para reduzir o tempo de entrega de estações Windows corporativas de horas para minutos, com logs auditáveis e menor taxa de erro humano.',
    note2Summary: '02 · Produtividade Híbrida Windows + Linux com Espanso, Rust e NLP',
    note2Body: 'Como manter uma única base de snippets, formulários dinâmicos e assistência textual em equipes que operam tanto em Windows 11 quanto em Linux Wayland (Pop!_OS COSMIC), unindo Espanso, módulos nativos e scripts Python.',
    note3Summary: '03 · Do Data Center à Engenharia de Software: Observabilidade Pragmática',
    note3Body: 'Lições práticas trazidas de infraestrutura crítica (MPMS, UFMS, CGI/Enersul, TJMS): containers reproduzíveis com Docker, rotinas de backup verificáveis e ferramentas internas desenhadas para quem realmente opera o dia a dia.',

    contactTitle: 'Vamos Conversar?',
    contactSubtitle: 'Tem um processo que precisa ser automatizado, um sistema sob medida para tirar do papel ou busca um engenheiro versátil para o seu time?',
    contactEmailHint: 'Enviar e-mail direto →',
    contactLinkedinHint: 'Conectar profissionalmente ↗',
    contactGithubHint: 'Explorar repositórios ↗',
    contactXHint: 'Acompanhar atualizações ↗',
    formKicker: 'MENSAGEM DIRETA // SEND_MSG',
    formSub: 'Respondo geralmente em até 24h úteis.',
    formNameLabel: 'Nome',
    formNameError: 'Informe seu nome (mínimo 2 caracteres).',
    formEmailLabel: 'E-mail',
    formEmailHint: 'Ex.: voce@empresa.com',
    formEmailError: 'Informe um e-mail válido (ex.: voce@empresa.com).',
    formMsgLabel: 'Mensagem / Projeto',
    formMsgError: 'Escreva uma mensagem com pelo menos 10 caracteres.',
    formSubmit: 'Enviar Mensagem →',
    formSending: 'Enviando...',
    formSent: 'Mensagem enviada com sucesso! Obrigado pelo contato.',
    formMailtoFallback: 'Abrindo seu aplicativo de e-mail com a mensagem preenchida...',
    formError: 'Não foi possível enviar agora. Use o e-mail direto ou tente novamente.',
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
    cmdToggleSidebar: 'Alternar menu lateral (Ctrl+B)',
    cmdToggleSfx: 'Alternar sons 8-bit (SFX)',
    cmdPrintCv: 'Imprimir / Salvar CV em PDF',

    toastCopied: 'E-mail copiado: rezendepauloh@gmail.com',
    toastLangSwitched: 'Idioma alterado para Português (BR)',
    toastThemeSwitched: 'Tema aplicado:',
    announceSidebarCollapsed: 'Menu lateral recolhido',
    announceSidebarExpanded: 'Menu lateral expandido',
    announceFilterCount: (n) => `Exibindo ${n} projetos`
  },

  en: {
    docTitle: 'Paulo Henrique Rezende — Software Engineer | Automation & Full-Stack',
    docDesc: 'Portfolio of Paulo Henrique Gonçalves Rezende — Software Engineer, Infrastructure Specialist, and M.Sc. in Applied Computing (UFMS). Enterprise automation, Full-Stack, Native Desktop & ML.',
    skipToContent: 'Skip to main content',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close menu',
    collapseSidebarLabel: 'Collapse sidebar',
    expandSidebarLabel: 'Expand sidebar',
    navDrawerLabel: 'Navigation menu',
    mobileNavLabel: 'Mobile navigation',
    primaryNavLabel: 'Primary navigation',
    sidebarAria: 'Sidebar and navigation',
    toggleLangAria: 'Switch language to Portuguese',
    openCmdAria: 'Open command palette (Ctrl+K)',
    closeCmdAria: 'Close command palette',
    closeCaseAria: 'Close project details',
    selectLangAria: 'Select language',
    selectThemeAria: 'Select color theme',
    sfxToggleAria: 'Toggle 8-bit sound effects',
    terminalCardAria: 'Technical overview in terminal format',
    terminalModeAria: 'Switch terminal mode',
    shellQuickAria: 'Quick terminal commands',
    shellPlaceholder: "Type 'help' and press Enter...",
    filterProjectsAria: 'Filter projects by category',

    sidebarRole: 'Software Eng. • M.Sc.',
    sidebarPrintCv: 'CV (PDF) ⎙',
    availabilityShort: 'OPEN TO PROJECTS',
    cmdTriggerText: 'Quick menu...',
    navIndexLabel: 'INDEX // WORKSPACE',
    navHome: 'Home',
    navAbout: 'About Me',
    navServices: 'Services',
    navProjects: 'Projects',
    navStack: 'Tech Stack',
    navExperience: 'Experience',
    navPublications: 'Publications',
    navContact: 'Contact',
    navTools: 'Tools',
    navBlog: 'Blog & Notes',
    navArcade: '8-bit Arcade',
    navFinance: 'Finance',
    navUses: 'My Setup',
    navLab: 'ML & Algo Lab',
    langLabel: 'LANGUAGE // LANG',
    themeLabel: 'THEME // OMARCHY',

    heroBadge: '8-BIT // TERMINAL EDITION',
    heroLocation: 'Campo Grande, MS · Brazil',
    heroSubtitle: 'Software Engineer, Infrastructure Specialist, and M.Sc. in Applied Computing (UFMS). I turn manual workflows and operational bottlenecks into fast, reliable, user-friendly software.',
    ctaProjects: 'Explore Projects →',
    ctaContact: 'Get in Touch',
    ctaCopyEmail: 'Copy Email',
    ctaPrintCv: 'CV / PDF',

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
    svc2Desc: 'End-to-end web applications, analytical dashboards, and financial/operational platforms built with Python (Streamlit), Rust, TypeScript / React / Next.js, and relational databases.',
    svc3Title: 'Native & Cross-Platform Desktop Software',
    svc3Desc: 'Modern, responsive corporate desktop tools built with C# / .NET 8 (WPF-UI Fluent Mica) for Windows 11 and Rust (libcosmic) for Linux.',
    svc4Title: 'Machine Learning, NLP & Infrastructure',
    svc4Desc: 'Predictive models with scikit-learn, NLP-powered automations, Docker containerization, and automated workstation/server provisioning.',

    projectsTitle: 'Featured Projects',
    projectsSubtitle: 'Production software built for IT automation, native productivity, financial intelligence, and applied research.',
    filterAll: 'All',
    filterAutomation: 'Automation',
    filterWebData: 'Web & Data',
    filterDesktop: 'Desktop & Linux',
    filterML: 'ML & Research',
    repoLinkLabel: 'View on GitHub ↗',
    projectDetailsBtn: 'Case Study',
    caseProblemLabel: '01 // PROBLEM & CONTEXT',
    caseArchLabel: '02 // ARCHITECTURE & SOLUTION',
    caseImpactLabel: '03 // IMPACT & OUTCOMES',
    caseTechLabel: 'TECH STACK',
    updatedPrefix: 'Updated',
    ossKicker: 'OPEN SOURCE // CONTRIBUTIONS',
    ossSubtitle: 'Active contributions to open-source Rust projects (Artcraft, Storytold & Textic).',
    ossWordcraftBadge: 'ISSUES & PULL REQUESTS',
    ossWordcraftDesc: 'Open-source, clean-room reimplementation of Microsoft Word in pure Rust. Contributions via bug/feature issues and pull requests.',
    ossWordcraftLink: 'View repository (WordCraft) ↗',
    ossPdfcraftBadge: 'ISSUES & QA',
    ossPdfcraftDesc: 'Open-source PDF reader and editor written from scratch in pure Rust. Contributions via technical issue reports, testing, and usability feedback.',
    ossPdfcraftLink: 'View repository (PdfCraft) ↗',
    ossTexplorerBadge: 'LINUX // ISSUES & PRs',
    ossTexplorerDesc: 'Fast GPU-accelerated file explorer in Rust (GPUI), created by Daniel Gonzalez Meneses (<a href="https://github.com/Textic" target="_blank" rel="noopener noreferrer">@Textic</a>). Contributions focused on the Linux build via testing, issues, and improvements.',
    ossTexplorerLink: 'View repository (TExplorer) ↗',
    ghTelemetryAria: 'Live GitHub activity and metrics',
    ghTelemetryTitle: 'GITHUB // LIVE TELEMETRY',
    ghStatContribs: 'Contributions (12m)',
    ghStatCommits: 'Commits (90d)',
    ghStatRepos: 'Repositories',
    ghStatPrs: 'Pull Requests',
    ghStatIssues: 'Issues',
    ghStatStars: 'Stars (★)',
    ghHeatmapLabel: 'CONTRIBUTION HEATMAP (LAST YEAR)',
    ghLegendLess: 'Less',
    ghLegendMore: 'More',
    ghRecentLabel: 'RECENT PUBLIC ACTIVITY',
    ghEvPush: 'PUSH',
    ghEvPr: 'PR',
    ghEvIssue: 'ISSUE',
    ghEvCreate: 'REPO',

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
    credAccType: 'BACHELOR’S · IN PROGRESS',
    credAccTitle: 'Accounting — Unigran Capital',
    credAccDesc: '6th semester (expected graduation: mid-2028). Financial management, accounting, and governance foundation applied to administrative automation, BI, and enterprise software.',
    credNetGradType: 'UNDERGRADUATE · 2013',
    credNetGradTitle: 'Computer Networks',
    credNetGradDesc: 'Undergraduate degree completed in 2013 focused on network infrastructure, TCP/IP protocols, Linux/Windows server administration, and information security.',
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
    cmdToggleSidebar: 'Toggle sidebar (Ctrl+B)',
    cmdToggleSfx: 'Toggle 8-bit sounds (SFX)',
    cmdPrintCv: 'Print / Save CV as PDF',

    pubTitle: 'Publications & Technical Notes',
    pubSubtitle: 'Applied computing research and practical engineering notes from production environments.',
    pub1Type: 'JOURNAL // PAPER',
    pub1Title: 'Precision Livestock Monitoring & Prediction Using IoT and Machine Learning',
    pub1Desc: 'Applied M.Sc. research (UFMS) in partnership with Embrapa Beef Cattle, combining IoT sensors, time-series preprocessing, and Python/scikit-learn predictive models.',
    pub1Link: 'View code & research ↗',
    pub2Type: 'CONFERENCE // SBPC',
    pub2Title: 'Scientific Presentation — Applied Intelligence for Livestock Monitoring',
    pub2Desc: 'Presented experimental findings and the Python web visualization architecture for field-collected data at the 71st Annual Meeting of SBPC.',
    notesHeading: 'Engineering Notes (Expand)',
    note1Summary: '01 · Active Directory Automation & Large-Scale Workstation Provisioning',
    note1Body: 'Standardized images, idempotent PowerShell scripts, and .NET 8 (WPF-UI) interfaces to cut enterprise Windows workstation provisioning from hours to minutes with auditable logs and lower error rates.',
    note2Summary: '02 · Hybrid Windows + Linux Productivity with Espanso, Rust & NLP',
    note2Body: 'Keeping a single source of truth for snippets, native dynamic forms, and text assistance across teams running both Windows 11 and Linux Wayland (Pop!_OS COSMIC), combining Espanso, native modules, and Python.',
    note3Summary: '03 · From Data Center Ops to Software Engineering: Pragmatic Observability',
    note3Body: 'Lessons from mission-critical infrastructure (MPMS, UFMS, CGI/Enersul, TJMS): reproducible Docker containers, verifiable backup routines, and internal tools designed around real operator ergonomics.',

    formKicker: 'DIRECT MESSAGE // SEND_MSG',
    formSub: 'Usually replies within 24 business hours.',
    formNameLabel: 'Name',
    formNameError: 'Please enter your name (at least 2 characters).',
    formEmailLabel: 'Email',
    formEmailHint: 'e.g. you@company.com',
    formEmailError: 'Please enter a valid email address (e.g. you@company.com).',
    formMsgLabel: 'Message / Project',
    formMsgError: 'Please write a message of at least 10 characters.',
    formSubmit: 'Send Message →',
    formSending: 'Sending...',
    formSent: 'Message sent successfully! Thanks for reaching out.',
    formMailtoFallback: 'Opening your email client with the pre-filled message...',
    formError: 'Could not send right now. Please email directly or try again.',

    toastCopied: 'Email copied: rezendepauloh@gmail.com',
    toastLangSwitched: 'Language switched to English (US)',
    toastThemeSwitched: 'Theme applied:',
    announceSidebarCollapsed: 'Sidebar collapsed',
    announceSidebarExpanded: 'Sidebar expanded',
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
    },
    caseStudy: {
      pt: {
        problem: 'Triagem manual de alto volume de chamados técnicos gerava filas, retrabalho na categorização e dificuldade para acompanhar SLAs e gargalos por setor.',
        architecture: 'Aplicação web em Python + Streamlit containerizada em Docker, com persistência relacional em PostgreSQL, pipelines de classificação inteligente e painéis de acompanhamento operacional.',
        impact: 'Agilidade na triagem diária da bancada de TI, padronização de categorias e visibilidade em tempo real da fila de atendimento.'
      },
      en: {
        problem: 'Manual triage of high-volume IT support tickets created queues, inconsistent categorization, and poor visibility into operational bottlenecks.',
        architecture: 'Containerized Python + Streamlit web platform backed by PostgreSQL and Docker, featuring automated classification workflows and live operational dashboards.',
        impact: 'Faster daily service-desk triage, consistent ticket routing, and clear real-time SLA visibility.'
      }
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
    },
    caseStudy: {
      pt: {
        problem: 'Configuração de ambientes corporativos e rotinas administrativas exigiam múltiplos scripts espalhados e comandos manuais propensos a erro.',
        architecture: 'Cliente nativo Windows 11 em C# / .NET 8 com WPF-UI (Fluent Mica), orquestrando módulos PowerShell idempotentes com feedback visual imediato e logs estruturados.',
        impact: 'Interface única, rápida e amigável para a equipe técnica executar provisionamento e diagnósticos com segurança.'
      },
      en: {
        problem: 'Managing corporate workspaces and administrative routines relied on scattered scripts and error-prone manual steps.',
        architecture: 'Native Windows 11 desktop app built with C# / .NET 8 and WPF-UI (Fluent Mica), orchestrating idempotent PowerShell modules with structured logs.',
        impact: 'Unified, fast, operator-friendly desktop hub for safe provisioning and diagnostics.'
      }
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
    },
    caseStudy: {
      pt: {
        problem: 'Equipes de atendimento digitavam repetidamente procedimentos técnicos longos em sistemas distintos, tanto em Windows quanto em Linux.',
        architecture: 'Base unificada de gatilhos Espanso integrada a formulários nativos (.NET 8 no Windows e utilitários Rust/Linux) e scripts Python com NLP para padronização e revisão textual.',
        impact: 'Redução drástica do tempo de resposta em chamados e comunicação técnica muito mais consistente entre plataformas.'
      },
      en: {
        problem: 'Support engineers repeatedly typed long technical procedures across different ticketing systems on both Windows and Linux.',
        architecture: 'Unified Espanso trigger library paired with native dynamic forms (.NET 8 on Windows, Rust/Linux utilities) and Python NLP text-assistance scripts.',
        impact: 'Significantly faster ticket responses and consistent technical communication across operating systems.'
      }
    }
  },
  {
    slug: 'verifica-nomes-diarios-oficiais',
    url: 'https://github.com/rezendepauloh/verifica-nomes-diarios-oficiais',
    categories: ['automation', 'web-data'],
    org: 'GOV MONITORING',
    tech: ['Python', 'FastAPI', 'Vanilla JS', 'PWA Offline', 'SQLite'],
    catLabel: { pt: 'BOT // DADOS', en: 'BOT // DATA' },
    title: {
      pt: 'Verifica Nomes em Diários Oficiais',
      en: 'Official Gazette Monitor'
    },
    desc: {
      pt: 'Robô de varredura automatizada em fontes oficiais e central inteligente de editais em FastAPI + Vanilla JS (PWA Offline) com armazenamento incremental em SQLite.',
      en: 'Automated scraping and monitoring tool for official government gazettes built with FastAPI + Vanilla JS (Offline PWA) and incremental SQLite storage.'
    },
    caseStudy: {
      pt: {
        problem: 'Acompanhar manualmente publicações diárias em editais e diários oficiais consumia tempo e trazia risco de perder prazos importantes.',
        architecture: 'Crawler automatizado em Python com normalização de texto, deduplicação incremental em SQLite, API FastAPI e interface em Vanilla JS como PWA Offline para busca e gestão de alertas.',
        impact: 'Monitoramento contínuo e confiável em segundos, eliminando buscas manuais repetitivas.'
      },
      en: {
        problem: 'Manually checking daily official gazettes and public notices was slow and risked missing critical publications.',
        architecture: 'Automated Python scraper with text normalization, incremental SQLite deduplication, FastAPI backend, and an offline-capable Vanilla JS PWA for search and alert management.',
        impact: 'Reliable automated monitoring in seconds, eliminating repetitive manual checks.'
      }
    }
  },
  {
    slug: 'paulo-investimentos-pessoais',
    url: 'https://github.com/rezendepauloh/paulo-investimentos-pessoais',
    categories: ['web-data'],
    org: 'FINTECH // DATA',
    tech: ['Python', 'FastAPI', 'Vanilla JS', 'PWA Offline', 'SQLite', 'Google Sheets'],
    catLabel: { pt: 'DASHBOARD // FINANÇAS', en: 'DASHBOARD // FINANCE' },
    title: {
      pt: 'Inteligência Patrimonial',
      en: 'Personal Investments Platform'
    },
    desc: {
      pt: 'Plataforma financeira em FastAPI + Vanilla JS (PWA Offline) para consolidação de carteira, análise de desempenho e acompanhamento de investimentos pessoais.',
      en: 'Financial intelligence platform built with FastAPI + Vanilla JS (Offline PWA) for portfolio tracking, consolidation, and performance analysis.'
    },
    caseStudy: {
      pt: {
        problem: 'Ativos distribuídos em múltiplas corretoras e planilhas dificultavam a visão consolidada de alocação, rentabilidade e histórico patrimonial.',
        architecture: 'Backend em Python + FastAPI e interface em Vanilla JS como PWA Offline, combinando banco local SQLite e sincronização com Google Sheets para ingestão simples e visualização interativa.',
        impact: 'Visão clara e auditável da carteira completa com atualização rápida, uso offline e zero dependência de plataformas fechadas.'
      },
      en: {
        problem: 'Assets spread across multiple brokers and spreadsheets made it hard to track consolidated allocation, returns, and net-worth history.',
        architecture: 'Python + FastAPI backend and offline-capable Vanilla JS PWA combining local SQLite persistence with Google Sheets synchronization.',
        impact: 'Clear, auditable portfolio overview with fast updates, offline support, and full data ownership.'
      }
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
    },
    caseStudy: {
      pt: {
        problem: 'Reconstruir uma estação de desenvolvimento Linux completa do zero (ferramentas CLI, Docker, Wayland, WinApps e dotfiles) era lento e sujeito a divergências.',
        architecture: 'Scripts Shell idempotentes e utilitários para Pop!_OS COSMIC, integrando Docker, toolchains Rust/Python/Node e suporte híbrido a apps Windows via WinApps.',
        impact: 'Ambiente de engenharia reproduzível de ponta a ponta em poucos minutos após uma instalação limpa.'
      },
      en: {
        problem: 'Rebuilding a full Linux developer workstation from scratch (CLI tools, Docker, Wayland, WinApps, dotfiles) was slow and inconsistent.',
        architecture: 'Idempotent Shell provisioning scripts tailored for Pop!_OS COSMIC, wiring Docker, Rust/Python/Node toolchains, and WinApps.',
        impact: 'Fully reproducible engineering workstation ready in minutes after a clean OS install.'
      }
    }
  },
  {
    slug: 'umbrelos-scripts',
    url: 'https://github.com/rezendepauloh/umbrelos-scripts',
    categories: ['desktop-linux', 'automation'],
    org: 'SELF-HOSTING // LINUX',
    tech: ['Shell', 'Bash', 'UmbrelOS', 'Docker'],
    catLabel: { pt: 'INFRA // SELF-HOSTING', en: 'INFRA // SELF-HOSTING' },
    title: {
      pt: 'UmbrelOS Scripts',
      en: 'UmbrelOS Scripts'
    },
    desc: {
      pt: 'Coleção de scripts Shell para automação, manutenção e operação prática de servidores domésticos rodando UmbrelOS.',
      en: 'Collection of Shell scripts for automating, maintaining, and operating self-hosted UmbrelOS home servers.'
    },
    caseStudy: {
      pt: {
        problem: 'Tarefas recorrentes de administração, ajustes de serviços e manutenção em servidores self-hosted com UmbrelOS demandavam comandos manuais repetitivos via SSH.',
        architecture: 'Scripts Shell/Bash enxutos e reutilizáveis voltados ao ecossistema UmbrelOS e containers Docker, organizados para execução rápida e previsível.',
        impact: 'Administração mais ágil, padronizada e segura do servidor pessoal, reduzindo retrabalho operacional no dia a dia.'
      },
      en: {
        problem: 'Recurring administration, service tweaks, and maintenance on self-hosted UmbrelOS servers required repetitive manual SSH commands.',
        architecture: 'Clean, reusable Shell/Bash automation scripts tailored for UmbrelOS and Dockerized home-server services.',
        impact: 'Faster, repeatable, and safer home-server operations with minimal manual overhead.'
      }
    }
  },
  {
    slug: 'monitoramento-e-predicao-bovina',
    url: 'https://github.com/rezendepauloh/monitoramento-e-predicao-bovina',
    categories: ['ml', 'web-data'],
    org: 'EMBRAPA / UFMS',
    tech: ['Python', 'scikit-learn', 'Web / SQL'],
    catLabel: { pt: 'MESTRADO // ML', en: 'M.SC. // ML' },
    title: {
      pt: 'Monitoramento e Predição Bovina',
      en: 'Livestock Monitoring & Prediction'
    },
    desc: {
      pt: 'Sistema preditivo desenvolvido no mestrado (UFMS) para a Embrapa Gado de Corte aplicando IoT e aprendizado de máquina.',
      en: 'Master’s thesis predictive system built at UFMS for Embrapa Beef Cattle using IoT and machine learning.'
    },
    caseStudy: {
      pt: {
        problem: 'Necessidade de transformar dados brutos de sensores IoT em campo (Embrapa Gado de Corte) em previsões úteis e acessíveis para apoio à decisão na pecuária de precisão.',
        architecture: 'Pipeline de ML em Python + scikit-learn integrado a uma aplicação web em Python para ingestão, visualização e análise preditiva de dados zootécnicos.',
        impact: 'Dissertação de Mestrado concluída na UFMS, artigo publicado na Brazilian Journal of Development e trabalho apresentado na 71ª SBPC.'
      },
      en: {
        problem: 'Turning raw field IoT sensor streams at Embrapa Beef Cattle into actionable predictions for precision livestock farming.',
        architecture: 'Python + scikit-learn machine learning pipeline integrated into a Python web application for ingestion, visualization, and prediction.',
        impact: 'Completed M.Sc. thesis at UFMS, peer-reviewed paper in Brazilian Journal of Development, and presentation at the 71st SBPC.'
      }
    }
  },
  {
    slug: 'pros-descolados',
    url: 'https://github.com/rezendepauloh/pros-descolados',
    categories: ['web-data'],
    org: 'PWA // OFFLINE-FIRST',
    tech: ['React 19', 'TypeScript', 'IndexedDB', 'SQLite', 'Docker'],
    catLabel: { pt: 'PWA // VAREJO & PDV', en: 'PWA // RETAIL & POS' },
    title: {
      pt: "Prós Descolados — Estoque, Etiquetas & PDV",
      en: "Pro's Descolados — Inventory, Labels & POS"
    },
    desc: {
      pt: 'PWA mobile-first e offline-first para gestão de estoque, impressão de etiquetas QR Code/código de barras, PDV com câmera e analytics de vendas.',
      en: 'Mobile-first, offline-first PWA for retail inventory management, QR Code & barcode label printing, camera POS checkout, and sales analytics.'
    },
    caseStudy: {
      pt: {
        problem: 'Gerenciar estoque, precificação, etiquetas e vendas em loja física, feiras e eventos onde o sinal de internet é instável ou inexistente.',
        architecture: 'PWA em React 19 + TypeScript + Tailwind CSS v4 com cache Workbox, banco local IndexedDB (Dexie.js) com outbox idempotente, geração 100% offline de QR/CODE128 e scanner por câmera, sincronizando com API Express 5 + SQLite nativo (WAL) em container Docker único.',
        impact: 'Operação contínua mesmo sem internet, baixa automática de estoque na venda, recibos em 1 toque no WhatsApp, estornos seguros e controle de perfis Gerente/Equipe via PIN offline.'
      },
      en: {
        problem: 'Managing retail inventory, pricing, labels, and checkout across a store, street fairs, and conventions where internet connectivity is unreliable or unavailable.',
        architecture: 'React 19 + TypeScript + Tailwind CSS v4 PWA with Workbox precaching, local IndexedDB (Dexie.js) with idempotent outbox sync, 100% client-side QR/CODE128 label generation & camera scanner, backed by a single Docker container running Express 5 + native SQLite (WAL).',
        impact: 'Uninterrupted offline sales with automatic stock deduction, 1-tap WhatsApp receipts, safe refunds that restore stock, and offline PIN-based Manager/Staff RBAC.'
      }
    }
  },
  {
    slug: 'faqs-bancada-legacy',
    url: 'https://github.com/rezendepauloh/faqs-bancada-legacy',
    categories: ['web-data', 'automation'],
    org: 'LEGADO // 2021',
    tech: ['JavaScript', 'Bootstrap', 'DataTables', 'Leaflet', 'D3'],
    catLabel: { pt: 'LEGADO // OFFLINE-FIRST', en: 'LEGACY // OFFLINE-FIRST' },
    title: {
      pt: 'FAQs Bancada (Legacy)',
      en: 'FAQs Bancada (Legacy)'
    },
    desc: {
      pt: 'Aplicação web legada 100% offline-first (sem backend) criada como base de conhecimento interna para fluxos de suporte técnico de bancada.',
      en: 'Legacy 100% offline-first static web app (zero backend) built as an internal FAQ and knowledge base for IT support bench workflows.'
    },
    caseStudy: {
      pt: {
        problem: 'Técnicos de bancada precisavam consultar rapidamente procedimentos, tabelas de referência, organogramas e mapas de unidades sem depender de servidor ou conexão estável.',
        architecture: 'Aplicação estática em HTML5/CSS3/JS puro rodando direto no navegador, combinando Bootstrap + TOC, DataTables com busca insensível a acentos, mapas interativos com Leaflet e árvores hierárquicas em d3-mitch-tree.',
        impact: 'Centralizou o conhecimento operacional da equipe com zero infraestrutura; hoje preservado como projeto legado sanitizado (dados privados e mídia removidos do histórico Git) para referência histórica.'
      },
      en: {
        problem: 'IT bench technicians needed fast access to technical procedures, reference tables, organizational trees, and site maps without relying on a backend server or network availability.',
        architecture: 'Fully static HTML5/CSS3/JS web app running directly in the browser, combining Bootstrap + TOC, accent-neutralized DataTables search, interactive Leaflet maps, and d3-mitch-tree hierarchy views.',
        impact: 'Centralized day-to-day support knowledge with zero server overhead; preserved today as a sanitized legacy archive (all private data and media purged from Git history) for portfolio and historical reference.'
      }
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
  publications: '~/papers',
  contact: '~/contato'
};

// State
let currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';
let currentTheme = document.documentElement.dataset.theme || 'tokyo-night';
let sidebarCollapsed = document.documentElement.dataset.sidebar === 'collapsed';
let currentFilter = 'all';
let toastTimer = null;
let ghRepoStats = {};
let ghTelemetryData = null;

// DOM refs
const srAnnouncer = document.getElementById('sr-announcer');
const toastEl = document.getElementById('toast');
const projectsGrid = document.getElementById('projects-grid');
const waybarCwd = document.getElementById('waybar-cwd');
const waybarThemeLabel = document.getElementById('waybar-theme-label');
const waybarClock = document.getElementById('waybar-clock');
const desktopSidebar = document.getElementById('desktop-sidebar');
const sidebarToggleBtn = document.getElementById('sidebar-toggle');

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

function formatRepoDate(iso) {
  if (!iso) return '';
  try {
    const date = new Date(iso);
    const locale = currentLang === 'en' ? 'en-US' : 'pt-BR';
    return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(date);
  } catch (_) {
    return '';
  }
}

function updateFilterButtonCounts() {
  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const key = btn.dataset.i18n;
    const filter = btn.dataset.filter;
    if (!key || !dict[key]) return;
    const count = filter === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(filter)).length;
    btn.textContent = `${dict[key]} (${count})`;
  });
}

function renderProjects() {
  if (!projectsGrid) return;
  const dict = TRANSLATIONS[currentLang];
  const visible = currentFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.categories.includes(currentFilter));

  projectsGrid.innerHTML = visible.map((project) => {
    const tags = project.tech.map((t) => `<li>${t}</li>`).join('');
    const stats = ghRepoStats[project.slug];
    const statsHtml = stats
      ? `
        <div class="project-stats">
          <span class="project-stat-pill" title="GitHub Stars">★ ${stats.stars}</span>
          ${stats.language ? `<span class="project-stat-pill">${stats.language}</span>` : ''}
          ${stats.pushedAt ? `<span>${dict.updatedPrefix}: ${formatRepoDate(stats.pushedAt)}</span>` : ''}
        </div>
      `
      : '';

    return `
      <article class="project-card">
        <div class="project-header">
          <span class="project-cat">${project.catLabel[currentLang]}</span>
          <span class="project-org">${project.org}</span>
        </div>
        <h3 class="project-title">${project.title[currentLang]}</h3>
        <p class="project-desc">${project.desc[currentLang]}</p>
        ${statsHtml}
        <ul role="list" class="tag-list">${tags}</ul>
        <div class="project-footer">
          <div class="project-actions">
            <button
              type="button"
              class="project-detail-btn"
              data-open-case="${project.slug}"
              aria-label="${dict.projectDetailsBtn} — ${project.title[currentLang]}"
            >
              ${dict.projectDetailsBtn}
            </button>
            <a
              href="${project.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
              aria-label="${dict.repoLinkLabel} — ${project.title[currentLang]}"
            >
              ${dict.repoLinkLabel}
            </a>
          </div>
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
  renderSiteFooter({ pageId: 'home', lang });
  const homeMod = WORKSPACE_MODULES.find((m) => m.id === 'home');
  renderAdaptiveNav({
    pageId: 'home',
    lang,
    groupLabel: { pt: 'ÍNDICE // WORKSPACE', en: 'INDEX // WORKSPACE' },
    sections: homeMod?.sections || null,
    onDrawerLinkClick: () => {
      const d = document.getElementById('mobile-drawer');
      if (d?.open) d.close();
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

  syncSidebarToggleUi();
  updateFilterButtonCounts();
  renderProjects();
  renderGitHubTelemetry();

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
    sfx.theme();
  }
}

window.addEventListener('storage', (event) => {
  if (event.key === 'phr-theme' && event.newValue && THEMES[event.newValue]) {
    applyTheme(event.newValue, { persist: false, notify: false });
  }
  if (event.key === 'phr-lang' && event.newValue && TRANSLATIONS[event.newValue]) {
    applyLanguage(event.newValue, { persist: false, notify: false });
  }
  if (event.key === 'phr-sidebar') {
    applySidebarState(event.newValue === 'collapsed', { persist: false, notify: false });
  }
});

// ============================================================================
// Desktop Collapsible Sidebar
// ============================================================================

function syncSidebarToggleUi() {
  if (sidebarToggleBtn) {
    const dict = TRANSLATIONS[currentLang];
    sidebarToggleBtn.setAttribute('aria-expanded', String(!sidebarCollapsed));
    sidebarToggleBtn.setAttribute(
      'aria-label',
      sidebarCollapsed ? dict.expandSidebarLabel : dict.collapseSidebarLabel
    );
  }
  if (desktopSidebar) {
    desktopSidebar.inert = sidebarCollapsed;
  }
}

function applySidebarState(collapsed, { persist = true, notify = false } = {}) {
  sidebarCollapsed = Boolean(collapsed);
  if (sidebarCollapsed) {
    document.documentElement.dataset.sidebar = 'collapsed';
  } else {
    delete document.documentElement.dataset.sidebar;
  }

  syncSidebarToggleUi();

  if (persist) {
    try {
      localStorage.setItem('phr-sidebar', sidebarCollapsed ? 'collapsed' : 'expanded');
    } catch (_) { /* ignore storage restrictions */ }
  }

  if (notify) {
    const dict = TRANSLATIONS[currentLang];
    announce(sidebarCollapsed ? dict.announceSidebarCollapsed : dict.announceSidebarExpanded);
  }
}

function initDesktopSidebar() {
  if (!sidebarToggleBtn || !desktopSidebar) return;

  applySidebarState(sidebarCollapsed, { persist: false, notify: false });

  sidebarToggleBtn.addEventListener('click', () => {
    applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
      if (window.matchMedia('(min-width: 960px)').matches) {
        event.preventDefault();
        applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
      }
    }
  });
}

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
      ...buildWorkspacePaletteCommands({ pageId: 'home', lang: currentLang, navTag: d.cmdGroupNav, jumpTo }),
      { label: currentLang === 'pt' ? 'Switch to English (EN-US)' : 'Mudar para Português (PT-BR)', tag: d.cmdGroupAction, keywords: 'lang language idioma english portugues pt en', run: () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }) },
      { label: d.cmdToggleSidebar, tag: d.cmdGroupAction, keywords: 'sidebar menu lateral recolher expandir collapse toggle', run: () => applySidebarState(!sidebarCollapsed, { persist: true, notify: true }) },
      { label: d.cmdToggleSfx, tag: d.cmdGroupAction, keywords: 'sfx sound som audio 8bit chiptune', run: () => sfx.toggle() },
      { label: d.cmdPrintCv, tag: d.cmdGroupAction, keywords: 'cv curriculo resume pdf print imprimir', run: () => window.print() },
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
    sfx.open();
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
    sfx.confirm();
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

  // Print CV buttons
  document.querySelectorAll('.print-cv-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });
}

// ============================================================================
// Live GitHub Repo Stats & Telemetry (Cached in sessionStorage)
// ============================================================================

function formatRelativeDay(iso) {
  if (!iso) return '';
  try {
    const date = new Date(iso);
    const locale = currentLang === 'en' ? 'en-US' : 'pt-BR';
    return new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' }).format(date);
  } catch (_) {
    return '';
  }
}

function renderGitHubTelemetry() {
  if (!ghTelemetryData) return;
  const dict = TRANSLATIONS[currentLang];
  const { summary, contributions, recentActivity } = ghTelemetryData;

  const setStat = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== null && val !== undefined) {
      el.textContent = typeof val === 'number' ? val.toLocaleString(currentLang === 'en' ? 'en-US' : 'pt-BR') : String(val);
    }
  };

  setStat('gh-stat-contribs', summary.yearContribs ?? summary.recentCommits);
  setStat('gh-stat-commits', summary.recentCommits);
  setStat('gh-stat-repos', summary.publicRepos);
  setStat('gh-stat-prs', summary.prs);
  setStat('gh-stat-issues', summary.issues);
  setStat('gh-stat-stars', summary.totalStars);

  // Contribution Heatmap
  const heatmapBlock = document.getElementById('gh-heatmap-block');
  const heatmapGrid = document.getElementById('gh-heatmap-grid');
  if (heatmapBlock && heatmapGrid && Array.isArray(contributions) && contributions.length) {
    const isEn = currentLang === 'en';
    heatmapGrid.innerHTML = contributions.map((day) => {
      const lvl = Math.max(0, Math.min(4, Number(day.level) || 0));
      const parts = String(day.date || '').split('-');
      const formattedDate = parts.length === 3
        ? (isEn ? `${parts[1]}/${parts[2]}/${parts[0]}` : `${parts[2]}/${parts[1]}/${parts[0]}`)
        : day.date;
      const count = Number(day.count) || 0;
      const label = isEn
        ? (count === 1 ? 'Contribution' : 'Contributions')
        : (count === 1 ? 'contribuição' : 'contribuições');
      const tip = `${formattedDate}: ${count} ${label}`;
      return `<span class="gh-cell" data-level="${lvl}" title="${tip}"></span>`;
    }).join('');
    heatmapBlock.hidden = false;
  }

  // Recent Public Activity Feed
  const actBlock = document.getElementById('gh-activity-block');
  const actList = document.getElementById('gh-activity-list');
  if (actBlock && actList && Array.isArray(recentActivity) && recentActivity.length) {
    actList.innerHTML = recentActivity.map((ev) => {
      const badgeMap = {
        PushEvent: dict.ghEvPush,
        PullRequestEvent: dict.ghEvPr,
        IssuesEvent: dict.ghEvIssue,
        CreateEvent: dict.ghEvCreate
      };
      const badge = badgeMap[ev.type] || 'ACT';
      const repoShort = ev.repo.replace(`${GITHUB_USERNAME}/`, '');
      const detail = ev.detail ? ` — ${ev.detail}` : '';
      return `
        <li class="gh-activity-item">
          <span class="gh-act-main">
            <span class="gh-act-badge">${badge}</span>
            <a href="https://github.com/${ev.repo}" target="_blank" rel="noopener noreferrer" class="gh-act-repo">${repoShort}</a>
            <span>${detail}</span>
          </span>
          <span class="gh-act-date">${formatRelativeDay(ev.createdAt)}</span>
        </li>
      `;
    }).join('');
    actBlock.hidden = false;
  }
}

async function fetchJsonSafe(url, headers = {}) {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) return null;
    return await res.json();
  } catch (_) {
    return null;
  }
}

async function initGitHubStats() {
  try {
    const cachedRaw = sessionStorage.getItem(GITHUB_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && cached.repos && cached.telemetry && (Date.now() - cached.fetchedAt) < GITHUB_CACHE_TTL_MS) {
        ghRepoStats = cached.repos;
        ghTelemetryData = cached.telemetry;
        renderProjects();
        renderGitHubTelemetry();
        return;
      }
    }
  } catch (_) { /* ignore cache read errors */ }

  const ghHeaders = { Accept: 'application/vnd.github+json' };

  const [user, repos, events, prSearch, issueSearch, contribResp] = await Promise.all([
    fetchJsonSafe(`https://api.github.com/users/${GITHUB_USERNAME}`, ghHeaders),
    fetchJsonSafe(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`, ghHeaders),
    fetchJsonSafe(`https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`, ghHeaders),
    fetchJsonSafe(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr&per_page=1`, ghHeaders),
    fetchJsonSafe(`https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:issue&per_page=1`, ghHeaders),
    fetchJsonSafe(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
  ]);

  const map = {};
  let totalStars = 0;
  if (Array.isArray(repos)) {
    repos.forEach((r) => {
      if (r && r.name) {
        const stars = typeof r.stargazers_count === 'number' ? r.stargazers_count : 0;
        totalStars += stars;
        map[r.name] = {
          stars,
          language: r.language || '',
          pushedAt: r.pushed_at || ''
        };
      }
    });
  }

  let recentCommits = 0;
  let eventPrs = 0;
  let eventIssues = 0;
  const recentActivity = [];

  if (Array.isArray(events)) {
    events.forEach((ev) => {
      if (!ev || !ev.type) return;
      if (ev.type === 'PushEvent') {
        const count = Array.isArray(ev.payload?.commits) && ev.payload.commits.length
          ? ev.payload.commits.length
          : (ev.payload?.size || 1);
        recentCommits += count;
      } else if (ev.type === 'PullRequestEvent') {
        eventPrs += 1;
      } else if (ev.type === 'IssuesEvent') {
        eventIssues += 1;
      }

      if (recentActivity.length < 5 && ['PushEvent', 'PullRequestEvent', 'IssuesEvent', 'CreateEvent'].includes(ev.type)) {
        let detail = '';
        if (ev.type === 'PushEvent') {
          const msg = ev.payload?.commits?.[0]?.message?.split('\n')[0] || '';
          detail = msg.length > 64 ? `${msg.slice(0, 61)}...` : msg;
        } else if (ev.type === 'PullRequestEvent') {
          detail = ev.payload?.pull_request?.title || ev.payload?.action || '';
        } else if (ev.type === 'IssuesEvent') {
          detail = ev.payload?.issue?.title || ev.payload?.action || '';
        } else if (ev.type === 'CreateEvent') {
          detail = ev.payload?.ref_type || '';
        }
        recentActivity.push({
          type: ev.type,
          repo: ev.repo?.name || GITHUB_USERNAME,
          detail,
          head: ev.type === 'PushEvent' ? (ev.payload?.head || '') : '',
          prNum: ev.type === 'PullRequestEvent' ? (ev.payload?.number || ev.payload?.pull_request?.number || null) : null,
          createdAt: ev.created_at || ''
        });
      }
    });
  }

  // Enrich PushEvent commit messages & PR titles when GitHub's Events API omits them
  await Promise.all(recentActivity.map(async (item) => {
    if (item.type === 'PushEvent' && !item.detail && item.head && item.repo.includes('/')) {
      const commit = await fetchJsonSafe(`https://api.github.com/repos/${item.repo}/commits/${item.head}`);
      const msg = commit?.commit?.message?.split('\n')[0]?.trim() || '';
      if (msg) item.detail = msg.length > 72 ? `${msg.slice(0, 69)}...` : msg;
    } else if (item.type === 'PullRequestEvent' && item.prNum && item.repo.includes('/') && (!item.detail || /^(opened|closed|reopened|synchronize)$/i.test(item.detail))) {
      const pr = await fetchJsonSafe(`https://api.github.com/repos/${item.repo}/pulls/${item.prNum}`);
      const title = pr?.title?.trim() || '';
      if (title) item.detail = title.length > 72 ? `${title.slice(0, 69)}...` : title;
    }
    delete item.head;
    delete item.prNum;
  }));

  const yearContribs = typeof contribResp?.total?.lastYear === 'number'
    ? contribResp.total.lastYear
    : null;
  const contributions = Array.isArray(contribResp?.contributions)
    ? contribResp.contributions
    : [];

  const telemetry = {
    summary: {
      yearContribs,
      recentCommits,
      publicRepos: typeof user?.public_repos === 'number' ? user.public_repos : (Array.isArray(repos) ? repos.length : null),
      prs: typeof prSearch?.total_count === 'number' ? prSearch.total_count : eventPrs,
      issues: typeof issueSearch?.total_count === 'number' ? issueSearch.total_count : eventIssues,
      totalStars
    },
    contributions,
    recentActivity
  };

  if (Object.keys(map).length) {
    ghRepoStats = map;
    renderProjects();
  }

  ghTelemetryData = telemetry;
  renderGitHubTelemetry();

  try {
    sessionStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify({
      fetchedAt: Date.now(),
      repos: map,
      telemetry
    }));
  } catch (_) { /* ignore storage restrictions */ }
}

// ============================================================================
// Project Case Study Modal (<dialog>)
// ============================================================================

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const body = document.getElementById('case-body');
  const slugEl = document.getElementById('case-slug');
  if (!modal || !body || !projectsGrid) return;

  function openCaseStudy(slug) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) return;
    const dict = TRANSLATIONS[currentLang];
    const cs = project.caseStudy[currentLang];
    const stats = ghRepoStats[project.slug];
    const tags = project.tech.map((t) => `<li>${t}</li>`).join('');

    if (slugEl) slugEl.textContent = `${project.slug}/CASE_STUDY.md`;

    const statsLine = stats
      ? `
        <div class="project-stats">
          <span class="project-stat-pill">★ ${stats.stars}</span>
          ${stats.language ? `<span class="project-stat-pill">${stats.language}</span>` : ''}
          ${stats.pushedAt ? `<span>${dict.updatedPrefix}: ${formatRepoDate(stats.pushedAt)}</span>` : ''}
        </div>
      `
      : '';

    body.innerHTML = `
      <div class="case-meta-row">
        <span class="project-cat">${project.catLabel[currentLang]}</span>
        <span class="project-org">${project.org}</span>
      </div>
      <h2 id="case-title" class="case-title">${project.title[currentLang]}</h2>
      ${statsLine}
      <div class="case-section-grid">
        <div class="case-block">
          <span class="case-block-label">${dict.caseProblemLabel}</span>
          <p>${cs.problem}</p>
        </div>
        <div class="case-block">
          <span class="case-block-label">${dict.caseArchLabel}</span>
          <p>${cs.architecture}</p>
        </div>
        <div class="case-block">
          <span class="case-block-label">${dict.caseImpactLabel}</span>
          <p>${cs.impact}</p>
        </div>
      </div>
      <div>
        <span class="control-label">${dict.caseTechLabel}</span>
        <ul role="list" class="tag-list" style="margin-top:0.45rem">${tags}</ul>
      </div>
      <div class="case-footer">
        <span class="project-repo-slug">${project.slug}</span>
        <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          ${dict.repoLinkLabel}
        </a>
      </div>
    `;

    modal.showModal();
  }

  projectsGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-case]');
    if (!btn) return;
    openCaseStudy(btn.dataset.openCase);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}

// ============================================================================
// Interactive Hero Terminal (fastfetch / shell mode)
// ============================================================================

function initHeroTerminal() {
  const fetchPane = document.getElementById('terminal-fetch-pane');
  const shellPane = document.getElementById('terminal-shell-pane');
  const barTitle = document.getElementById('terminal-bar-title');
  const output = document.getElementById('shell-output');
  const form = document.getElementById('shell-form');
  const input = document.getElementById('shell-input');
  const tabBtns = document.querySelectorAll('[data-term-mode]');
  if (!fetchPane || !shellPane || !output || !form || !input) return;

  const history = [];
  let historyIdx = -1;
  let booted = false;

  function appendLine(text, variant = '') {
    const div = document.createElement('div');
    div.className = variant ? `shell-line shell-line-${variant}` : 'shell-line';
    div.textContent = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }

  function setMode(mode) {
    const isShell = mode === 'shell';
    fetchPane.hidden = isShell;
    shellPane.hidden = !isShell;
    if (barTitle) {
      barTitle.textContent = isShell
        ? 'zsh — paulo@rezendepauloh:~'
        : 'fastfetch — paulo@rezendepauloh';
    }
    tabBtns.forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.termMode === mode));
    });
    if (isShell) {
      if (!booted) {
        booted = true;
        appendLine(
          currentLang === 'pt'
            ? "Omarchy Portfolio Shell v2.0 — digite 'help' para listar os comandos."
            : "Omarchy Portfolio Shell v2.0 — type 'help' to list available commands.",
          'accent'
        );
      }
      input.focus();
    }
  }

  function runShellCommand(raw) {
    const cmdLine = raw.trim();
    if (!cmdLine) return;

    history.push(cmdLine);
    historyIdx = history.length;
    appendLine(`$ ${cmdLine}`, 'cmd');
    sfx.click();

    const [cmd, ...rest] = cmdLine.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');

    switch (cmd) {
      case 'help':
        appendLine(
          currentLang === 'pt'
            ? 'Comandos: help, whoami, projects, skills, papers, tools, blog, arcade, financas, uses, lab, sfx, theme <nome>, lang <pt|en>, cv, contact, fastfetch, clear'
            : 'Commands: help, whoami, projects, skills, papers, tools, blog, arcade, finance, uses, lab, sfx, theme <name>, lang <pt|en>, cv, contact, fastfetch, clear',
          'accent'
        );
        break;
      case 'sfx': {
        const on = sfx.toggle();
        appendLine(on ? '8-bit SFX: ON' : '8-bit SFX: OFF', 'accent');
        break;
      }
      case 'tools':
        appendLine(currentLang === 'pt' ? 'Abrindo ~/tools...' : 'Opening ~/tools...', 'accent');
        window.location.href = '/src/pages/tools.html';
        break;
      case 'blog':
        window.location.href = '/src/pages/blog.html';
        break;
      case 'arcade':
        window.location.href = '/src/pages/arcade.html';
        break;
      case 'financas':
      case 'finance':
        window.location.href = '/src/pages/finance.html';
        break;
      case 'uses':
        window.location.href = '/src/pages/uses.html';
        break;
      case 'lab':
        window.location.href = '/src/pages/lab.html';
        break;
      case 'whoami':
        appendLine(
          currentLang === 'pt'
            ? 'Paulo Henrique Gonçalves Rezende — Engenheiro de Software, Especialista em Infraestrutura e Mestre em Computação Aplicada (UFMS). +13 anos em TI (MPMS, UFMS, CGI/Enersul, TJMS).'
            : 'Paulo Henrique Gonçalves Rezende — Software Engineer, Infrastructure Specialist, and M.Sc. in Applied Computing (UFMS). 13+ years in IT (MPMS, UFMS, CGI/Enersul, TJMS).'
        );
        break;
      case 'projects':
        PROJECTS.forEach((p, i) => {
          appendLine(`  0${i + 1}. ${p.title[currentLang]} [${p.tech.join(', ')}] — github.com/${GITHUB_USERNAME}/${p.slug}`);
        });
        break;
      case 'skills':
        appendLine('  Core: Python, TypeScript, C# (.NET 8 / WPF-UI), Rust (libcosmic), PowerShell, Bash');
        appendLine('  Web & Data: Streamlit, Rust, React/Next.js, PostgreSQL, SQLite, scikit-learn, NLP');
        appendLine('  Infra: Docker, Linux (Pop!_OS COSMIC / Wayland), Windows 11 / AD, Azure (AZ-900)');
        break;
      case 'papers':
        appendLine('  [1] Brazilian Journal of Development — IoT & Machine Learning (UFMS / Embrapa Gado de Corte)');
        appendLine('  [2] 71ª Reunião Anual da SBPC — Apresentação científica (Campo Grande, MS)');
        break;
      case 'theme': {
        const names = Object.keys(THEMES);
        if (!arg) {
          appendLine(`Temas disponíveis: ${names.join(', ')}`, 'muted');
        } else if (THEMES[arg]) {
          applyTheme(arg, { notify: true });
          appendLine(`Tema aplicado: ${THEMES[arg].name}`, 'accent');
        } else {
          appendLine(`Tema desconhecido '${arg}'. Use: ${names.join(', ')}`, 'muted');
        }
        break;
      }
      case 'lang':
        if (arg === 'pt' || arg === 'en') {
          applyLanguage(arg, { notify: true });
          appendLine(arg === 'pt' ? 'Idioma definido para PT-BR.' : 'Language set to EN-US.', 'accent');
        } else {
          appendLine('Use: lang pt  |  lang en', 'muted');
        }
        break;
      case 'cv':
      case 'print':
        appendLine(currentLang === 'pt' ? 'Abrindo visualização de impressão / PDF...' : 'Opening print / PDF dialog...', 'accent');
        window.print();
        break;
      case 'contact':
        appendLine('  Email: rezendepauloh@gmail.com');
        appendLine('  GitHub: https://github.com/rezendepauloh');
        appendLine('  LinkedIn: https://www.linkedin.com/in/rezendepaulo/');
        break;
      case 'fastfetch':
      case 'neofetch':
        setMode('fetch');
        break;
      case 'clear':
        output.innerHTML = '';
        break;
      default:
        appendLine(
          currentLang === 'pt'
            ? `Comando não encontrado: '${cmd}'. Digite 'help' para ver a lista.`
            : `Command not found: '${cmd}'. Type 'help' to see available commands.`,
          'muted'
        );
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.termMode));
  });

  document.querySelectorAll('[data-shell-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => {
      setMode('shell');
      runShellCommand(chip.dataset.shellCmd);
      input.focus();
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runShellCommand(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      historyIdx = Math.max(0, historyIdx - 1);
      input.value = history[historyIdx] || '';
    } else if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault();
      historyIdx = Math.min(history.length, historyIdx + 1);
      input.value = history[historyIdx] || '';
    }
  });
}

// ============================================================================
// Direct Contact Form (Accessible :user-invalid + Web3Forms / mailto fallback)
// ============================================================================

function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('cf-submit');
  const statusEl = document.getElementById('cf-status');
  if (!form || !submitBtn || !statusEl) return;

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const fields = [...form.querySelectorAll('input:not([type="checkbox"]), textarea')];

  function linkError(el, shown) {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  function syncFieldAria(el, forceCheck = false) {
    const invalid = supportsUserInvalid
      ? (forceCheck ? !el.validity.valid : el.matches(':user-invalid'))
      : (forceCheck || el.classList.contains('user-invalid-fallback')) && !el.validity.valid;

    if (!supportsUserInvalid && (forceCheck || el.dataset.touched === '1')) {
      el.classList.toggle('user-invalid-fallback', !el.validity.valid);
    }

    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(el, invalid);
  }

  fields.forEach((el) => {
    el.addEventListener('blur', () => {
      el.dataset.touched = '1';
      syncFieldAria(el);
    });
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true' || el.dataset.touched === '1') {
        syncFieldAria(el);
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    statusEl.textContent = '';
    statusEl.removeAttribute('data-state');

    let firstInvalid = null;
    fields.forEach((el) => {
      el.dataset.touched = '1';
      if (!supportsUserInvalid) {
        el.classList.toggle('user-invalid-fallback', !el.validity.valid);
      }
      if (!el.validity.valid && !firstInvalid) {
        firstInvalid = el;
      }
      syncFieldAria(el, true);
    });

    if (firstInvalid) {
      form.reportValidity();
      firstInvalid.focus();
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const botcheck = form.elements.botcheck?.checked || false;
    if (botcheck) return;

    // Graceful mailto fallback while Web3Forms access key is not configured
    if (!CONTACT_FORM_CONFIG.web3formsAccessKey) {
      const subject = encodeURIComponent(`[Portfólio] Contato de ${name}`);
      const body = encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\n\n${message}`);
      statusEl.textContent = dict.formMailtoFallback;
      window.location.href = `mailto:rezendepauloh@gmail.com?subject=${subject}&body=${body}`;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = dict.formSending;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: CONTACT_FORM_CONFIG.web3formsAccessKey,
          subject: `[Portfólio] Mensagem de ${name}`,
          from_name: name,
          name,
          email,
          message,
          botcheck: ''
        })
      });

      const result = await response.json();
      if (response.ok && result.success) {
        statusEl.textContent = dict.formSent;
        showToast(dict.formSent);
        form.reset();
        fields.forEach((el) => {
          delete el.dataset.touched;
          el.classList.remove('user-invalid-fallback');
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
        });
      } else {
        statusEl.dataset.state = 'error';
        statusEl.textContent = dict.formError;
      }
    } catch (_) {
      statusEl.dataset.state = 'error';
      statusEl.textContent = dict.formError;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = TRANSLATIONS[currentLang].formSubmit;
    }
  });
}

// ============================================================================
// Bootstrap
// ============================================================================

applyTheme(currentTheme, { persist: false, notify: false });
applyLanguage(currentLang, { persist: false, notify: false });
initDesktopSidebar();
initControls();
initDrawer();
initScrollspy();
initCommandPalette();
initHeroTerminal();
initProjectModal();
initGitHubStats();
initContactForm();
initPixelField();
initClock();
initSfx();
registerPwa();
