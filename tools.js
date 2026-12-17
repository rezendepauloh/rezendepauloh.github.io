// ============================================================================
// Paulo Henrique Rezende — ~/tools Client-Side Utility Suite
// ============================================================================

import { sfx, initSfx, registerPwa } from './sfx.js';
import { renderAdaptiveNav, renderSiteFooter } from './nav.js';

const TOOLS_NAV_SECTIONS = [
  { id: 'passgen', path: 'passgen', label: { pt: 'Senhas', en: 'Passwords' } },
  { id: 'imgtool', path: 'imgconv', label: { pt: 'Imagens', en: 'Images' } },
  { id: 'cidr', path: 'cidr', label: { pt: 'Sub-redes', en: 'Subnets' } },
  { id: 'devkit', path: 'devkit', label: { pt: 'Kit Dev', en: 'Dev Kit' } },
  { id: 'hashtool', path: 'hash', label: { pt: 'Hash', en: 'Hash' } },
  { id: 'crypto', path: 'crypto', label: { pt: 'Criptografia', en: 'Encrypt' } },
  { id: 'converter', path: 'convert', label: { pt: 'Conversor', en: 'Converter' } },
  { id: 'datetime', path: 'datetime', label: { pt: 'Data & Hora', en: 'Date & Time' } },
  { id: 'color', path: 'color', label: { pt: 'Cores', en: 'Colors' } },
  { id: 'difftool', path: 'diff', label: { pt: 'Diff', en: 'Diff' } },
  { id: 'regextool', path: 'regex', label: { pt: 'Regex', en: 'Regex' } }
];

const TRANSLATIONS = {
  pt: {
    docTitle: 'Ferramentas Web — Paulo Henrique Rezende | ~/tools',
    skipToContent: 'Pular para o conteúdo principal',
    openMenuLabel: 'Abrir menu de navegação',
    closeMenuLabel: 'Fechar menu',
    collapseSidebarLabel: 'Recolher menu lateral',
    expandSidebarLabel: 'Expandir menu lateral',
    navDrawerLabel: 'Menu de navegação',
    mobileNavLabel: 'Navegação mobile',
    toolsNavAria: 'Navegação de ferramentas',
    sidebarAria: 'Painel lateral e navegação',
    toggleLangAria: 'Alternar idioma para inglês',
    openCmdAria: 'Abrir paleta de comandos (Ctrl+K)',
    closeCmdAria: 'Fechar paleta de comandos',
    selectLangAria: 'Selecionar idioma',
    selectThemeAria: 'Selecionar tema de cores',
    sfxToggleAria: 'Ativar ou desativar sons 8-bit',

    toolsRoleSub: 'Toolkit Web · Local-First',
    toolsLocalBadge: '100% LOCAL · OFFLINE PWA',
    cmdTriggerText: 'Menu rápido...',
    toolsNavLabel: 'FERRAMENTAS // TOOLS',
    backPortfolio: 'Portfólio',
    backPortfolioFull: '← Voltar ao Portfólio',
    navPassgen: 'Senhas',
    navImgtool: 'Imagens',
    navCidr: 'Sub-redes',
    navDevkit: 'Kit Dev',
    navHash: 'Hash',
    navCrypto: 'Criptografia',
    navConverter: 'Conversor',
    navDatetime: 'Data & Hora',
    navColor: 'Cores',
    navDiff: 'Diff',
    navRegex: 'Regex',
    toolsSearchLabel: 'Filtrar ferramentas',
    toolsSearchPlaceholder: 'Buscar ferramenta (ex.: aes, cidr, webp, md5, diff, regex)...',
    toolsFavOnly: 'Favoritos',
    toolsEmptyMsg: 'Nenhuma ferramenta encontrada com esse filtro.',
    toolsClearFilter: 'Mostrar todas as ferramentas',
    favAddLabel: 'Favoritar',
    favRemoveLabel: 'Favorito',
    cmdToggleSfx: 'Alternar sons 8-bit (SFX)',
    langLabel: 'IDIOMA // LANG',
    themeLabel: 'TEMA // OMARCHY',

    toolsKicker: 'UTILITY BELT // CLIENT-SIDE',
    toolsPrivacyNote: 'Privacidade total (nada sai do seu navegador)',
    toolsTitlePrefix: 'Ferramentas',
    toolsSubtitle: 'Utilitários práticos para o dia a dia de engenharia, infraestrutura e produtividade — rodando localmente no navegador com Web Crypto, Canvas e JS puro.',

    pgTitle: 'Gerador de Senhas & Passphrases',
    pgSubtitle: 'Geração criptograficamente segura via <code>crypto.getRandomValues()</code>, com cálculo real de entropia em bits.',
    pgModeAria: 'Modo de geração',
    pgModePassword: 'Senha Aleatória',
    pgModePassphrase: 'Passphrase',
    pgRegenerate: 'Gerar Nova',
    pgCopy: 'Copiar',
    pgLengthLabel: 'Tamanho da senha',
    pgUpper: 'Maiúsculas (A-Z)',
    pgLower: 'Minúsculas (a-z)',
    pgDigits: 'Números (0-9)',
    pgSymbols: 'Símbolos (!@#$...)',
    pgNoAmbig: 'Evitar ambíguos (0O1lI)',
    pgWordsLabel: 'Quantidade de palavras',
    pgSepLabel: 'Separador',
    pgCap: 'Capitalizar',
    pgAddNum: 'Incluir número',
    pgWeak: 'FRACA',
    pgFair: 'MODERADA',
    pgStrong: 'FORTE',
    pgVeryStrong: 'MUITO FORTE',

    imgTitle: 'Compressor & Conversor de Imagens',
    imgSubtitle: 'Converta para WebP, JPG ou PNG, redimensione e reduza o tamanho do arquivo via Canvas API.',
    imgDropTitle: 'Clique para escolher ou arraste uma imagem aqui',
    imgDropHint: 'PNG, JPG, WebP · Processado localmente (nenhum arquivo é enviado)',
    imgFormatLabel: 'Formato de saída',
    imgMaxWLabel: 'Largura máxima',
    imgOrigSize: 'Original',
    imgQualityLabel: 'Qualidade',
    imgStatFile: 'Arquivo',
    imgStatDims: 'Dimensões',
    imgStatOrig: 'Original',
    imgStatNew: 'Convertido',
    imgStatSaved: 'Economia',
    imgDownload: 'Baixar Imagem ↓',
    imgReset: 'Limpar',
    imgLarger: 'maior',
    imgSmaller: 'menor',
    imgInvalidFile: 'Selecione um arquivo de imagem válido (PNG, JPG, WebP, GIF).',

    cidrTitle: 'Calculadora de Sub-redes IPv4 / CIDR',
    cidrSubtitle: 'Calcule rede, broadcast, máscara, wildcard, faixa de hosts utilizáveis e representação binária instantaneamente.',
    cidrIpLabel: 'Endereço IPv4 (ou IP/CIDR)',
    cidrPrefixLabel: 'Prefixo (/CIDR)',
    cidrCopy: 'Copiar Resumo',
    cidrNet: 'Endereço de Rede',
    cidrBcast: 'Broadcast',
    cidrMask: 'Máscara de Sub-rede',
    cidrWildcard: 'Wildcard Mask',
    cidrRange: 'Faixa de Hosts Úteis',
    cidrHosts: 'Total de Hosts Úteis',
    cidrType: 'Escopo / Classe',
    cidrBin: 'Máscara (Binário)',
    cidrInvalid: 'Endereço IPv4 inválido. Use o formato 0-255 em 4 octetos (ex.: 192.168.10.42).',
    cidrPrivate: 'Privado (RFC 1918)',
    cidrPublic: 'Público',
    cidrLoopback: 'Loopback',
    cidrCgnat: 'CGNAT (RFC 6598)',
    cidrLinkLocal: 'Link-Local (APIPA)',
    cidrMulticast: 'Multicast',

    dkTitle: 'Kit Dev Rápido (JSON · Base64 · UUID)',
    dkSubtitle: 'Ferramentas essenciais do dia a dia sem anúncios e sem enviar payloads sensíveis para sites de terceiros.',
    dkTabsAria: 'Selecionar ferramenta Dev',
    dkJsonLabel: 'Entrada JSON',
    dkJsonFormat: 'Formatar (2 espaços)',
    dkJsonMinify: 'Minificar',
    dkCopy: 'Copiar',
    dkClear: 'Limpar',
    dkJsonValid: 'JSON válido e formatado.',
    dkJsonMinified: 'JSON válido e minificado.',
    dkJsonEmpty: 'Cole um JSON para formatar ou validar.',
    dkJsonInvalid: 'JSON inválido:',
    dkInputLabel: 'Entrada',
    dkOutputLabel: 'Resultado',
    dkB64Done: 'Conversão concluída.',
    dkB64Invalid: 'Não foi possível decodificar o texto informado.',
    dkUuid1: 'Gerar 1 UUID',
    dkUuid5: 'Gerar 5',
    dkUuid10: 'Gerar 10',
    dkCopyAll: 'Copiar Todos',

    hashTitle: 'Hash & Comparador de Checksum',
    hashSubtitle: 'Gere e verifique hashes MD5, SHA-1, SHA-256, SHA-384 e SHA-512 de textos ou arquivos, ou compare dois hashes diretamente.',
    hashTabsAria: 'Modo da ferramenta de hash',
    hashTabText: 'Texto',
    hashTabFile: 'Arquivo',
    hashTabCompare: 'Comparar 2 Hashes',
    hashTextLabel: 'Texto para gerar hash',
    hashTextPlaceholder: 'Digite ou cole seu texto aqui...',
    hashFileDrop: 'Clique para escolher ou arraste qualquer arquivo aqui',
    hashFileHint: 'Ideal para conferir checksum de ISOs, instaladores, ZIPs e scripts — 100% local',
    hashEncLabel: 'Codificação do digest',
    hashExpectedLabel: 'Verificar contra um hash esperado (opcional)',
    hashExpectedPlaceholder: 'Cole aqui o MD5 / SHA-256 / SHA-512 esperado...',
    hashCmpALabel: 'Hash A (Original / Esperado)',
    hashCmpAPlaceholder: 'Cole o primeiro hash...',
    hashCmpBLabel: 'Hash B (Calculado / Recebido)',
    hashCmpBPlaceholder: 'Cole o segundo hash...',
    hashCmpIgnoreCase: 'Ignorar maiúsculas/minúsculas',
    hashMatchAuto: (algo) => `✓ CONFERE — Hash idêntico ao algoritmo ${algo}!`,
    hashMismatchAuto: '✗ NÃO CONFERE — O hash informado não corresponde a nenhum algoritmo acima.',
    hashCmpMatch: (len, guess) => `✓ IDÊNTICOS — Os dois hashes conferem (${len} caracteres${guess ? ` · provável ${guess}` : ''}).`,
    hashCmpDiffLen: (la, lb) => `✗ DIFERENTES — Tamanhos distintos (Hash A: ${la} chars, Hash B: ${lb} chars).`,
    hashCmpDiffPos: (pos, len) => `✗ DIFERENTES — Divergência encontrada no caractere #${pos} (tamanho: ${len}).`,
    hashFileReady: (name, size) => `Arquivo carregado: ${name} (${size})`,
    hashComputing: 'Calculando hashes...',

    crTitle: 'Criptografar & Descriptografar Texto',
    crSubtitle: 'Criptografia simétrica moderna no navegador com <code>AES-256-GCM</code> / <code>AES-128-GCM</code> / <code>AES-256-CBC</code> e derivação de chave <code>PBKDF2-SHA256</code> (salt e IV aleatórios).',
    crEncHeading: 'CRIPTOGRAFAR // ENCRYPT',
    crDecHeading: 'DESCRIPTOGRAFAR // DECRYPT',
    crPlainLabel: 'Seu texto original',
    crPlainPlaceholder: 'Digite o texto que deseja proteger...',
    crKeyLabel: 'Chave secreta (senha)',
    crKeyPlaceholder: 'Sua senha secreta...',
    crAlgoLabel: 'Algoritmo',
    crAlgoAuto: 'Auto (detectar)',
    crShow: 'Ver',
    crHide: 'Ocultar',
    crEncBtn: 'Criptografar →',
    crDecBtn: 'Descriptografar',
    crCipherOutLabel: 'Texto criptografado (Base64)',
    crCipherInLabel: 'Texto criptografado (Base64)',
    crCipherInPlaceholder: 'Cole aqui o texto criptografado...',
    crPlainOutLabel: 'Texto descriptografado',
    crMissingText: 'Informe o texto para processar.',
    crMissingKey: 'Informe uma chave secreta.',
    crEncDone: (algo) => `Texto criptografado com ${algo}.`,
    crDecDone: (algo) => `Descriptografado com sucesso (${algo}).`,
    crDecWrongAlgo: (expected) => `Algoritmo incorreto: este texto foi cifrado com ${expected}.`,
    crDecFailed: 'Falha ao descriptografar. Verifique se a senha secreta e o texto estão corretos.',
    crNoSubtle: 'Web Crypto API indisponível (requer HTTPS ou localhost).',

    cvTitle: 'Conversor Universal (JSON · YAML · TOML · XML · MD/HTML)',
    cvSubtitle: 'Converta livremente entre JSON, YAML, TOML e XML (todas as combinações) ou entre Markdown e HTML.',
    cvTabsAria: 'Tipo de conversão',
    cvFromLabel: 'De (Entrada)',
    cvToLabel: 'Para (Saída)',
    cvSwapAria: 'Inverter formatos',
    cvSample: 'Exemplo',
    cvConvertBtn: 'Converter →',
    cvMdDirAria: 'Direção Markdown HTML',
    cvPreviewLabel: 'PRÉVIA RENDERIZADA',
    cvDone: (from, to) => `Convertido de ${from.toUpperCase()} para ${to.toUpperCase()}.`,
    cvError: (msg) => `Erro na conversão: ${msg}`,
    cvEmpty: 'Cole um conteúdo na entrada para converter.',

    dtTitle: 'Conversor de Data & Hora',
    dtSubtitle: 'Converta datas e timestamps entre ISO 8601, SQL (ISO 9075), RFC 3339, UTC, Unix, milissegundos, Mongo ObjectID e Excel.',
    dtInputLabel: 'Data, timestamp ou ObjectID (vazio = relógio ao vivo)',
    dtInputPlaceholder: 'Ex.: 2026-12-13T10:45:00-04:00 ou 1797173028',
    dtFormatLabel: 'Formato de entrada',
    dtFmtAuto: 'Auto (detectar)',
    dtNowBtn: 'Agora',
    dtInvalid: 'Não foi possível interpretar essa data/timestamp no formato escolhido.',

    clTitle: 'Conversor de Cores',
    clSubtitle: 'Converta cores em tempo real entre HEX, RGB, HSL, HWB, OKLCH, CMYK e nome CSS mais próximo, com contraste WCAG.',
    clNameAlgo: 'Nome CSS',

    dfTitle: 'Diff de Texto & Código',
    dfSubtitle: 'Compare duas versões de texto, JSON, scripts ou arquivos de configuração linha por linha com destaque de adições e remoções.',
    dfIgnoreWs: 'Ignorar espaços',
    dfIgnoreCase: 'Ignorar maiúsculas',
    dfLabelA: 'Texto Original (A)',
    dfLabelB: 'Texto Modificado (B)',
    dfSwap: '⇄ Inverter A/B',
    dfCopyPatch: 'Copiar Diff',
    dfNoDiff: 'Os dois textos são idênticos.',

    rxTitle: 'Testador de Regex ao Vivo',
    rxSubtitle: 'Teste expressões regulares em tempo real com destaque de ocorrências, inspeção de grupos de captura e presets prontos.',
    rxPatternLabel: 'Expressão Regular (Pattern)',
    rxTextLabel: 'Texto de teste',
    rxHighlightLabel: 'OCORRÊNCIAS DESTACADAS',
    rxGroupsLabel: 'DETALHES & GRUPOS CAPTURADOS',
    rxCount: (n) => `${n} ${n === 1 ? 'ocorrência' : 'ocorrências'}`,
    rxInvalid: (msg) => `Regex inválida: ${msg}`,

    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS',
    backToTop: '↑ Topo',

    cmdDialogTitle: 'Paleta de comandos',
    cmdPlaceholder: 'Ir para ferramenta, portfólio ou trocar tema...',
    cmdHintNav: 'navegar',
    cmdHintRun: 'executar',
    cmdHintClose: 'fechar',
    cmdEmpty: 'Nenhum comando encontrado.',
    cmdGroupNav: 'IR PARA',
    cmdGroupTheme: 'TEMA',
    cmdGroupAction: 'AÇÃO',
    cmdToggleSidebar: 'Alternar menu lateral (Ctrl+B)',

    toastCopied: 'Copiado para a área de transferência!',
    toastLangSwitched: 'Idioma alterado para Português (BR)',
    toastThemeSwitched: 'Tema aplicado:',
    announceSidebarCollapsed: 'Menu lateral recolhido',
    announceSidebarExpanded: 'Menu lateral expandido'
  },

  en: {
    docTitle: 'Web Tools — Paulo Henrique Rezende | ~/tools',
    skipToContent: 'Skip to main content',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close menu',
    collapseSidebarLabel: 'Collapse sidebar',
    expandSidebarLabel: 'Expand sidebar',
    navDrawerLabel: 'Navigation menu',
    mobileNavLabel: 'Mobile navigation',
    toolsNavAria: 'Tools navigation',
    sidebarAria: 'Sidebar and navigation',
    toggleLangAria: 'Switch language to Portuguese',
    openCmdAria: 'Open command palette (Ctrl+K)',
    closeCmdAria: 'Close command palette',
    selectLangAria: 'Select language',
    selectThemeAria: 'Select color theme',
    sfxToggleAria: 'Toggle 8-bit sound effects',

    toolsRoleSub: 'Web Toolkit · Local-First',
    toolsLocalBadge: '100% LOCAL · OFFLINE PWA',
    cmdTriggerText: 'Quick menu...',
    toolsNavLabel: 'TOOLS // UTILITIES',
    backPortfolio: 'Portfolio',
    backPortfolioFull: '← Back to Portfolio',
    navPassgen: 'Passwords',
    navImgtool: 'Images',
    navCidr: 'Subnets',
    navDevkit: 'Dev Kit',
    navHash: 'Hash',
    navCrypto: 'Encrypt',
    navConverter: 'Converter',
    navDatetime: 'Date & Time',
    navColor: 'Colors',
    navDiff: 'Diff',
    navRegex: 'Regex',
    toolsSearchLabel: 'Filter tools',
    toolsSearchPlaceholder: 'Search tools (e.g. aes, cidr, webp, md5, diff, regex)...',
    toolsFavOnly: 'Favorites',
    toolsEmptyMsg: 'No tools match that filter.',
    toolsClearFilter: 'Show all tools',
    favAddLabel: 'Favorite',
    favRemoveLabel: 'Favorited',
    cmdToggleSfx: 'Toggle 8-bit sounds (SFX)',
    langLabel: 'LANGUAGE // LANG',
    themeLabel: 'THEME // OMARCHY',

    toolsKicker: 'UTILITY BELT // CLIENT-SIDE',
    toolsPrivacyNote: 'Full privacy (nothing leaves your browser)',
    toolsTitlePrefix: 'Web Tools',
    toolsSubtitle: 'Practical utilities for daily engineering, infrastructure, and productivity — running locally in your browser with Web Crypto, Canvas, and vanilla JS.',

    pgTitle: 'Password & Passphrase Generator',
    pgSubtitle: 'Cryptographically secure generation via <code>crypto.getRandomValues()</code>, with real entropy in bits.',
    pgModeAria: 'Generation mode',
    pgModePassword: 'Random Password',
    pgModePassphrase: 'Passphrase',
    pgRegenerate: 'Regenerate',
    pgCopy: 'Copy',
    pgLengthLabel: 'Password length',
    pgUpper: 'Uppercase (A-Z)',
    pgLower: 'Lowercase (a-z)',
    pgDigits: 'Numbers (0-9)',
    pgSymbols: 'Symbols (!@#$...)',
    pgNoAmbig: 'Avoid ambiguous (0O1lI)',
    pgWordsLabel: 'Number of words',
    pgSepLabel: 'Separator',
    pgCap: 'Capitalize',
    pgAddNum: 'Include number',
    pgWeak: 'WEAK',
    pgFair: 'FAIR',
    pgStrong: 'STRONG',
    pgVeryStrong: 'VERY STRONG',

    imgTitle: 'Image Compressor & Converter',
    imgSubtitle: 'Convert to WebP, JPG, or PNG, resize, and reduce file size locally in your browser via Canvas API.',
    imgDropTitle: 'Click to choose or drop an image here',
    imgDropHint: 'PNG, JPG, WebP · Processed locally (zero uploads)',
    imgFormatLabel: 'Output format',
    imgMaxWLabel: 'Max width',
    imgOrigSize: 'Original',
    imgQualityLabel: 'Quality',
    imgStatFile: 'File',
    imgStatDims: 'Dimensions',
    imgStatOrig: 'Original',
    imgStatNew: 'Converted',
    imgStatSaved: 'Savings',
    imgDownload: 'Download Image ↓',
    imgReset: 'Clear',
    imgLarger: 'larger',
    imgSmaller: 'smaller',
    imgInvalidFile: 'Please select a valid image file (PNG, JPG, WebP, GIF).',

    cidrTitle: 'IPv4 / CIDR Subnet Calculator',
    cidrSubtitle: 'Compute network, broadcast, subnet mask, wildcard, usable host range, and binary mask instantly.',
    cidrIpLabel: 'IPv4 Address (or IP/CIDR)',
    cidrPrefixLabel: 'Prefix (/CIDR)',
    cidrCopy: 'Copy Summary',
    cidrNet: 'Network Address',
    cidrBcast: 'Broadcast',
    cidrMask: 'Subnet Mask',
    cidrWildcard: 'Wildcard Mask',
    cidrRange: 'Usable Host Range',
    cidrHosts: 'Usable Hosts',
    cidrType: 'Scope / Class',
    cidrBin: 'Mask (Binary)',
    cidrInvalid: 'Invalid IPv4 address. Use 4 octets between 0–255 (e.g., 192.168.10.42).',
    cidrPrivate: 'Private (RFC 1918)',
    cidrPublic: 'Public',
    cidrLoopback: 'Loopback',
    cidrCgnat: 'CGNAT (RFC 6598)',
    cidrLinkLocal: 'Link-Local (APIPA)',
    cidrMulticast: 'Multicast',

    dkTitle: 'Quick Dev Kit (JSON · Base64 · UUID)',
    dkSubtitle: 'Everyday developer utilities with zero ads and without sending sensitive payloads to third-party servers.',
    dkTabsAria: 'Select Dev tool',
    dkJsonLabel: 'JSON Input',
    dkJsonFormat: 'Format (2 spaces)',
    dkJsonMinify: 'Minify',
    dkCopy: 'Copy',
    dkClear: 'Clear',
    dkJsonValid: 'Valid JSON formatted.',
    dkJsonMinified: 'Valid JSON minified.',
    dkJsonEmpty: 'Paste JSON to format or validate.',
    dkJsonInvalid: 'Invalid JSON:',
    dkInputLabel: 'Input',
    dkOutputLabel: 'Output',
    dkB64Done: 'Conversion completed.',
    dkB64Invalid: 'Could not decode the provided input.',
    dkUuid1: 'Generate 1 UUID',
    dkUuid5: 'Generate 5',
    dkUuid10: 'Generate 10',
    dkCopyAll: 'Copy All',

    hashTitle: 'Hash & Checksum Comparator',
    hashSubtitle: 'Generate and verify MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes for text or files, or compare two hashes directly.',
    hashTabsAria: 'Hash tool mode',
    hashTabText: 'Text',
    hashTabFile: 'File',
    hashTabCompare: 'Compare 2 Hashes',
    hashTextLabel: 'Text to hash',
    hashTextPlaceholder: 'Type or paste your text here...',
    hashFileDrop: 'Click to choose or drop any file here',
    hashFileHint: 'Great for verifying ISO, installer, ZIP, and script checksums — 100% local',
    hashEncLabel: 'Digest encoding',
    hashExpectedLabel: 'Verify against an expected hash (optional)',
    hashExpectedPlaceholder: 'Paste expected MD5 / SHA-256 / SHA-512 here...',
    hashCmpALabel: 'Hash A (Original / Expected)',
    hashCmpAPlaceholder: 'Paste first hash...',
    hashCmpBLabel: 'Hash B (Computed / Received)',
    hashCmpBPlaceholder: 'Paste second hash...',
    hashCmpIgnoreCase: 'Ignore case (uppercase/lowercase)',
    hashMatchAuto: (algo) => `✓ MATCH — Hash matches ${algo}!`,
    hashMismatchAuto: '✗ MISMATCH — The expected hash does not match any computed digest above.',
    hashCmpMatch: (len, guess) => `✓ MATCH — Both hashes are identical (${len} chars${guess ? ` · likely ${guess}` : ''}).`,
    hashCmpDiffLen: (la, lb) => `✗ MISMATCH — Different lengths (Hash A: ${la} chars, Hash B: ${lb} chars).`,
    hashCmpDiffPos: (pos, len) => `✗ MISMATCH — First difference at character #${pos} (length: ${len}).`,
    hashFileReady: (name, size) => `Loaded file: ${name} (${size})`,
    hashComputing: 'Computing hashes...',

    crTitle: 'Encrypt & Decrypt Text',
    crSubtitle: 'Modern symmetric encryption in the browser using <code>AES-256-GCM</code> / <code>AES-128-GCM</code> / <code>AES-256-CBC</code> with <code>PBKDF2-SHA256</code> key derivation (random salt & IV).',
    crEncHeading: 'ENCRYPT',
    crDecHeading: 'DECRYPT',
    crPlainLabel: 'Your text',
    crPlainPlaceholder: 'Type the text you want to encrypt...',
    crKeyLabel: 'Secret key (password)',
    crKeyPlaceholder: 'Your secret key...',
    crAlgoLabel: 'Algorithm',
    crAlgoAuto: 'Auto (detect)',
    crShow: 'Show',
    crHide: 'Hide',
    crEncBtn: 'Encrypt →',
    crDecBtn: 'Decrypt',
    crCipherOutLabel: 'Encrypted text (Base64)',
    crCipherInLabel: 'Encrypted text (Base64)',
    crCipherInPlaceholder: 'Paste encrypted text here...',
    crPlainOutLabel: 'Decrypted text',
    crMissingText: 'Please enter text to process.',
    crMissingKey: 'Please enter a secret key.',
    crEncDone: (algo) => `Text encrypted with ${algo}.`,
    crDecDone: (algo) => `Successfully decrypted (${algo}).`,
    crDecWrongAlgo: (expected) => `Algorithm mismatch: this payload was encrypted with ${expected}.`,
    crDecFailed: 'Decryption failed. Please check the secret key and ciphertext.',
    crNoSubtle: 'Web Crypto API unavailable (requires HTTPS or localhost).',

    cvTitle: 'Universal Converter (JSON · YAML · TOML · XML · MD/HTML)',
    cvSubtitle: 'Convert freely between JSON, YAML, TOML, and XML (all combinations) or between Markdown and HTML.',
    cvTabsAria: 'Converter mode',
    cvFromLabel: 'From (Input)',
    cvToLabel: 'To (Output)',
    cvSwapAria: 'Swap formats',
    cvSample: 'Sample',
    cvConvertBtn: 'Convert →',
    cvMdDirAria: 'Markdown HTML direction',
    cvPreviewLabel: 'RENDERED PREVIEW',
    cvDone: (from, to) => `Converted from ${from.toUpperCase()} to ${to.toUpperCase()}.`,
    cvError: (msg) => `Conversion error: ${msg}`,
    cvEmpty: 'Paste input content to convert.',

    dtTitle: 'Date-Time Converter',
    dtSubtitle: 'Convert dates and timestamps across ISO 8601, SQL (ISO 9075), RFC 3339, UTC, Unix, milliseconds, Mongo ObjectID, and Excel.',
    dtInputLabel: 'Date, timestamp, or ObjectID (empty = live clock)',
    dtInputPlaceholder: 'e.g. 2026-12-13T10:45:00-04:00 or 1797173028',
    dtFormatLabel: 'Input format',
    dtFmtAuto: 'Auto (detect)',
    dtNowBtn: 'Now',
    dtInvalid: 'Could not parse that date/timestamp with the selected format.',

    clTitle: 'Color Converter',
    clSubtitle: 'Convert colors live across HEX, RGB, HSL, HWB, OKLCH, CMYK, and nearest CSS name, with WCAG contrast ratios.',
    clNameAlgo: 'CSS Name',

    dfTitle: 'Text & Code Diff',
    dfSubtitle: 'Compare two versions of text, JSON, scripts, or config files line by line with highlighted additions and deletions.',
    dfIgnoreWs: 'Ignore whitespace',
    dfIgnoreCase: 'Ignore case',
    dfLabelA: 'Original Text (A)',
    dfLabelB: 'Modified Text (B)',
    dfSwap: '⇄ Swap A/B',
    dfCopyPatch: 'Copy Diff',
    dfNoDiff: 'Both texts are identical.',

    rxTitle: 'Live Regex Tester',
    rxSubtitle: 'Test regular expressions in real time with highlighted matches, capture group inspection, and quick presets.',
    rxPatternLabel: 'Regular Expression (Pattern)',
    rxTextLabel: 'Test string',
    rxHighlightLabel: 'HIGHLIGHTED MATCHES',
    rxGroupsLabel: 'MATCH DETAILS & CAPTURE GROUPS',
    rxCount: (n) => `${n} ${n === 1 ? 'match' : 'matches'}`,
    rxInvalid: (msg) => `Invalid regex: ${msg}`,

    footerCopy: 'Paulo Henrique Gonçalves Rezende · Campo Grande, MS',
    backToTop: '↑ Top',

    cmdDialogTitle: 'Command palette',
    cmdPlaceholder: 'Jump to tool, portfolio, or switch theme...',
    cmdHintNav: 'navigate',
    cmdHintRun: 'run',
    cmdHintClose: 'close',
    cmdEmpty: 'No matching commands.',
    cmdGroupNav: 'JUMP TO',
    cmdGroupTheme: 'THEME',
    cmdGroupAction: 'ACTION',
    cmdToggleSidebar: 'Toggle sidebar (Ctrl+B)',

    toastCopied: 'Copied to clipboard!',
    toastLangSwitched: 'Language switched to English (US)',
    toastThemeSwitched: 'Theme applied:',
    announceSidebarCollapsed: 'Sidebar collapsed',
    announceSidebarExpanded: 'Sidebar expanded'
  }
};

const THEMES = {
  'tokyo-night': { name: 'Tokyo Night', scheme: 'dark', metaColor: '#1a1b26' },
  hackerman: { name: 'Hackerman', scheme: 'dark', metaColor: '#0b0c16' },
  catppuccin: { name: 'Catppuccin Mocha', scheme: 'dark', metaColor: '#1e1e2e' },
  everforest: { name: 'Everforest', scheme: 'dark', metaColor: '#2d353b' },
  kanagawa: { name: 'Kanagawa', scheme: 'dark', metaColor: '#1f1f28' },
  'flexoki-light': { name: 'Flexoki Light', scheme: 'light', metaColor: '#fffcf0' }
};

const SECTION_PATHS = {
  'tools-top': '~/tools',
  passgen: '~/tools/passgen',
  imgtool: '~/tools/imgconv',
  cidr: '~/tools/cidr',
  devkit: '~/tools/devkit',
  hashtool: '~/tools/hash',
  crypto: '~/tools/crypto',
  converter: '~/tools/convert',
  datetime: '~/tools/datetime',
  color: '~/tools/color',
  difftool: '~/tools/diff',
  regextool: '~/tools/regex'
};

// Curated 128-word easy-to-type list for passphrases (7 bits/word)
const PASSPHRASE_WORDS = [
  'alpha', 'amber', 'anchor', 'atlas', 'aurora', 'badge', 'bamboo', 'beacon',
  'binary', 'bison', 'blaze', 'breeze', 'bridge', 'bronze', 'buffer', 'cactus',
  'canyon', 'carbon', 'cedar', 'cipher', 'circuit', 'cloud', 'cobalt', 'comet',
  'compass', 'copper', 'coral', 'cosmic', 'crater', 'crystal', 'cyber', 'delta',
  'docker', 'dragon', 'drift', 'echo', 'ember', 'emerald', 'engine', 'falcon',
  'fiber', 'fjord', 'flint', 'forest', 'forge', 'fossil', 'frost', 'fusion',
  'galaxy', 'garnet', 'glacier', 'granite', 'harbor', 'helium', 'horizon', 'hydra',
  'indigo', 'island', 'ivory', 'jaguar', 'jasper', 'kernel', 'krypton', 'lagoon',
  'lambda', 'lantern', 'laser', 'laurel', 'ledger', 'linux', 'lotus', 'lunar',
  'magnet', 'mango', 'mantra', 'marble', 'matrix', 'meadow', 'mercury', 'meteor',
  'mint', 'mirror', 'mocha', 'module', 'monarch', 'nebula', 'neon', 'nexus',
  'nimbus', 'nordic', 'nova', 'oasis', 'obsidian', 'ocean', 'omega', 'onyx',
  'orbit', 'orchid', 'osprey', 'oxygen', 'packet', 'panda', 'panther', 'pebble',
  'phoenix', 'photon', 'pixel', 'planet', 'plasma', 'portal', 'prism', 'pulse',
  'python', 'quartz', 'quasar', 'radar', 'raven', 'redwood', 'reef', 'rocket',
  'router', 'rust', 'safari', 'saturn', 'server', 'shadow', 'signal', 'silver'
];

// State
let currentLang = document.documentElement.dataset.lang === 'en' ? 'en' : 'pt';
let currentTheme = document.documentElement.dataset.theme || 'tokyo-night';
let sidebarCollapsed = document.documentElement.dataset.sidebar === 'collapsed';
let toastTimer = null;

// DOM refs
const srAnnouncer = document.getElementById('sr-announcer');
const toastEl = document.getElementById('toast');
const waybarCwd = document.getElementById('waybar-cwd');
const waybarThemeLabel = document.getElementById('waybar-theme-label');
const waybarClock = document.getElementById('waybar-clock');
const desktopSidebar = document.getElementById('desktop-sidebar');
const sidebarToggleBtn = document.getElementById('sidebar-toggle');

// ============================================================================
// Utilities: Toast, Clipboard, Announcements, Secure Random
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
  }, 2600);
}

async function copyText(text) {
  if (!text) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(TRANSLATIONS[currentLang].toastCopied);
    sfx.confirm();
  } catch (_) {
    /* ignore clipboard permission errors */
  }
}

function secureRandomInt(max) {
  if (max <= 0) return 0;
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let val = 0;
  do {
    crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= limit);
  return val % max;
}

// ============================================================================
// Localization, Theme, Sidebar & Drawer
// ============================================================================

let onLangChangeCallbacks = [];

function applyLanguage(lang, { persist = true, notify = false } = {}) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  const dict = TRANSLATIONS[lang];

  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.documentElement.dataset.lang = lang;
  document.title = dict.docTitle;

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

  syncSidebarToggleUi();
  renderAdaptiveNav({
    pageId: 'tools',
    lang: currentLang,
    groupLabel: { pt: 'FERRAMENTAS // TOOLS', en: 'TOOLS // UTILITIES' },
    sections: TOOLS_NAV_SECTIONS,
    onDrawerLinkClick: () => {
      const d = document.getElementById('mobile-drawer');
      const sc = d?.querySelector('.drawer-scroller');
      if (d?.open && sc) sc.scrollTo({ left: sc.offsetWidth, behavior: 'auto' });
    }
  });
  renderSiteFooter({ pageId: 'tools', lang: currentLang });
  onLangChangeCallbacks.forEach((fn) => fn());

  if (persist) {
    try {
      localStorage.setItem('phr-lang', lang);
    } catch (_) { /* ignore */ }
  }

  if (notify) {
    showToast(dict.toastLangSwitched);
  }
}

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
    } catch (_) { /* ignore */ }
  }

  if (notify) {
    showToast(`${TRANSLATIONS[currentLang].toastThemeSwitched} ${theme.name}`);
    sfx.theme();
  }
}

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
    } catch (_) { /* ignore */ }
  }
  if (notify) {
    const dict = TRANSLATIONS[currentLang];
    announce(sidebarCollapsed ? dict.announceSidebarCollapsed : dict.announceSidebarExpanded);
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

function initDesktopSidebar() {
  if (!sidebarToggleBtn || !desktopSidebar) return;
  applySidebarState(sidebarCollapsed, { persist: false, notify: false });
  sidebarToggleBtn.addEventListener('click', () => {
    applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (window.matchMedia('(min-width: 960px)').matches) {
        event.preventDefault();
        applySidebarState(!sidebarCollapsed, { persist: true, notify: true });
      }
    }
  });
}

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
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    if (!drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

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
      if (entry.intersectionRatio < visibleThreshold) {
        if (drawer.open) drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      }
      if (entry.intersectionRatio >= 0.99) {
        openBtn.setAttribute('aria-expanded', 'true');
      }
    },
    { root: drawer, threshold: [visibleThreshold, 0.99] }
  );
  observer.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (!sheet.contains(e.target)) closeDrawer();
  });
  drawer.addEventListener('cancel', (e) => {
    if (e.cancelable) {
      e.preventDefault();
      closeDrawer();
    }
  });
  drawer.querySelectorAll('.drawer-nav a').forEach((a) => {
    a.addEventListener('click', closeDrawer);
  });
}

function initScrollspy() {
  const desktopLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
  const sections = document.querySelectorAll('main > section[id]');
  if (!desktopLinks.length || !sections.length) return;

  const setActive = (id) => {
    desktopLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('target-current', active);
      link.setAttribute('aria-current', active ? 'true' : 'false');
    });
    if (waybarCwd && SECTION_PATHS[id]) {
      waybarCwd.textContent = `paulo@rezendepauloh:${SECTION_PATHS[id]}`;
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((sec) => observer.observe(sec));
}

function initCommandPalette() {
  const dialog = document.getElementById('command-palette');
  const input = document.getElementById('cmd-input');
  const resultsList = document.getElementById('cmd-results');
  if (!dialog || !input || !resultsList) return;

  let activeIndex = 0;
  let currentCommands = [];

  function jumpTo(selector) {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    }
  }

  function buildCommands() {
    const d = TRANSLATIONS[currentLang];
    const items = [
      { label: d.backPortfolioFull, tag: d.cmdGroupNav, keywords: 'home portfolio voltar back index', run: () => { window.location.href = './index.html'; } },
      { label: '✎ · Blog & Notas (~/blog)', tag: d.cmdGroupNav, keywords: 'blog artigos notas markdown posts', run: () => { window.location.href = './blog.html'; } },
      { label: '★ · Arcade 8-bit (~/arcade)', tag: d.cmdGroupNav, keywords: 'arcade snake typing game', run: () => { window.location.href = './arcade.html'; } },
      { label: '$ · Finanças (~/financas)', tag: d.cmdGroupNav, keywords: 'financas finance juros sac price', run: () => { window.location.href = './finance.html'; } },
      { label: '> · Setup (~/uses)', tag: d.cmdGroupNav, keywords: 'uses setup dotfiles linux', run: () => { window.location.href = './uses.html'; } },
      { label: '◈ · Lab ML & Algo (~/lab)', tag: d.cmdGroupNav, keywords: 'lab ml kmeans astar', run: () => { window.location.href = './lab.html'; } },
      { label: `01 · ${d.pgTitle}`, tag: d.cmdGroupNav, keywords: 'password senha passphrase passgen', run: () => jumpTo('#passgen') },
      { label: `02 · ${d.imgTitle}`, tag: d.cmdGroupNav, keywords: 'image imagem webp jpg png compress convert', run: () => jumpTo('#imgtool') },
      { label: `03 · ${d.cidrTitle}`, tag: d.cmdGroupNav, keywords: 'cidr subnet ipv4 rede network mask', run: () => jumpTo('#cidr') },
      { label: `04 · ${d.dkTitle}`, tag: d.cmdGroupNav, keywords: 'json base64 url uuid devkit', run: () => jumpTo('#devkit') },
      { label: `05 · ${d.hashTitle}`, tag: d.cmdGroupNav, keywords: 'hash md5 sha1 sha256 sha512 checksum compare verify', run: () => jumpTo('#hashtool') },
      { label: `06 · ${d.crTitle}`, tag: d.cmdGroupNav, keywords: 'encrypt decrypt crypto aes gcm cbc criptografar descriptografar', run: () => jumpTo('#crypto') },
      { label: `07 · ${d.cvTitle}`, tag: d.cmdGroupNav, keywords: 'convert json yaml toml xml markdown html conversor', run: () => jumpTo('#converter') },
      { label: `08 · ${d.dtTitle}`, tag: d.cmdGroupNav, keywords: 'date time timestamp unix iso utc mongo excel data hora', run: () => jumpTo('#datetime') },
      { label: `09 · ${d.clTitle}`, tag: d.cmdGroupNav, keywords: 'color cor hex rgb hsl hwb oklch cmyk wcag', run: () => jumpTo('#color') },
      { label: `10 · ${d.dfTitle}`, tag: d.cmdGroupNav, keywords: 'diff compare comparar texto codigo patch', run: () => jumpTo('#difftool') },
      { label: `11 · ${d.rxTitle}`, tag: d.cmdGroupNav, keywords: 'regex regexp pattern match grupos testar', run: () => jumpTo('#regextool') },
      { label: currentLang === 'pt' ? 'Switch to English (EN-US)' : 'Mudar para Português (PT-BR)', tag: d.cmdGroupAction, keywords: 'lang language idioma english portugues', run: () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }) },
      { label: d.cmdToggleSidebar, tag: d.cmdGroupAction, keywords: 'sidebar menu lateral recolher expandir', run: () => applySidebarState(!sidebarCollapsed, { persist: true, notify: true }) },
      { label: d.cmdToggleSfx, tag: d.cmdGroupAction, keywords: 'sfx sound som audio 8bit chiptune', run: () => sfx.toggle() }
    ];
    Object.entries(THEMES).forEach(([id, t]) => {
      items.push({
        label: t.name,
        tag: d.cmdGroupTheme,
        keywords: `theme tema omarchy ${id} ${t.name.toLowerCase()}`,
        run: () => applyTheme(id, { notify: true })
      });
    });
    return items;
  }

  function renderCommands(q = '') {
    const query = q.trim().toLowerCase();
    const all = buildCommands();
    currentCommands = query
      ? all.filter((c) => `${c.label} ${c.tag} ${c.keywords}`.toLowerCase().includes(query))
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

  document.querySelectorAll('.open-cmd-btn').forEach((btn) => btn.addEventListener('click', openPalette));
  input.addEventListener('input', () => renderCommands(input.value));
  resultsList.addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-item-btn');
    if (btn) runCommand(Number(btn.dataset.cmdIdx));
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  input.addEventListener('keydown', (e) => {
    if (!currentCommands.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % currentCommands.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + currentCommands.length) % currentCommands.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(activeIndex);
      return;
    } else {
      return;
    }
    resultsList.querySelectorAll('.cmd-item-btn').forEach((btn, idx) => {
      btn.dataset.active = String(idx === activeIndex);
      if (idx === activeIndex) btn.scrollIntoView({ block: 'nearest' });
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
    }
  });
}

function initClock() {
  if (!waybarClock) return;
  const update = () => {
    const now = new Date();
    waybarClock.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  };
  update();
  setInterval(update, 30000);
}

// ============================================================================
// TOOL 01: Password & Passphrase Generator
// ============================================================================

function initPasswordGenerator() {
  const outputEl = document.getElementById('pg-output');
  const entropyEl = document.getElementById('pg-entropy-badge');
  const strengthLabel = document.getElementById('pg-strength-label');
  const strengthFill = document.getElementById('pg-strength-fill');
  const pwdOpts = document.getElementById('pg-password-opts');
  const phraseOpts = document.getElementById('pg-phrase-opts');

  const lenRange = document.getElementById('pg-length');
  const lenVal = document.getElementById('pg-length-val');
  const upperChk = document.getElementById('pg-upper');
  const lowerChk = document.getElementById('pg-lower');
  const digitsChk = document.getElementById('pg-digits');
  const symbolsChk = document.getElementById('pg-symbols');
  const noAmbigChk = document.getElementById('pg-no-ambig');

  const wordsRange = document.getElementById('pg-words');
  const wordsVal = document.getElementById('pg-words-val');
  const sepSel = document.getElementById('pg-sep');
  const capChk = document.getElementById('pg-cap');
  const addNumChk = document.getElementById('pg-add-num');

  if (!outputEl) return;

  let mode = 'password';
  let lastEntropy = 0;

  function renderStrength(bits) {
    lastEntropy = bits;
    const d = TRANSLATIONS[currentLang];
    entropyEl.textContent = `${Math.round(bits)} bits`;
    let pct = Math.min(100, Math.max(12, Math.round((bits / 128) * 100)));
    let label = d.pgWeak;
    if (bits >= 100) label = d.pgVeryStrong;
    else if (bits >= 70) label = d.pgStrong;
    else if (bits >= 45) label = d.pgFair;
    strengthLabel.textContent = label;
    strengthFill.style.setProperty('--pct', `${pct}%`);
  }

  function generate() {
    if (mode === 'password') {
      const length = Number(lenRange.value);
      lenVal.textContent = String(length);

      const ambig = /[0O1lI]/g;
      const strip = (s) => (noAmbigChk.checked ? s.replace(ambig, '') : s);

      const sets = [];
      if (upperChk.checked) sets.push(strip('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
      if (lowerChk.checked) sets.push(strip('abcdefghijklmnopqrstuvwxyz'));
      if (digitsChk.checked) sets.push(strip('0123456789'));
      if (symbolsChk.checked) sets.push('!@#$%^&*()-_=+[]{}?');

      if (!sets.length) {
        lowerChk.checked = true;
        sets.push(strip('abcdefghijklmnopqrstuvwxyz'));
      }

      const pool = sets.join('');
      const chars = [];
      // Guarantee at least one character from each enabled set
      sets.forEach((s) => {
        if (chars.length < length) chars.push(s[secureRandomInt(s.length)]);
      });
      while (chars.length < length) {
        chars.push(pool[secureRandomInt(pool.length)]);
      }
      // Fisher-Yates shuffle with CSPRNG
      for (let i = chars.length - 1; i > 0; i--) {
        const j = secureRandomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      outputEl.textContent = chars.join('');
      renderStrength(length * Math.log2(pool.length));
    } else {
      const count = Number(wordsRange.value);
      wordsVal.textContent = String(count);
      const picked = [];
      for (let i = 0; i < count; i++) {
        let w = PASSPHRASE_WORDS[secureRandomInt(PASSPHRASE_WORDS.length)];
        if (capChk.checked) w = w[0].toUpperCase() + w.slice(1);
        picked.push(w);
      }
      let bits = count * Math.log2(PASSPHRASE_WORDS.length);
      if (addNumChk.checked) {
        const idx = secureRandomInt(picked.length);
        picked[idx] += String(secureRandomInt(90) + 10);
        bits += Math.log2(90);
      }
      outputEl.textContent = picked.join(sepSel.value);
      renderStrength(bits);
    }
  }

  document.querySelectorAll('[data-pg-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.pgMode;
      document.querySelectorAll('[data-pg-mode]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      pwdOpts.hidden = mode !== 'password';
      phraseOpts.hidden = mode !== 'passphrase';
      generate();
    });
  });

  [lenRange, upperChk, lowerChk, digitsChk, symbolsChk, noAmbigChk, wordsRange, sepSel, capChk, addNumChk].forEach((el) => {
    el.addEventListener('input', generate);
    el.addEventListener('change', generate);
  });

  document.getElementById('pg-regenerate')?.addEventListener('click', generate);
  document.getElementById('pg-copy')?.addEventListener('click', () => copyText(outputEl.textContent));

  onLangChangeCallbacks.push(() => renderStrength(lastEntropy));
  generate();
}

// ============================================================================
// TOOL 02: Image Compressor & Converter (Canvas API)
// ============================================================================

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function initImageTool() {
  const dropzone = document.getElementById('img-dropzone');
  const fileInput = document.getElementById('img-input');
  const formatSel = document.getElementById('img-format');
  const maxWSel = document.getElementById('img-maxw');
  const qualityRange = document.getElementById('img-quality');
  const qualityVal = document.getElementById('img-quality-val');
  const resultBox = document.getElementById('img-result');
  const previewImg = document.getElementById('img-preview');
  const statName = document.getElementById('img-stat-name');
  const statDims = document.getElementById('img-stat-dims');
  const statOrig = document.getElementById('img-stat-orig');
  const statNew = document.getElementById('img-stat-new');
  const statSaved = document.getElementById('img-stat-saved');
  const downloadLink = document.getElementById('img-download');
  const resetBtn = document.getElementById('img-reset');

  if (!dropzone || !fileInput) return;

  let loadedFile = null;
  let loadedImg = null;
  let currentBlobUrl = null;

  function processImage() {
    if (!loadedImg || !loadedFile) return;
    const format = formatSel.value;
    const maxW = Number(maxWSel.value);
    const quality = Number(qualityRange.value) / 100;
    qualityVal.textContent = `${qualityRange.value}%`;

    let w = loadedImg.naturalWidth;
    let h = loadedImg.naturalHeight;
    if (maxW > 0 && w > maxW) {
      h = Math.round((h * maxW) / w);
      w = maxW;
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(loadedImg, 0, 0, w, h);

    canvas.toBlob((blob) => {
      if (!blob) return;
      if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
      currentBlobUrl = URL.createObjectURL(blob);

      const extMap = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };
      const baseName = loadedFile.name.replace(/\.[^.]+$/, '') || 'image';
      const outName = `${baseName}.${extMap[format] || 'webp'}`;

      previewImg.src = currentBlobUrl;
      downloadLink.href = currentBlobUrl;
      downloadLink.download = outName;

      const diff = loadedFile.size - blob.size;
      const pct = loadedFile.size > 0 ? Math.abs(Math.round((diff / loadedFile.size) * 100)) : 0;
      const d = TRANSLATIONS[currentLang];

      statName.textContent = outName;
      statDims.textContent = `${w} × ${h} px`;
      statOrig.textContent = formatBytes(loadedFile.size);
      statNew.textContent = formatBytes(blob.size);
      statSaved.textContent = diff >= 0 ? `-${pct}% (${d.imgSmaller})` : `+${pct}% (${d.imgLarger})`;
      resultBox.hidden = false;
    }, format, format === 'image/png' ? undefined : quality);
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast(TRANSLATIONS[currentLang].imgInvalidFile);
      return;
    }
    loadedFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        loadedImg = img;
        processImage();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  fileInput.addEventListener('change', () => {
    if (fileInput.files?.[0]) handleFile(fileInput.files[0]);
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });

  [formatSel, maxWSel, qualityRange].forEach((el) => {
    el.addEventListener('input', () => {
      qualityVal.textContent = `${qualityRange.value}%`;
      if (loadedImg) processImage();
    });
    el.addEventListener('change', () => {
      if (loadedImg) processImage();
    });
  });

  resetBtn?.addEventListener('click', () => {
    loadedFile = null;
    loadedImg = null;
    fileInput.value = '';
    if (currentBlobUrl) {
      URL.revokeObjectURL(currentBlobUrl);
      currentBlobUrl = null;
    }
    previewImg.removeAttribute('src');
    resultBox.hidden = true;
  });

  onLangChangeCallbacks.push(() => {
    if (loadedImg) processImage();
  });
}

// ============================================================================
// TOOL 03: IPv4 / CIDR Subnet Calculator
// ============================================================================

function initCidrCalculator() {
  const ipInput = document.getElementById('cidr-ip');
  const prefixSel = document.getElementById('cidr-prefix');
  const errEl = document.getElementById('cidr-error');
  const copyBtn = document.getElementById('cidr-copy');
  if (!ipInput || !prefixSel) return;

  for (let i = 0; i <= 32; i++) {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `/${i}`;
    if (i === 24) opt.selected = true;
    prefixSel.appendChild(opt);
  }

  let lastSummary = '';

  const intToIp = (n) => [
    (n >>> 24) & 255,
    (n >>> 16) & 255,
    (n >>> 8) & 255,
    n & 255
  ].join('.');

  const intToBin = (n) => [
    ((n >>> 24) & 255).toString(2).padStart(8, '0'),
    ((n >>> 16) & 255).toString(2).padStart(8, '0'),
    ((n >>> 8) & 255).toString(2).padStart(8, '0'),
    (n & 255).toString(2).padStart(8, '0')
  ].join('.');

  function classifyIp(a, b) {
    const d = TRANSLATIONS[currentLang];
    let cls = 'A';
    if (a >= 128 && a <= 191) cls = 'B';
    else if (a >= 192 && a <= 223) cls = 'C';
    else if (a >= 224 && a <= 239) cls = 'D';
    else if (a >= 240) cls = 'E';

    let scope = d.cidrPublic;
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) scope = d.cidrPrivate;
    else if (a === 127) scope = d.cidrLoopback;
    else if (a === 100 && b >= 64 && b <= 127) scope = d.cidrCgnat;
    else if (a === 169 && b === 254) scope = d.cidrLinkLocal;
    else if (a >= 224 && a <= 239) scope = d.cidrMulticast;

    return `${scope} · Class ${cls}`;
  }

  function calculate() {
    let raw = ipInput.value.trim();
    if (raw.includes('/')) {
      const [ipPart, pfxPart] = raw.split('/');
      const pfxNum = Number(pfxPart);
      if (Number.isInteger(pfxNum) && pfxNum >= 0 && pfxNum <= 32) {
        prefixSel.value = String(pfxNum);
      }
      raw = ipPart.trim();
    }

    const parts = raw.split('.');
    const valid = parts.length === 4 && parts.every((p) => /^\d+$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
    if (!valid) {
      errEl.textContent = TRANSLATIONS[currentLang].cidrInvalid;
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    const [a, b, c, dOct] = parts.map(Number);
    const ipInt = (((a << 24) | (b << 16) | (c << 8) | dOct) >>> 0);
    const prefix = Number(prefixSel.value);
    const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
    const wildInt = (~maskInt) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | wildInt) >>> 0;

    let totalUsable = 0;
    let rangeStr = '';
    if (prefix === 32) {
      totalUsable = 1;
      rangeStr = intToIp(netInt);
    } else if (prefix === 31) {
      totalUsable = 2;
      rangeStr = `${intToIp(netInt)} — ${intToIp(bcastInt)} (RFC 3021)`;
    } else {
      totalUsable = Math.pow(2, 32 - prefix) - 2;
      rangeStr = `${intToIp((netInt + 1) >>> 0)} — ${intToIp((bcastInt - 1) >>> 0)}`;
    }

    const locale = currentLang === 'en' ? 'en-US' : 'pt-BR';
    const netStr = `${intToIp(netInt)}/${prefix}`;
    const bcastStr = intToIp(bcastInt);
    const maskStr = intToIp(maskInt);
    const wildStr = intToIp(wildInt);
    const hostsStr = totalUsable.toLocaleString(locale);
    const scopeStr = classifyIp(a, b);
    const binStr = intToBin(maskInt);

    document.getElementById('cidr-out-net').textContent = netStr;
    document.getElementById('cidr-out-bcast').textContent = bcastStr;
    document.getElementById('cidr-out-mask').textContent = maskStr;
    document.getElementById('cidr-out-wild').textContent = wildStr;
    document.getElementById('cidr-out-range').textContent = rangeStr;
    document.getElementById('cidr-out-hosts').textContent = hostsStr;
    document.getElementById('cidr-out-type').textContent = scopeStr;
    document.getElementById('cidr-out-bin').textContent = binStr;

    lastSummary = [
      `CIDR: ${netStr}`,
      `Mask: ${maskStr} (Wildcard: ${wildStr})`,
      `Broadcast: ${bcastStr}`,
      `Hosts (${hostsStr}): ${rangeStr}`,
      `Scope: ${scopeStr}`
    ].join('\n');
  }

  ipInput.addEventListener('input', calculate);
  prefixSel.addEventListener('change', calculate);
  copyBtn?.addEventListener('click', () => copyText(lastSummary));

  document.querySelectorAll('[data-cidr-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const [ip, pfx] = chip.dataset.cidrPreset.split('/');
      ipInput.value = ip;
      prefixSel.value = pfx;
      calculate();
    });
  });

  onLangChangeCallbacks.push(calculate);
  calculate();
}

// ============================================================================
// TOOL 04: Quick Dev Kit (JSON / Base64 & URL / UUID v4)
// ============================================================================

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const bin = atob(b64.trim());
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function makeUuidV4() {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function initDevKit() {
  const tabBtns = document.querySelectorAll('[data-dk-tab]');
  const panes = {
    json: document.getElementById('dk-pane-json'),
    base64: document.getElementById('dk-pane-base64'),
    uuid: document.getElementById('dk-pane-uuid')
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.dkTab;
      tabBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      Object.entries(panes).forEach(([k, el]) => {
        if (el) el.hidden = k !== target;
      });
    });
  });

  // JSON
  const jsonIn = document.getElementById('dk-json-input');
  const jsonStatus = document.getElementById('dk-json-status');

  function runJson(minify) {
    const d = TRANSLATIONS[currentLang];
    const raw = jsonIn.value.trim();
    jsonStatus.removeAttribute('data-state');
    if (!raw) {
      jsonStatus.textContent = d.dkJsonEmpty;
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      jsonIn.value = JSON.stringify(parsed, null, minify ? 0 : 2);
      jsonStatus.textContent = minify ? d.dkJsonMinified : d.dkJsonValid;
    } catch (err) {
      jsonStatus.dataset.state = 'error';
      jsonStatus.textContent = `${d.dkJsonInvalid} ${err.message}`;
    }
  }

  document.getElementById('dk-json-format')?.addEventListener('click', () => runJson(false));
  document.getElementById('dk-json-minify')?.addEventListener('click', () => runJson(true));
  document.getElementById('dk-json-copy')?.addEventListener('click', () => copyText(jsonIn.value));
  document.getElementById('dk-json-clear')?.addEventListener('click', () => {
    jsonIn.value = '';
    jsonStatus.textContent = '';
  });

  // Base64 / URL
  const b64In = document.getElementById('dk-b64-in');
  const b64Out = document.getElementById('dk-b64-out');
  const b64Status = document.getElementById('dk-b64-status');

  function runCodec(fn) {
    const d = TRANSLATIONS[currentLang];
    b64Status.removeAttribute('data-state');
    try {
      b64Out.value = fn(b64In.value);
      b64Status.textContent = d.dkB64Done;
    } catch (_) {
      b64Status.dataset.state = 'error';
      b64Status.textContent = d.dkB64Invalid;
    }
  }

  document.getElementById('dk-b64-enc')?.addEventListener('click', () => runCodec(utf8ToBase64));
  document.getElementById('dk-b64-dec')?.addEventListener('click', () => runCodec(base64ToUtf8));
  document.getElementById('dk-url-enc')?.addEventListener('click', () => runCodec(encodeURIComponent));
  document.getElementById('dk-url-dec')?.addEventListener('click', () => runCodec(decodeURIComponent));
  document.getElementById('dk-b64-copy')?.addEventListener('click', () => copyText(b64Out.value));

  // UUID v4
  const uuidOut = document.getElementById('dk-uuid-out');
  function genUuids(n) {
    const list = [];
    for (let i = 0; i < n; i++) list.push(makeUuidV4());
    uuidOut.value = list.join('\n');
  }
  document.querySelectorAll('[data-uuid-count]').forEach((btn) => {
    btn.addEventListener('click', () => genUuids(Number(btn.dataset.uuidCount)));
  });
  document.getElementById('dk-uuid-copy')?.addEventListener('click', () => copyText(uuidOut.value));
  genUuids(5);
}

// ============================================================================
// TOOL 05: Hash Generator & Checksum Comparator (MD5 + Web Crypto SHA)
// ============================================================================

const MD5_SHIFTS = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
];

const MD5_K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);

function md5Bytes(inputBytes) {
  const origLen = inputBytes.length;
  const paddedLen = (((origLen + 8) >> 6) + 1) << 6;
  const msg = new Uint8Array(paddedLen);
  msg.set(inputBytes);
  msg[origLen] = 0x80;

  const view = new DataView(msg.buffer);
  const bitLenLow = (origLen * 8) >>> 0;
  const bitLenHigh = Math.floor((origLen * 8) / 0x100000000) >>> 0;
  view.setUint32(paddedLen - 8, bitLenLow, true);
  view.setUint32(paddedLen - 4, bitLenHigh, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const M = new Uint32Array(16);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      M[i] = view.getUint32(offset + i * 4, true);
    }
    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;

    for (let i = 0; i < 64; i++) {
      let F = 0;
      let g = 0;
      if (i < 16) {
        F = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | (~D & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | ~D);
        g = (7 * i) % 16;
      }
      const sum = (A + F + MD5_K[i] + M[g]) >>> 0;
      const s = MD5_SHIFTS[i];
      const rot = ((sum << s) | (sum >>> (32 - s))) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + rot) >>> 0;
    }

    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }

  const out = new Uint8Array(16);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, a0, true);
  outView.setUint32(4, b0, true);
  outView.setUint32(8, c0, true);
  outView.setUint32(12, d0, true);
  return out;
}

function encodeDigest(bytes, encoding) {
  if (encoding === 'base64' || encoding === 'base64url') {
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    const b64 = btoa(bin);
    return encoding === 'base64url'
      ? b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
      : b64;
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return encoding === 'HEX' ? hex.toUpperCase() : hex;
}

function guessHashAlgoByHex(str) {
  if (!/^[0-9a-fA-F]+$/.test(str)) return '';
  const map = { 32: 'MD5', 40: 'SHA-1', 64: 'SHA-256', 96: 'SHA-384', 128: 'SHA-512' };
  return map[str.length] || '';
}

function initHashTool() {
  const tabBtns = document.querySelectorAll('[data-hash-tab]');
  const paneGen = document.getElementById('hash-pane-gen');
  const paneCompare = document.getElementById('hash-pane-compare');
  const textWrap = document.getElementById('hash-input-text-wrap');
  const fileWrap = document.getElementById('hash-input-file-wrap');

  const textInput = document.getElementById('hash-text-input');
  const fileInput = document.getElementById('hash-file-input');
  const fileDrop = document.getElementById('hash-dropzone');
  const fileLabel = document.getElementById('hash-file-label');
  const encSel = document.getElementById('hash-encoding');
  const expectedInput = document.getElementById('hash-expected');
  const verifyBanner = document.getElementById('hash-verify-banner');

  const outEls = {
    MD5: document.getElementById('hash-out-md5'),
    'SHA-1': document.getElementById('hash-out-sha1'),
    'SHA-256': document.getElementById('hash-out-sha256'),
    'SHA-384': document.getElementById('hash-out-sha384'),
    'SHA-512': document.getElementById('hash-out-sha512')
  };

  const cmpA = document.getElementById('hash-cmp-a');
  const cmpB = document.getElementById('hash-cmp-b');
  const cmpCi = document.getElementById('hash-cmp-ci');
  const cmpBanner = document.getElementById('hash-cmp-banner');
  const cmpClear = document.getElementById('hash-cmp-clear');

  if (!paneGen || !textInput) return;

  let mode = 'text';
  let fileBytes = null;
  let lastDigests = {};
  let computeSeq = 0;

  function verifyExpected() {
    const raw = expectedInput.value.trim();
    const rows = document.querySelectorAll('#hash-results .hash-row');
    rows.forEach((r) => r.classList.remove('is-match'));

    if (!raw) {
      verifyBanner.hidden = true;
      return;
    }

    const encoding = encSel.value;
    const isHex = encoding === 'hex' || encoding === 'HEX';
    const norm = (s) => (isHex ? s.trim().toLowerCase() : s.trim());
    const needle = norm(raw);

    let matchedAlgo = null;
    for (const [algo, bytes] of Object.entries(lastDigests)) {
      const formatted = encodeDigest(bytes, encoding);
      if (norm(formatted) === needle) {
        matchedAlgo = algo;
        break;
      }
    }

    const d = TRANSLATIONS[currentLang];
    verifyBanner.hidden = false;
    if (matchedAlgo) {
      verifyBanner.dataset.state = 'match';
      verifyBanner.textContent = d.hashMatchAuto(matchedAlgo);
      const row = document.querySelector(`#hash-results .hash-row[data-algo="${matchedAlgo}"]`);
      if (row) row.classList.add('is-match');
    } else {
      verifyBanner.dataset.state = 'mismatch';
      verifyBanner.textContent = d.hashMismatchAuto;
    }
  }

  function renderDigests() {
    const encoding = encSel.value;
    Object.entries(outEls).forEach(([algo, el]) => {
      if (!el) return;
      el.value = lastDigests[algo] ? encodeDigest(lastDigests[algo], encoding) : '';
    });
    verifyExpected();
  }

  async function computeFromBytes(bytes) {
    const seq = ++computeSeq;
    const md5 = md5Bytes(bytes);

    let sha1 = null;
    let sha256 = null;
    let sha384 = null;
    let sha512 = null;

    if (crypto.subtle) {
      const [b1, b256, b384, b512] = await Promise.all([
        crypto.subtle.digest('SHA-1', bytes),
        crypto.subtle.digest('SHA-256', bytes),
        crypto.subtle.digest('SHA-384', bytes),
        crypto.subtle.digest('SHA-512', bytes)
      ]);
      sha1 = new Uint8Array(b1);
      sha256 = new Uint8Array(b256);
      sha384 = new Uint8Array(b384);
      sha512 = new Uint8Array(b512);
    }

    if (seq !== computeSeq) return;
    lastDigests = { MD5: md5 };
    if (sha1) lastDigests['SHA-1'] = sha1;
    if (sha256) lastDigests['SHA-256'] = sha256;
    if (sha384) lastDigests['SHA-384'] = sha384;
    if (sha512) lastDigests['SHA-512'] = sha512;
    renderDigests();
  }

  function refreshCurrentSource() {
    if (mode === 'text') {
      const bytes = new TextEncoder().encode(textInput.value);
      computeFromBytes(bytes);
    } else if (mode === 'file') {
      if (fileBytes) {
        computeFromBytes(fileBytes);
      } else {
        lastDigests = {};
        renderDigests();
      }
    }
  }

  async function handleHashFile(file) {
    if (!file) return;
    const d = TRANSLATIONS[currentLang];
    if (fileLabel) fileLabel.textContent = d.hashComputing;
    const buf = await file.arrayBuffer();
    fileBytes = new Uint8Array(buf);
    if (fileLabel) fileLabel.textContent = d.hashFileReady(file.name, formatBytes(file.size));
    computeFromBytes(fileBytes);
  }

  function runDirectCompare() {
    const aRaw = cmpA.value.trim();
    const bRaw = cmpB.value.trim();
    if (!aRaw || !bRaw) {
      cmpBanner.hidden = true;
      return;
    }

    const a = cmpCi.checked ? aRaw.toLowerCase() : aRaw;
    const b = cmpCi.checked ? bRaw.toLowerCase() : bRaw;
    const d = TRANSLATIONS[currentLang];

    cmpBanner.hidden = false;
    if (a === b) {
      cmpBanner.dataset.state = 'match';
      cmpBanner.textContent = d.hashCmpMatch(a.length, guessHashAlgoByHex(a));
    } else if (a.length !== b.length) {
      cmpBanner.dataset.state = 'mismatch';
      cmpBanner.textContent = d.hashCmpDiffLen(a.length, b.length);
    } else {
      let diffPos = 1;
      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          diffPos = i + 1;
          break;
        }
      }
      cmpBanner.dataset.state = 'mismatch';
      cmpBanner.textContent = d.hashCmpDiffPos(diffPos, a.length);
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.hashTab;
      tabBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const isCompare = mode === 'compare';
      paneGen.hidden = isCompare;
      paneCompare.hidden = !isCompare;
      textWrap.hidden = mode !== 'text';
      fileWrap.hidden = mode !== 'file';
      if (!isCompare) refreshCurrentSource();
      else runDirectCompare();
    });
  });

  textInput.addEventListener('input', refreshCurrentSource);
  encSel.addEventListener('change', renderDigests);
  expectedInput.addEventListener('input', verifyExpected);

  fileInput.addEventListener('change', () => {
    if (fileInput.files?.[0]) handleHashFile(fileInput.files[0]);
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    fileDrop.addEventListener(evt, (e) => {
      e.preventDefault();
      fileDrop.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach((evt) => {
    fileDrop.addEventListener(evt, (e) => {
      e.preventDefault();
      fileDrop.classList.remove('is-dragover');
    });
  });

  fileDrop.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleHashFile(file);
  });

  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (target && target.value) copyText(target.value);
    });
  });

  [cmpA, cmpB].forEach((el) => el.addEventListener('input', runDirectCompare));
  cmpCi.addEventListener('change', runDirectCompare);
  cmpClear.addEventListener('click', () => {
    cmpA.value = '';
    cmpB.value = '';
    cmpBanner.hidden = true;
  });

  onLangChangeCallbacks.push(() => {
    verifyExpected();
    runDirectCompare();
  });

  refreshCurrentSource();
}

// ============================================================================
// TOOL 06: Encrypt / Decrypt Text (Web Crypto AES-GCM / AES-CBC + PBKDF2)
// ============================================================================

const CRYPTO_ALGOS = {
  'AES-256-GCM': { id: 1, name: 'AES-GCM', length: 256, ivLen: 12 },
  'AES-128-GCM': { id: 2, name: 'AES-GCM', length: 128, ivLen: 12 },
  'AES-256-CBC': { id: 3, name: 'AES-CBC', length: 256, ivLen: 16 }
};

const CRYPTO_ALGO_BY_ID = {
  1: 'AES-256-GCM',
  2: 'AES-128-GCM',
  3: 'AES-256-CBC'
};

const CRYPTO_PBKDF2_ITERS = 150000;

async function deriveAesKey(password, salt, spec, usage) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: CRYPTO_PBKDF2_ITERS, hash: 'SHA-256' },
    keyMaterial,
    { name: spec.name, length: spec.length },
    false,
    [usage]
  );
}

function bytesToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64.replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function encryptPayload(plainText, password, algoKey) {
  const spec = CRYPTO_ALGOS[algoKey] || CRYPTO_ALGOS['AES-256-GCM'];
  const salt = new Uint8Array(16);
  const iv = new Uint8Array(spec.ivLen);
  crypto.getRandomValues(salt);
  crypto.getRandomValues(iv);

  const key = await deriveAesKey(password, salt, spec, 'encrypt');
  const cipherBuf = await crypto.subtle.encrypt(
    { name: spec.name, iv },
    key,
    new TextEncoder().encode(plainText)
  );
  const cipherBytes = new Uint8Array(cipherBuf);

  const packed = new Uint8Array(2 + salt.length + iv.length + cipherBytes.length);
  packed[0] = 1; // format version 1
  packed[1] = spec.id;
  packed.set(salt, 2);
  packed.set(iv, 2 + salt.length);
  packed.set(cipherBytes, 2 + salt.length + iv.length);
  return bytesToBase64(packed);
}

async function decryptPayload(b64Payload, password, selectedAlgo) {
  const packed = base64ToBytes(b64Payload);
  if (packed.length < 20 || packed[0] !== 1) {
    throw new Error('INVALID_FORMAT');
  }
  const detectedKey = CRYPTO_ALGO_BY_ID[packed[1]];
  if (!detectedKey) {
    throw new Error('INVALID_ALGO');
  }
  if (selectedAlgo !== 'AUTO' && selectedAlgo !== detectedKey) {
    const err = new Error('ALGO_MISMATCH');
    err.detectedAlgo = detectedKey;
    throw err;
  }

  const spec = CRYPTO_ALGOS[detectedKey];
  const salt = packed.subarray(2, 18);
  const iv = packed.subarray(18, 18 + spec.ivLen);
  const cipherBytes = packed.subarray(18 + spec.ivLen);

  const key = await deriveAesKey(password, salt, spec, 'decrypt');
  const plainBuf = await crypto.subtle.decrypt(
    { name: spec.name, iv },
    key,
    cipherBytes
  );
  return {
    text: new TextDecoder().decode(plainBuf),
    algo: detectedKey
  };
}

function initCryptoTool() {
  const encText = document.getElementById('cr-enc-text');
  const encKey = document.getElementById('cr-enc-key');
  const encAlgo = document.getElementById('cr-enc-algo');
  const encBtn = document.getElementById('cr-enc-btn');
  const encCopy = document.getElementById('cr-enc-copy');
  const encOut = document.getElementById('cr-enc-out');
  const encStatus = document.getElementById('cr-enc-status');

  const decText = document.getElementById('cr-dec-text');
  const decKey = document.getElementById('cr-dec-key');
  const decAlgo = document.getElementById('cr-dec-algo');
  const decBtn = document.getElementById('cr-dec-btn');
  const decCopy = document.getElementById('cr-dec-copy');
  const decOut = document.getElementById('cr-dec-out');
  const decStatus = document.getElementById('cr-dec-status');

  if (!encBtn || !decBtn) return;

  function setStatus(el, msg, isError = false) {
    el.textContent = msg;
    if (isError) el.dataset.state = 'error';
    else el.removeAttribute('data-state');
  }

  async function runEncrypt() {
    const d = TRANSLATIONS[currentLang];
    if (!crypto.subtle) {
      setStatus(encStatus, d.crNoSubtle, true);
      return;
    }
    const text = encText.value;
    const key = encKey.value;
    if (!text) {
      setStatus(encStatus, d.crMissingText, true);
      encText.focus();
      return;
    }
    if (!key) {
      setStatus(encStatus, d.crMissingKey, true);
      encKey.focus();
      return;
    }

    encBtn.disabled = true;
    try {
      const algo = encAlgo.value;
      const result = await encryptPayload(text, key, algo);
      encOut.value = result;
      setStatus(encStatus, d.crEncDone(algo));
    } catch (_) {
      setStatus(encStatus, d.crDecFailed, true);
    } finally {
      encBtn.disabled = false;
    }
  }

  async function runDecrypt() {
    const d = TRANSLATIONS[currentLang];
    if (!crypto.subtle) {
      setStatus(decStatus, d.crNoSubtle, true);
      return;
    }
    const cipher = decText.value.trim();
    const key = decKey.value;
    if (!cipher) {
      setStatus(decStatus, d.crMissingText, true);
      decText.focus();
      return;
    }
    if (!key) {
      setStatus(decStatus, d.crMissingKey, true);
      decKey.focus();
      return;
    }

    decBtn.disabled = true;
    try {
      const res = await decryptPayload(cipher, key, decAlgo.value);
      decOut.value = res.text;
      setStatus(decStatus, d.crDecDone(res.algo));
    } catch (err) {
      decOut.value = '';
      if (err && err.message === 'ALGO_MISMATCH') {
        setStatus(decStatus, d.crDecWrongAlgo(err.detectedAlgo), true);
      } else {
        setStatus(decStatus, d.crDecFailed, true);
      }
    } finally {
      decBtn.disabled = false;
    }
  }

  encBtn.addEventListener('click', runEncrypt);
  decBtn.addEventListener('click', runDecrypt);
  encCopy?.addEventListener('click', () => copyText(encOut.value));
  decCopy?.addEventListener('click', () => copyText(decOut.value));

  [encText, encKey].forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') runEncrypt();
    });
  });
  [decText, decKey].forEach((el) => {
    el.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') runDecrypt();
    });
  });

  document.querySelectorAll('[data-toggle-secret]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.toggleSecret);
      if (!target) return;
      const show = target.type === 'password';
      target.type = show ? 'text' : 'password';
      const d = TRANSLATIONS[currentLang];
      btn.textContent = show ? d.crHide : d.crShow;
    });
  });
}

// ============================================================================
// TOOL 07: Universal Data & Markup Converter (JSON/YAML/TOML/XML + MD/HTML)
// ============================================================================

function stripInlineComment(line) {
  let quote = null;
  let escaped = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\' && quote === '"') {
      escaped = true;
      continue;
    }
    if ((ch === '"' || ch === "'") && !quote) {
      quote = ch;
    } else if (ch === quote) {
      quote = null;
    } else if (ch === '#' && !quote && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i).trimEnd();
    }
  }
  return line.trimEnd();
}

function splitTopLevel(str, sep = ',') {
  const parts = [];
  let cur = '';
  let quote = null;
  let depth = 0;
  let escaped = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escaped) {
      cur += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\' && quote === '"') {
      cur += ch;
      escaped = true;
      continue;
    }
    if ((ch === '"' || ch === "'") && !quote) {
      quote = ch;
      cur += ch;
    } else if (ch === quote) {
      quote = null;
      cur += ch;
    } else if (!quote && (ch === '[' || ch === '{')) {
      depth++;
      cur += ch;
    } else if (!quote && (ch === ']' || ch === '}')) {
      depth--;
      cur += ch;
    } else if (!quote && depth === 0 && ch === sep) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim() !== '') parts.push(cur.trim());
  return parts;
}

function parseScalar(raw) {
  const s = raw.trim();
  if (s === '' || s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    if (s.startsWith('"')) {
      try { return JSON.parse(s); } catch (_) { return s.slice(1, -1); }
    }
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    return splitTopLevel(inner, ',').map(parseScalar);
  }
  if (s.startsWith('{') && s.endsWith('}')) {
    const inner = s.slice(1, -1).trim();
    const obj = {};
    if (!inner) return obj;
    splitTopLevel(inner, ',').forEach((entry) => {
      const idx = entry.indexOf(':');
      if (idx > 0) {
        const k = entry.slice(0, idx).trim().replace(/^["']|["']$/g, '');
        obj[k] = parseScalar(entry.slice(idx + 1));
      }
    });
    return obj;
  }
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

// --- YAML ---
function parseYaml(text) {
  const rawLines = text.replace(/\r\n/g, '\n').split('\n');
  const lines = [];
  for (const raw of rawLines) {
    const cleaned = stripInlineComment(raw);
    if (!cleaned.trim() || cleaned.trim() === '---' || cleaned.trim() === '...') continue;
    const indent = cleaned.match(/^ */)[0].length;
    lines.push({ indent, text: cleaned.trim() });
  }
  if (!lines.length) return {};

  let idx = 0;

  function parseBlock(minIndent) {
    if (idx >= lines.length) return null;
    const isSeq = lines[idx].text.startsWith('- ') || lines[idx].text === '-';
    if (isSeq) {
      const arr = [];
      const baseIndent = lines[idx].indent;
      while (idx < lines.length && lines[idx].indent === baseIndent && (lines[idx].text.startsWith('- ') || lines[idx].text === '-')) {
        const rest = lines[idx].text === '-' ? '' : lines[idx].text.slice(2).trim();
        idx++;
        if (!rest) {
          arr.push(idx < lines.length && lines[idx].indent > baseIndent ? parseBlock(lines[idx].indent) : null);
        } else {
          const kv = splitYamlKeyVal(rest);
          if (kv) {
            const itemObj = {};
            itemObj[kv.key] = kv.val !== ''
              ? parseScalar(kv.val)
              : (idx < lines.length && lines[idx].indent > baseIndent ? parseBlock(lines[idx].indent) : null);
            if (idx < lines.length && lines[idx].indent > baseIndent) {
              const extra = parseBlock(lines[idx].indent);
              if (extra && typeof extra === 'object' && !Array.isArray(extra)) {
                Object.assign(itemObj, extra);
              }
            }
            arr.push(itemObj);
          } else {
            arr.push(parseScalar(rest));
          }
        }
      }
      return arr;
    }

    const obj = {};
    const baseIndent = lines[idx].indent;
    while (idx < lines.length && lines[idx].indent === baseIndent && lines[idx].indent >= minIndent) {
      if (lines[idx].text.startsWith('- ')) break;
      const kv = splitYamlKeyVal(lines[idx].text);
      if (!kv) {
        idx++;
        continue;
      }
      idx++;
      if (kv.val !== '') {
        obj[kv.key] = parseScalar(kv.val);
      } else if (idx < lines.length && lines[idx].indent > baseIndent) {
        obj[kv.key] = parseBlock(lines[idx].indent);
      } else {
        obj[kv.key] = null;
      }
    }
    return obj;
  }

  function splitYamlKeyVal(str) {
    let quote = null;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if ((ch === '"' || ch === "'") && !quote) quote = ch;
      else if (ch === quote) quote = null;
      else if (ch === ':' && !quote && (i === str.length - 1 || str[i + 1] === ' ')) {
        return {
          key: str.slice(0, i).trim().replace(/^["']|["']$/g, ''),
          val: str.slice(i + 1).trim()
        };
      }
    }
    return null;
  }

  return parseBlock(0);
}

function formatYamlScalar(val) {
  if (val === null || val === undefined) return 'null';
  if (typeof val === 'boolean' || typeof val === 'number') return String(val);
  const str = String(val);
  if (str === '' || /^(true|false|null|~|-?\d+(\.\d+)?)$/i.test(str) || /[:#\[\]{}&*!|>'"%@`\n]/.test(str) || /^\s|\s$/.test(str)) {
    return JSON.stringify(str);
  }
  return str;
}

function toYaml(value, indent = 0) {
  const pad = ' '.repeat(indent);
  if (value === null || typeof value !== 'object') {
    return formatYamlScalar(value);
  }
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    return value.map((item) => {
      if (item !== null && typeof item === 'object') {
        if (Array.isArray(item)) {
          return `${pad}-\n${toYaml(item, indent + 2)}`;
        }
        const entries = Object.entries(item);
        if (!entries.length) return `${pad}- {}`;
        const [firstK, firstV] = entries[0];
        const firstLine = (firstV !== null && typeof firstV === 'object')
          ? `${pad}- ${firstK}:\n${toYaml(firstV, indent + 4)}`
          : `${pad}- ${firstK}: ${formatYamlScalar(firstV)}`;
        const restLines = entries.slice(1).map(([k, v]) => {
          if (v !== null && typeof v === 'object') {
            return `${pad}  ${k}:\n${toYaml(v, indent + 4)}`;
          }
          return `${pad}  ${k}: ${formatYamlScalar(v)}`;
        });
        return [firstLine, ...restLines].join('\n');
      }
      return `${pad}- ${formatYamlScalar(item)}`;
    }).join('\n');
  }

  const entries = Object.entries(value);
  if (!entries.length) return '{}';
  return entries.map(([k, v]) => {
    const keyStr = /^[A-Za-z0-9_.-]+$/.test(k) ? k : JSON.stringify(k);
    if (v !== null && typeof v === 'object') {
      if ((Array.isArray(v) && !v.length) || (!Array.isArray(v) && !Object.keys(v).length)) {
        return `${pad}${keyStr}: ${Array.isArray(v) ? '[]' : '{}'}`;
      }
      return `${pad}${keyStr}:\n${toYaml(v, indent + 2)}`;
    }
    return `${pad}${keyStr}: ${formatYamlScalar(v)}`;
  }).join('\n');
}

// --- TOML ---
function parseToml(text) {
  const root = {};
  let current = root;
  const lines = text.replace(/\r\n/g, '\n').split('\n');

  function ensurePath(base, pathParts) {
    let target = base;
    for (const part of pathParts) {
      if (!target[part] || typeof target[part] !== 'object') {
        target[part] = {};
      }
      target = target[part];
    }
    return target;
  }

  for (const raw of lines) {
    const line = stripInlineComment(raw).trim();
    if (!line) continue;

    if (line.startsWith('[[') && line.endsWith(']]')) {
      const path = line.slice(2, -2).trim().split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
      const parent = ensurePath(root, path.slice(0, -1));
      const leaf = path[path.length - 1];
      if (!Array.isArray(parent[leaf])) parent[leaf] = [];
      const item = {};
      parent[leaf].push(item);
      current = item;
      continue;
    }

    if (line.startsWith('[') && line.endsWith(']')) {
      const path = line.slice(1, -1).trim().split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
      current = ensurePath(root, path);
      continue;
    }

    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) throw new Error(`Invalid TOML line: ${line}`);
    const keyPath = line.slice(0, eqIdx).trim().split('.').map((p) => p.trim().replace(/^["']|["']$/g, ''));
    const valStr = line.slice(eqIdx + 1).trim();
    const target = ensurePath(current, keyPath.slice(0, -1));
    target[keyPath[keyPath.length - 1]] = parseScalar(valStr);
  }
  return root;
}

function formatTomlVal(val) {
  if (val === null || val === undefined) return '""';
  if (typeof val === 'boolean' || typeof val === 'number') return String(val);
  if (typeof val === 'string') return JSON.stringify(val);
  if (Array.isArray(val)) return `[${val.map(formatTomlVal).join(', ')}]`;
  const pairs = Object.entries(val).map(([k, v]) => `${/^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k)} = ${formatTomlVal(v)}`);
  return `{ ${pairs.join(', ')} }`;
}

function toToml(obj, prefix = '') {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
    return toToml({ value: obj });
  }
  const scalars = [];
  const tables = [];
  const arrayTables = [];

  for (const [k, v] of Object.entries(obj)) {
    const safeKey = /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
    if (Array.isArray(v) && v.length && v.every((x) => x && typeof x === 'object' && !Array.isArray(x))) {
      arrayTables.push([safeKey, v]);
    } else if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      tables.push([safeKey, v]);
    } else {
      scalars.push(`${safeKey} = ${formatTomlVal(v)}`);
    }
  }

  const chunks = [];
  if (prefix && (scalars.length || (!tables.length && !arrayTables.length))) {
    chunks.push(`[${prefix}]`);
  }
  if (scalars.length) chunks.push(scalars.join('\n'));

  for (const [k, v] of tables) {
    const nextPrefix = prefix ? `${prefix}.${k}` : k;
    chunks.push(toToml(v, nextPrefix));
  }
  for (const [k, arr] of arrayTables) {
    const nextPrefix = prefix ? `${prefix}.${k}` : k;
    arr.forEach((item) => {
      chunks.push(`[[${nextPrefix}]]\n${toToml(item)}`);
    });
  }
  return chunks.filter(Boolean).join('\n\n');
}

// --- XML ---
function xmlNodeToObj(node) {
  const children = [...node.children];
  const attrs = node.attributes ? [...node.attributes] : [];
  if (!children.length && !attrs.length) {
    return parseScalar(node.textContent || '');
  }
  const obj = {};
  if (attrs.length) {
    obj['@attributes'] = {};
    attrs.forEach((a) => { obj['@attributes'][a.name] = a.value; });
  }
  if (!children.length) {
    const txt = (node.textContent || '').trim();
    if (txt) obj['#text'] = parseScalar(txt);
    return obj;
  }
  children.forEach((child) => {
    const val = xmlNodeToObj(child);
    if (Object.prototype.hasOwnProperty.call(obj, child.tagName)) {
      if (!Array.isArray(obj[child.tagName])) obj[child.tagName] = [obj[child.tagName]];
      obj[child.tagName].push(val);
    } else {
      obj[child.tagName] = val;
    }
  });
  return obj;
}

function parseXml(text) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'application/xml');
  const parseErr = doc.querySelector('parsererror');
  if (parseErr) {
    throw new Error(parseErr.textContent.split('\n')[0] || 'Invalid XML');
  }
  const root = doc.documentElement;
  return { [root.tagName]: xmlNodeToObj(root) };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toXmlNode(tag, value, indent = 0) {
  const pad = ' '.repeat(indent);
  const safeTag = tag.replace(/[^A-Za-z0-9_.-]/g, '_') || 'item';
  if (value === null || value === undefined) {
    return `${pad}<${safeTag}/>`;
  }
  if (Array.isArray(value)) {
    return value.map((item) => toXmlNode(safeTag, item, indent)).join('\n');
  }
  if (typeof value !== 'object') {
    return `${pad}<${safeTag}>${escapeXml(value)}</${safeTag}>`;
  }
  let attrStr = '';
  if (value['@attributes'] && typeof value['@attributes'] === 'object') {
    attrStr = Object.entries(value['@attributes'])
      .map(([ak, av]) => ` ${ak}="${escapeXml(av)}"`)
      .join('');
  }
  const entries = Object.entries(value).filter(([k]) => k !== '@attributes');
  if (entries.length === 1 && entries[0][0] === '#text') {
    return `${pad}<${safeTag}${attrStr}>${escapeXml(entries[0][1])}</${safeTag}>`;
  }
  if (!entries.length) {
    return `${pad}<${safeTag}${attrStr}/>`;
  }
  const inner = entries.map(([k, v]) => toXmlNode(k, v, indent + 2)).join('\n');
  return `${pad}<${safeTag}${attrStr}>\n${inner}\n${pad}</${safeTag}>`;
}

function toXml(obj) {
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
    const keys = Object.keys(obj);
    if (keys.length === 1) {
      return `<?xml version="1.0" encoding="UTF-8"?>\n${toXmlNode(keys[0], obj[keys[0]], 0)}`;
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n${toXmlNode('root', obj, 0)}`;
}

// --- Markdown <-> HTML ---
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMd(escapedLine) {
  return escapedLine
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const cleanUrl = url.trim();
      if (/^(https?:\/\/|mailto:|#|\/)/i.test(cleanUrl)) {
        return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }
      return label;
    });
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let inCode = false;
  let codeBuf = [];
  let listType = null;

  function closeList() {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  }

  for (const raw of lines) {
    if (raw.trim().startsWith('```')) {
      closeList();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(raw);
      continue;
    }

    const trimmed = raw.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      closeList();
      out.push('<hr>');
      continue;
    }

    const hMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (hMatch) {
      closeList();
      const lvl = hMatch[1].length;
      out.push(`<h${lvl}>${renderInlineMd(escapeHtml(hMatch[2]))}</h${lvl}>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      closeList();
      out.push(`<blockquote><p>${renderInlineMd(escapeHtml(trimmed.slice(2)))}</p></blockquote>`);
      continue;
    }

    const ulMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    if (ulMatch) {
      if (listType !== 'ul') {
        closeList();
        listType = 'ul';
        out.push('<ul>');
      }
      out.push(`  <li>${renderInlineMd(escapeHtml(ulMatch[1]))}</li>`);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (listType !== 'ol') {
        closeList();
        listType = 'ol';
        out.push('<ol>');
      }
      out.push(`  <li>${renderInlineMd(escapeHtml(olMatch[1]))}</li>`);
      continue;
    }

    closeList();
    out.push(`<p>${renderInlineMd(escapeHtml(trimmed))}</p>`);
  }

  closeList();
  if (inCode) out.push(`<pre><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
  return out.join('\n');
}

function htmlToMarkdown(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    const inner = [...node.childNodes].map(walk).join('');

    switch (tag) {
      case 'h1': return `# ${inner.trim()}\n\n`;
      case 'h2': return `## ${inner.trim()}\n\n`;
      case 'h3': return `### ${inner.trim()}\n\n`;
      case 'h4': return `#### ${inner.trim()}\n\n`;
      case 'h5': return `##### ${inner.trim()}\n\n`;
      case 'h6': return `###### ${inner.trim()}\n\n`;
      case 'p': return `${inner.trim()}\n\n`;
      case 'br': return '\n';
      case 'hr': return '---\n\n';
      case 'strong':
      case 'b': return `**${inner}**`;
      case 'em':
      case 'i': return `*${inner}*`;
      case 'code':
        return node.parentElement?.tagName.toLowerCase() === 'pre'
          ? inner
          : `\`${inner}\``;
      case 'pre': return `\`\`\`\n${node.textContent.trim()}\n\`\`\`\n\n`;
      case 'blockquote':
        return `${inner.trim().split('\n').map((l) => `> ${l}`).join('\n')}\n\n`;
      case 'a': {
        const href = node.getAttribute('href') || '';
        return href ? `[${inner}](${href})` : inner;
      }
      case 'ul':
        return `${[...node.children].map((li) => `- ${[...li.childNodes].map(walk).join('').trim()}`).join('\n')}\n\n`;
      case 'ol':
        return `${[...node.children].map((li, idx) => `${idx + 1}. ${[...li.childNodes].map(walk).join('').trim()}`).join('\n')}\n\n`;
      default:
        return inner;
    }
  }

  return [...doc.body.childNodes].map(walk).join('').replace(/\n{3,}/g, '\n\n').trim();
}

function initUniversalConverter() {
  const tabBtns = document.querySelectorAll('[data-cv-tab]');
  const paneData = document.getElementById('cv-pane-data');
  const paneMarkup = document.getElementById('cv-pane-markup');

  const fromSel = document.getElementById('cv-from');
  const toSel = document.getElementById('cv-to');
  const swapBtn = document.getElementById('cv-swap');
  const sampleBtn = document.getElementById('cv-sample');
  const inLabel = document.getElementById('cv-in-label');
  const outLabel = document.getElementById('cv-out-label');
  const dataIn = document.getElementById('cv-data-in');
  const dataOut = document.getElementById('cv-data-out');
  const convertBtn = document.getElementById('cv-convert-btn');
  const copyBtn = document.getElementById('cv-copy-btn');
  const clearBtn = document.getElementById('cv-clear-btn');
  const dataStatus = document.getElementById('cv-data-status');

  const mdDirBtns = document.querySelectorAll('[data-md-dir]');
  const mdSampleBtn = document.getElementById('cv-md-sample');
  const mdInLabel = document.getElementById('cv-md-in-label');
  const mdOutLabel = document.getElementById('cv-md-out-label');
  const mdIn = document.getElementById('cv-md-in');
  const mdOut = document.getElementById('cv-md-out');
  const mdCopy = document.getElementById('cv-md-copy');
  const mdClear = document.getElementById('cv-md-clear');
  const mdPreviewWrap = document.getElementById('cv-md-preview-wrap');
  const mdPreview = document.getElementById('cv-md-preview');

  if (!paneData || !dataIn) return;

  const SAMPLES = {
    json: JSON.stringify({
      service: {
        name: 'portfolio-api',
        version: '2.0',
        active: true,
        ports: [80, 443]
      },
      author: {
        name: 'Paulo Henrique',
        city: 'Campo Grande'
      }
    }, null, 2),
    yaml: 'service:\n  name: portfolio-api\n  version: "2.0"\n  active: true\n  ports:\n    - 80\n    - 443\nauthor:\n  name: Paulo Henrique\n  city: Campo Grande',
    toml: '[service]\nname = "portfolio-api"\nversion = "2.0"\nactive = true\nports = [80, 443]\n\n[author]\nname = "Paulo Henrique"\ncity = "Campo Grande"',
    xml: '<?xml version="1.0" encoding="UTF-8"?>\n<config>\n  <service>\n    <name>portfolio-api</name>\n    <version>2.0</version>\n    <active>true</active>\n  </service>\n  <author>\n    <name>Paulo Henrique</name>\n    <city>Campo Grande</city>\n  </author>\n</config>',
    md: '# Paulo Henrique — ~/tools\n\nConversor **Markdown ↔ HTML** rodando *localmente* no navegador.\n\n- Suporta listas e `código inline`\n- Links seguros como [GitHub](https://github.com/rezendepauloh)\n\n> Ferramentas leves, rápidas e sem dependências.\n\n```\npython3 -m http.server 8000\n```',
    html: '<h1>Paulo Henrique — ~/tools</h1>\n<p>Conversor <strong>HTML ↔ Markdown</strong> rodando <em>localmente</em> no navegador.</p>\n<ul>\n  <li>Listas e <code>código inline</code></li>\n  <li><a href="https://github.com/rezendepauloh">GitHub</a></li>\n</ul>'
  };

  let mdDir = 'md2html';

  function syncLabels() {
    inLabel.textContent = fromSel.value.toUpperCase();
    outLabel.textContent = toSel.value.toUpperCase();
  }

  function convertStructured() {
    const d = TRANSLATIONS[currentLang];
    const from = fromSel.value;
    const to = toSel.value;
    syncLabels();

    const raw = dataIn.value.trim();
    dataStatus.removeAttribute('data-state');
    if (!raw) {
      dataOut.value = '';
      dataStatus.textContent = d.cvEmpty;
      return;
    }

    try {
      let parsed;
      if (from === 'json') parsed = JSON.parse(raw);
      else if (from === 'yaml') parsed = parseYaml(raw);
      else if (from === 'toml') parsed = parseToml(raw);
      else if (from === 'xml') parsed = parseXml(raw);

      let result = '';
      if (to === 'json') result = JSON.stringify(parsed, null, 2);
      else if (to === 'yaml') result = toYaml(parsed);
      else if (to === 'toml') result = toToml(parsed);
      else if (to === 'xml') result = toXml(parsed);

      dataOut.value = result;
      dataStatus.textContent = d.cvDone(from, to);
    } catch (err) {
      dataOut.value = '';
      dataStatus.dataset.state = 'error';
      dataStatus.textContent = d.cvError(err.message);
    }
  }

  function convertMarkup() {
    const raw = mdIn.value;
    if (mdDir === 'md2html') {
      const html = markdownToHtml(raw);
      mdOut.value = html;
      mdPreview.innerHTML = html;
      mdPreviewWrap.hidden = !raw.trim();
    } else {
      const md = htmlToMarkdown(raw);
      mdOut.value = md;
      mdPreviewWrap.hidden = true;
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.cvTab;
      tabBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      paneData.hidden = target !== 'data';
      paneMarkup.hidden = target !== 'markup';
    });
  });

  fromSel.addEventListener('change', convertStructured);
  toSel.addEventListener('change', convertStructured);
  dataIn.addEventListener('input', convertStructured);
  convertBtn.addEventListener('click', convertStructured);
  copyBtn.addEventListener('click', () => copyText(dataOut.value));
  clearBtn.addEventListener('click', () => {
    dataIn.value = '';
    dataOut.value = '';
    dataStatus.textContent = '';
  });

  swapBtn.addEventListener('click', () => {
    const prevFrom = fromSel.value;
    fromSel.value = toSel.value;
    toSel.value = prevFrom;
    if (dataOut.value.trim()) {
      dataIn.value = dataOut.value;
    }
    convertStructured();
  });

  sampleBtn.addEventListener('click', () => {
    dataIn.value = SAMPLES[fromSel.value] || SAMPLES.json;
    convertStructured();
  });

  mdDirBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mdDir = btn.dataset.mdDir;
      mdDirBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      mdInLabel.textContent = mdDir === 'md2html' ? 'Markdown' : 'HTML';
      mdOutLabel.textContent = mdDir === 'md2html' ? 'HTML' : 'Markdown';
      if (mdOut.value.trim()) mdIn.value = mdOut.value;
      convertMarkup();
    });
  });

  mdIn.addEventListener('input', convertMarkup);
  mdSampleBtn.addEventListener('click', () => {
    mdIn.value = mdDir === 'md2html' ? SAMPLES.md : SAMPLES.html;
    convertMarkup();
  });
  mdCopy.addEventListener('click', () => copyText(mdOut.value));
  mdClear.addEventListener('click', () => {
    mdIn.value = '';
    mdOut.value = '';
    mdPreview.innerHTML = '';
    mdPreviewWrap.hidden = true;
  });

  // Load initial sample so the converter is immediately alive
  dataIn.value = SAMPLES.json;
  convertStructured();
  mdIn.value = SAMPLES.md;
  convertMarkup();
}

// ============================================================================
// TOOL 08: Date-Time Converter
// ============================================================================

function parseDateInput(raw, fmt) {
  const s = raw.trim();
  if (!s) return new Date();

  const tryUnix = () => (/^-?\d+(\.\d+)?$/.test(s) ? new Date(Number(s) * 1000) : null);
  const tryMs = () => (/^-?\d+(\.\d+)?$/.test(s) ? new Date(Number(s)) : null);
  const tryMongo = () => (/^[0-9a-fA-F]{8,24}$/.test(s) ? new Date(parseInt(s.slice(0, 8), 16) * 1000) : null);
  const tryExcel = () => (/^-?\d+(\.\d+)?$/.test(s) ? new Date(Math.round((Number(s) - 25569) * 86400000)) : null);

  let d = null;
  if (fmt === 'unix') d = tryUnix();
  else if (fmt === 'ms') d = tryMs();
  else if (fmt === 'mongo') d = tryMongo();
  else if (fmt === 'excel') d = tryExcel();
  else if (fmt === 'iso') d = new Date(s);
  else {
    // Auto-detect
    if (/^[0-9a-fA-F]{24}$/.test(s)) d = tryMongo();
    else if (/^-?\d+$/.test(s)) {
      d = Math.abs(Number(s)) >= 1e11 ? tryMs() : tryUnix();
    } else if (/^\d{4,6}\.\d+$/.test(s)) {
      d = tryExcel();
    } else {
      d = new Date(s);
    }
  }

  return d && !Number.isNaN(d.getTime()) ? d : null;
}

function formatLocalIso(date) {
  const pad = (n) => String(n).padStart(2, '0');
  const tzMin = -date.getTimezoneOffset();
  const sign = tzMin >= 0 ? '+' : '-';
  const absTz = Math.abs(tzMin);
  const tzH = pad(Math.floor(absTz / 60));
  const tzM = pad(absTz % 60);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${sign}${tzH}:${tzM}`;
}

function formatSqlDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function initDateTimeConverter() {
  const inputEl = document.getElementById('dt-input');
  const formatSel = document.getElementById('dt-format');
  const nowBtn = document.getElementById('dt-now');
  const errEl = document.getElementById('dt-error');
  if (!inputEl || !formatSel) return;

  const outs = {
    local: document.getElementById('dt-out-local'),
    iso: document.getElementById('dt-out-iso'),
    sql: document.getElementById('dt-out-sql'),
    rfc3339: document.getElementById('dt-out-rfc3339'),
    utc: document.getElementById('dt-out-utc'),
    unix: document.getElementById('dt-out-unix'),
    ms: document.getElementById('dt-out-ms'),
    mongo: document.getElementById('dt-out-mongo'),
    excel: document.getElementById('dt-out-excel')
  };

  function update() {
    const date = parseDateInput(inputEl.value, formatSel.value);
    if (!date) {
      errEl.textContent = TRANSLATIONS[currentLang].dtInvalid;
      errEl.hidden = false;
      Object.values(outs).forEach((el) => { if (el) el.value = ''; });
      return;
    }
    errEl.hidden = true;

    const ms = date.getTime();
    const unix = Math.floor(ms / 1000);
    const mongoHex = Math.max(0, unix).toString(16).padStart(8, '0') + '0000000000000000';
    const excelSerial = ((ms / 86400000) + 25569).toFixed(10);

    outs.local.value = date.toString();
    outs.iso.value = formatLocalIso(date);
    outs.sql.value = formatSqlDate(date);
    outs.rfc3339.value = date.toISOString();
    outs.utc.value = date.toUTCString();
    outs.unix.value = String(unix);
    outs.ms.value = String(ms);
    outs.mongo.value = mongoHex;
    outs.excel.value = excelSerial;
  }

  inputEl.addEventListener('input', update);
  formatSel.addEventListener('change', update);
  nowBtn?.addEventListener('click', () => {
    inputEl.value = '';
    formatSel.value = 'auto';
    update();
  });

  onLangChangeCallbacks.push(update);
  update();

  // Live clock tick when input is empty
  setInterval(() => {
    if (!inputEl.value.trim()) update();
  }, 1000);
}

// ============================================================================
// TOOL 09: Color Converter (HEX / RGB / HSL / HWB / OKLCH / CMYK / CSS Name)
// ============================================================================

const CSS_NAMED_COLORS = {
  aliceblue: '#f0f8ff', antiquewhite: '#faebd7', aqua: '#00ffff', aquamarine: '#7fffd4',
  azure: '#f0ffff', beige: '#f5f5dc', bisque: '#ffe4c4', black: '#000000',
  blue: '#0000ff', blueviolet: '#8a2be2', brown: '#a52a2a', burlywood: '#deb887',
  cadetblue: '#5f9ea0', chartreuse: '#7fff00', chocolate: '#d2691e', coral: '#ff7f50',
  cornflowerblue: '#6495ed', crimson: '#dc143c', cyan: '#00ffff', darkblue: '#00008b',
  darkcyan: '#008b8b', darkgoldenrod: '#b8860b', darkgray: '#a9a9a9', darkgreen: '#006400',
  darkkhaki: '#bdb76b', darkmagenta: '#8b008b', darkolivegreen: '#556b2f', darkorange: '#ff8c00',
  darkorchid: '#9932cc', darkred: '#8b0000', darksalmon: '#e9967a', darkseagreen: '#8fbc8f',
  darkslateblue: '#483d8b', darkslategray: '#2f4f4f', darkturquoise: '#00ced1', darkviolet: '#9400d3',
  deeppink: '#ff1493', deepskyblue: '#00bfff', dimgray: '#696969', dodgerblue: '#1e90ff',
  firebrick: '#b22222', forestgreen: '#228b22', fuchsia: '#ff00ff', gainsboro: '#dcdcdc',
  gold: '#ffd700', goldenrod: '#daa520', gray: '#808080', green: '#008000',
  greenyellow: '#adff2f', hotpink: '#ff69b4', indianred: '#cd5c5c', indigo: '#4b0082',
  ivory: '#fffff0', khaki: '#f0e68c', lavender: '#e6e6fa', lawngreen: '#7cfc00',
  lightblue: '#add8e6', lightcoral: '#f08080', lightcyan: '#e0ffff', lightgray: '#d3d3d3',
  lightgreen: '#90ee90', lightpink: '#ffb6c1', lightsalmon: '#ffa07a', lightseagreen: '#20b2aa',
  lightskyblue: '#87cefa', lightslategray: '#778899', lightsteelblue: '#b0c4de', lime: '#00ff00',
  limegreen: '#32cd32', linen: '#faf0e6', magenta: '#ff00ff', maroon: '#800000',
  mediumaquamarine: '#66cdaa', mediumblue: '#0000cd', mediumorchid: '#ba55d3', mediumpurple: '#9370db',
  mediumseagreen: '#3cb371', mediumslateblue: '#7b68ee', mediumspringgreen: '#00fa9a', mediumturquoise: '#48d1cc',
  mediumvioletred: '#c71585', midnightblue: '#191970', mintcream: '#f5fffa', mistyrose: '#ffe4e1',
  navy: '#000080', olive: '#808000', olivedrab: '#6b8e23', orange: '#ffa500',
  orangered: '#ff4500', orchid: '#da70d6', palegreen: '#98fb98', paleturquoise: '#afeeee',
  palevioletred: '#db7093', peachpuff: '#ffdab9', peru: '#cd853f', pink: '#ffc0cb',
  plum: '#dda0dd', powderblue: '#b0e0e6', purple: '#800080', rebeccapurple: '#663399',
  red: '#ff0000', rosybrown: '#bc8f8f', royalblue: '#4169e1', saddlebrown: '#8b4513',
  salmon: '#fa8072', sandybrown: '#f4a460', seagreen: '#2e8b57', sienna: '#a0522d',
  silver: '#c0c0c0', skyblue: '#87ceeb', slateblue: '#6a5acd', slategray: '#708090',
  snow: '#fffafa', springgreen: '#00ff7f', steelblue: '#4682b4', tan: '#d2b48c',
  teal: '#008080', thistle: '#d8bfd8', tomato: '#ff6347', turquoise: '#40e0d0',
  violet: '#ee82ee', wheat: '#f5deb3', white: '#ffffff', whitesmoke: '#f5f5f5',
  yellow: '#ffff00', yellowgreen: '#9acd32'
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function hexToRgb(hex) {
  let s = hex.trim().replace(/^#/, '');
  if (s.length === 3) s = s.split('').map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  return {
    r: parseInt(s.slice(0, 2), 16),
    g: parseInt(s.slice(2, 4), 16),
    b: parseInt(s.slice(4, 6), 16)
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')}`;
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
    else if (max === gn) h = ((bn - rn) / d + 2) / 6;
    else h = ((rn - gn) / d + 4) / 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h, s, l) {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255)
  };
}

function rgbToHwb(rgb) {
  const { h } = rgbToHsl(rgb);
  const w = Math.round((Math.min(rgb.r, rgb.g, rgb.b) / 255) * 100);
  const bl = Math.round((1 - Math.max(rgb.r, rgb.g, rgb.b) / 255) * 100);
  return { h, w, b: bl };
}

function hwbToRgb(h, w, b) {
  const wn = clamp(w, 0, 100) / 100;
  const bn = clamp(b, 0, 100) / 100;
  if (wn + bn >= 1) {
    const gray = Math.round((wn / (wn + bn)) * 255);
    return { r: gray, g: gray, b: gray };
  }
  const base = hslToRgb(h, 100, 50);
  const factor = 1 - wn - bn;
  return {
    r: Math.round((base.r / 255 * factor + wn) * 255),
    g: Math.round((base.g / 255 * factor + wn) * 255),
    b: Math.round((base.b / 255 * factor + wn) * 255)
  };
}

function rgbToOklch({ r, g, b }) {
  const toLin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lr = toLin(r);
  const lg = toLin(g);
  const lb = toLin(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;

  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return {
    l: (L * 100).toFixed(2),
    c: C.toFixed(4),
    h: C < 0.0001 ? '0' : H.toFixed(2)
  };
}

function rgbToCmyk({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const k = 1 - Math.max(rn, gn, bn);
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  return {
    c: Math.round(((1 - rn - k) / (1 - k)) * 100),
    m: Math.round(((1 - gn - k) / (1 - k)) * 100),
    y: Math.round(((1 - bn - k) / (1 - k)) * 100),
    k: Math.round(k * 100)
  };
}

function relativeLuminance({ r, g, b }) {
  const f = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(lum1, lum2) {
  const hi = Math.max(lum1, lum2);
  const lo = Math.min(lum1, lum2);
  return (hi + 0.05) / (lo + 0.05);
}

function findNearestCssName(rgb) {
  let bestName = 'black';
  let bestDist = Infinity;
  for (const [name, hex] of Object.entries(CSS_NAMED_COLORS)) {
    const c = hexToRgb(hex);
    const d = (rgb.r - c.r) ** 2 + (rgb.g - c.g) ** 2 + (rgb.b - c.b) ** 2;
    if (d < bestDist) {
      bestDist = d;
      bestName = name;
      if (d === 0) break;
    }
  }
  return bestName;
}

function hexToRgba(hex) {
  let s = hex.trim().replace(/^#/, '');
  if (s.length === 3) {
    s = s.split('').map((c) => c + c).join('') + 'ff';
  } else if (s.length === 4) {
    s = s.split('').map((c) => c + c).join('');
  } else if (s.length === 6) {
    s += 'ff';
  }
  if (!/^[0-9a-fA-F]{8}$/.test(s)) return null;
  return {
    r: parseInt(s.slice(0, 2), 16),
    g: parseInt(s.slice(2, 4), 16),
    b: parseInt(s.slice(4, 6), 16),
    a: parseInt(s.slice(6, 8), 16) / 255
  };
}

function rgbToHsv({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s: s * 100, v: max * 100 };
}

function hsvToRgb(h, s, v) {
  const hn = ((h % 360) + 360) % 360;
  const sn = clamp(s, 0, 100) / 100;
  const vn = clamp(v, 0, 100) / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = vn - c;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hn < 60) [rp, gp, bp] = [c, x, 0];
  else if (hn < 120) [rp, gp, bp] = [x, c, 0];
  else if (hn < 180) [rp, gp, bp] = [0, c, x];
  else if (hn < 240) [rp, gp, bp] = [0, x, c];
  else if (hn < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return {
    r: Math.round((rp + m) * 255),
    g: Math.round((gp + m) * 255),
    b: Math.round((bp + m) * 255)
  };
}

function initColorConverter() {
  const pickerWrap = document.getElementById('cl-picker-wrap');
  const swatchBar = document.getElementById('cl-swatch-bar');
  const swatchFill = document.getElementById('cl-swatch-fill');
  const swatchHex = document.getElementById('cl-swatch-hex');
  const dropdown = document.getElementById('cl-dropdown');

  const svArea = document.getElementById('cl-sv-area');
  const svThumb = document.getElementById('cl-sv-thumb');
  const hueBar = document.getElementById('cl-hue-bar');
  const hueThumb = document.getElementById('cl-hue-thumb');
  const alphaBar = document.getElementById('cl-alpha-bar');
  const alphaGrad = document.getElementById('cl-alpha-grad');
  const alphaThumb = document.getElementById('cl-alpha-thumb');
  const hexaEl = document.getElementById('cl-hexa');

  const contrastWhite = document.getElementById('cl-contrast-white');
  const contrastBlack = document.getElementById('cl-contrast-black');

  const hexEl = document.getElementById('cl-hex');
  const rgbEl = document.getElementById('cl-rgb');
  const hslEl = document.getElementById('cl-hsl');
  const hwbEl = document.getElementById('cl-hwb');
  const oklchEl = document.getElementById('cl-oklch');
  const cmykEl = document.getElementById('cl-cmyk');
  const nameEl = document.getElementById('cl-name');

  if (!swatchBar || !dropdown || !hexEl) return;

  // Authoritative HSVA state so dragging Hue/SV doesn't jump at gray/black
  const state = { h: 89, s: 49, v: 81, a: 1 };

  function setDropdownOpen(open) {
    dropdown.hidden = !open;
    swatchBar.setAttribute('aria-expanded', String(open));
  }

  function renderFromState(skipEl = null) {
    const rgb = hsvToRgb(state.h, state.s, state.v);
    const hex6 = rgbToHex(rgb);
    const alphaHex = clamp(Math.round(state.a * 255), 0, 255).toString(16).padStart(2, '0');
    const hexa = `${hex6}${alphaHex}`;
    const hasAlpha = state.a < 0.999;
    const alphaStr = Number(state.a.toFixed(2));

    const hsl = rgbToHsl(rgb);
    const hwb = rgbToHwb(rgb);
    const oklch = rgbToOklch(rgb);
    const cmyk = rgbToCmyk(rgb);
    const name = findNearestCssName(rgb);

    const lum = relativeLuminance(rgb);
    const vsWhite = contrastRatio(lum, 1);
    const vsBlack = contrastRatio(lum, 0);

    // Update top swatch bar
    swatchFill.style.backgroundColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${state.a})`;
    swatchBar.style.color = vsBlack >= vsWhite ? '#0c0e10' : '#ffffff';
    swatchHex.textContent = hasAlpha ? hexa : hex6;

    // Update HSV + Alpha dropdown visual controls
    svArea.style.setProperty('--cp-hue', String(Math.round(state.h)));
    svThumb.style.left = `${clamp(state.s, 0, 100)}%`;
    svThumb.style.top = `${clamp(100 - state.v, 0, 100)}%`;

    hueThumb.style.left = `${clamp((state.h / 360) * 100, 0, 100)}%`;
    hueBar.setAttribute('aria-valuenow', String(Math.round(state.h)));

    alphaGrad.style.background = `linear-gradient(to right, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0), ${hex6})`;
    alphaThumb.style.left = `${clamp(state.a * 100, 0, 100)}%`;
    alphaBar.setAttribute('aria-valuenow', String(Math.round(state.a * 100)));

    if (skipEl !== hexaEl) hexaEl.value = hexa.toUpperCase();

    // WCAG contrast badges
    const wcagBadge = (ratio) => (ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail');
    contrastWhite.textContent = `vs #fff: ${vsWhite.toFixed(2)}:1 (${wcagBadge(vsWhite)})`;
    contrastBlack.textContent = `vs #000: ${vsBlack.toFixed(2)}:1 (${wcagBadge(vsBlack)})`;

    // Format fields
    if (skipEl !== hexEl) hexEl.value = hasAlpha ? hexa : hex6;
    if (skipEl !== rgbEl) {
      rgbEl.value = hasAlpha
        ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alphaStr})`
        : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    }
    if (skipEl !== hslEl) {
      hslEl.value = hasAlpha
        ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alphaStr})`
        : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    }
    if (skipEl !== hwbEl) {
      hwbEl.value = hasAlpha
        ? `hwb(${hwb.h} ${hwb.w}% ${hwb.b}% / ${Math.round(state.a * 100)}%)`
        : `hwb(${hwb.h} ${hwb.w}% ${hwb.b}%)`;
    }
    oklchEl.value = hasAlpha
      ? `oklch(${oklch.l}% ${oklch.c} ${oklch.h} / ${Math.round(state.a * 100)}%)`
      : `oklch(${oklch.l}% ${oklch.c} ${oklch.h})`;
    cmykEl.value = `device-cmyk(${cmyk.c}% ${cmyk.m}% ${cmyk.y}% ${cmyk.k}%)`;
    if (skipEl !== nameEl) nameEl.value = name;
  }

  function applyRgba(rgba, skipEl = null) {
    const hsv = rgbToHsv(rgba);
    // Preserve hue if color is achromatic (white/black/gray)
    if (hsv.s > 0.5) state.h = hsv.h;
    state.s = hsv.s;
    state.v = hsv.v;
    if (typeof rgba.a === 'number' && !Number.isNaN(rgba.a)) {
      state.a = clamp(rgba.a, 0, 1);
    }
    renderFromState(skipEl);
  }

  // Dropdown open / close
  swatchBar.addEventListener('click', () => {
    setDropdownOpen(dropdown.hidden);
  });

  document.addEventListener('pointerdown', (e) => {
    if (!dropdown.hidden && !pickerWrap.contains(e.target)) {
      setDropdownOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dropdown.hidden) {
      setDropdownOpen(false);
      swatchBar.focus();
    }
  });

  // Pointer drag helper
  function bindDrag(el, onMove) {
    let dragging = false;
    const handle = (e) => {
      const rect = el.getBoundingClientRect();
      const x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      onMove(x, y);
    };
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      el.setPointerCapture?.(e.pointerId);
      handle(e);
    });
    el.addEventListener('pointermove', (e) => {
      if (dragging) handle(e);
    });
    el.addEventListener('pointerup', () => { dragging = false; });
    el.addEventListener('pointercancel', () => { dragging = false; });
  }

  bindDrag(svArea, (x, y) => {
    state.s = x * 100;
    state.v = (1 - y) * 100;
    renderFromState();
  });

  bindDrag(hueBar, (x) => {
    state.h = x * 360;
    renderFromState();
  });

  bindDrag(alphaBar, (x) => {
    state.a = x;
    renderFromState();
  });

  // Keyboard support for sliders
  hueBar.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      state.h = (state.h + 5) % 360;
      renderFromState();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      state.h = (state.h - 5 + 360) % 360;
      renderFromState();
    }
  });

  alphaBar.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      state.a = clamp(state.a + 0.05, 0, 1);
      renderFromState();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      state.a = clamp(state.a - 0.05, 0, 1);
      renderFromState();
    }
  });

  // Text field listeners
  hexaEl.addEventListener('input', () => {
    const rgba = hexToRgba(hexaEl.value);
    if (rgba) applyRgba(rgba, hexaEl);
  });

  hexEl.addEventListener('input', () => {
    const rgba = hexToRgba(hexEl.value);
    if (rgba) applyRgba(rgba, hexEl);
  });

  rgbEl.addEventListener('input', () => {
    const m = rgbEl.value.match(/(\d+)\s*[,\s]\s*(\d+)\s*[,\s]\s*(\d+)(?:\s*[,/]\s*([\d.]+)%?)?/);
    if (m) {
      let a = state.a;
      if (m[4] !== undefined) {
        a = rgbEl.value.includes('%') ? Number(m[4]) / 100 : Number(m[4]);
      }
      applyRgba({
        r: clamp(Number(m[1]), 0, 255),
        g: clamp(Number(m[2]), 0, 255),
        b: clamp(Number(m[3]), 0, 255),
        a
      }, rgbEl);
    }
  });

  hslEl.addEventListener('input', () => {
    const m = hslEl.value.match(/(-?\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)%?\s*[,\s]\s*(\d+(?:\.\d+)?)%?(?:\s*[,/]\s*([\d.]+)%?)?/);
    if (m) {
      const rgb = hslToRgb(Number(m[1]), Number(m[2]), Number(m[3]));
      const a = m[4] !== undefined ? Number(m[4]) : state.a;
      applyRgba({ ...rgb, a }, hslEl);
    }
  });

  hwbEl.addEventListener('input', () => {
    const m = hwbEl.value.match(/(-?\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)%?\s*[,\s]\s*(\d+(?:\.\d+)?)%?/);
    if (m) {
      const rgb = hwbToRgb(Number(m[1]), Number(m[2]), Number(m[3]));
      applyRgba({ ...rgb, a: state.a }, hwbEl);
    }
  });

  nameEl.addEventListener('input', () => {
    const key = nameEl.value.trim().toLowerCase();
    if (CSS_NAMED_COLORS[key]) {
      const rgba = hexToRgba(CSS_NAMED_COLORS[key]);
      if (rgba) applyRgba(rgba, nameEl);
    }
  });

  // Initialize with Tokyo Night brand green (#9ece6a)
  applyRgba(hexToRgba('#9ece6a'));
}

// ============================================================================
// Tools Search & Favorites (localStorage)
// ============================================================================

function initToolsSearchAndFavorites() {
  const FAV_KEY = 'phr-tool-favs';
  const searchInput = document.getElementById('tools-search-input');
  const favFilterBtn = document.getElementById('tools-fav-filter');
  const favCountEl = document.getElementById('tools-fav-count');
  const emptyBox = document.getElementById('tools-empty');
  const clearFilterBtn = document.getElementById('tools-clear-filter');
  const sections = [...document.querySelectorAll('.tool-section[data-tool-id]')];
  const jumpBtns = [...document.querySelectorAll('[data-jump-tool]')];

  if (!sections.length) return;

  let favs = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(saved)) favs = new Set(saved);
  } catch (_) { /* ignore */ }

  let onlyFavs = false;
  const favButtons = new Map();

  function saveFavs() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
    } catch (_) { /* ignore */ }
  }

  // Inject star button cleanly into every tool's .section-head
  sections.forEach((sec) => {
    const id = sec.dataset.toolId;
    const head = sec.querySelector('.section-head');
    const idxEl = head?.querySelector('.section-index');
    if (!head || !idxEl) return;

    const topRow = document.createElement('div');
    topRow.className = 'tool-head-top';
    idxEl.replaceWith(topRow);
    topRow.appendChild(idxEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-fav-btn';
    btn.dataset.favTool = id;
    btn.addEventListener('click', () => {
      if (favs.has(id)) favs.delete(id);
      else favs.add(id);
      saveFavs();
      sfx.click();
      syncFavUi();
      applyFilter();
    });
    topRow.appendChild(btn);
    favButtons.set(id, btn);
  });

  function syncFavUi() {
    const d = TRANSLATIONS[currentLang];
    if (favCountEl) favCountEl.textContent = `(${favs.size})`;
    favButtons.forEach((btn, id) => {
      const isFav = favs.has(id);
      btn.setAttribute('aria-pressed', String(isFav));
      btn.innerHTML = `<span aria-hidden="true">${isFav ? '★' : '☆'}</span><span>${isFav ? d.favRemoveLabel : d.favAddLabel}</span>`;
    });
    jumpBtns.forEach((a) => {
      a.classList.toggle('is-fav', favs.has(a.dataset.jumpTool));
    });
  }

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    sections.forEach((sec) => {
      const id = sec.dataset.toolId;
      const haystack = `${sec.dataset.toolKeywords || ''} ${sec.querySelector('h2')?.textContent || ''} ${sec.querySelector('.section-desc')?.textContent || ''}`.toLowerCase();
      const matchSearch = !q || haystack.includes(q);
      const matchFav = !onlyFavs || favs.has(id);
      const visible = matchSearch && matchFav;
      sec.hidden = !visible;
      if (visible) visibleCount++;

      const jump = jumpBtns.find((a) => a.dataset.jumpTool === id);
      if (jump) jump.hidden = !visible;
    });

    if (emptyBox) emptyBox.hidden = visibleCount > 0;
  }

  searchInput?.addEventListener('input', applyFilter);

  favFilterBtn?.addEventListener('click', () => {
    onlyFavs = !onlyFavs;
    favFilterBtn.setAttribute('aria-pressed', String(onlyFavs));
    sfx.click();
    applyFilter();
  });

  clearFilterBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    onlyFavs = false;
    favFilterBtn?.setAttribute('aria-pressed', 'false');
    applyFilter();
  });

  onLangChangeCallbacks.push(syncFavUi);
  syncFavUi();
  applyFilter();
}

// ============================================================================
// TOOL 10: Text & Code Diff (LCS Line Diff)
// ============================================================================

function computeLineDiff(linesA, linesB, { ignoreWs = false, ignoreCase = false } = {}) {
  const norm = (line) => {
    let s = line;
    if (ignoreWs) s = s.trim().replace(/\s+/g, ' ');
    if (ignoreCase) s = s.toLowerCase();
    return s;
  };

  const n = linesA.length;
  const m = linesB.length;
  const normA = linesA.map(norm);
  const normB = linesB.map(norm);

  // LCS DP table
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (normA[i] === normB[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const ops = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (normA[i] === normB[j]) {
      ops.push({ type: 'same', lnA: i + 1, lnB: j + 1, text: linesB[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: 'del', lnA: i + 1, lnB: '', text: linesA[i] });
      i++;
    } else {
      ops.push({ type: 'add', lnA: '', lnB: j + 1, text: linesB[j] });
      j++;
    }
  }
  while (i < n) {
    ops.push({ type: 'del', lnA: i + 1, lnB: '', text: linesA[i] });
    i++;
  }
  while (j < m) {
    ops.push({ type: 'add', lnA: '', lnB: j + 1, text: linesB[j] });
    j++;
  }
  return ops;
}

function initDiffTool() {
  const aEl = document.getElementById('df-a');
  const bEl = document.getElementById('df-b');
  const wsChk = document.getElementById('df-ignore-ws');
  const ciChk = document.getElementById('df-ignore-case');
  const outEl = document.getElementById('df-output');
  const addCountEl = document.getElementById('df-add-count');
  const delCountEl = document.getElementById('df-del-count');
  const sameCountEl = document.getElementById('df-same-count');

  if (!aEl || !bEl || !outEl) return;

  const SAMPLE_A = 'server:\n  host: 0.0.0.0\n  port: 8080\n  debug: true\n  workers: 2\n  cache: memory';
  const SAMPLE_B = 'server:\n  host: 127.0.0.1\n  port: 8080\n  debug: false\n  workers: 4\n  cache: redis\n  tls: enabled';

  let lastPatchText = '';

  function renderDiff() {
    const rawA = aEl.value.replace(/\r\n/g, '\n');
    const rawB = bEl.value.replace(/\r\n/g, '\n');
    const linesA = rawA === '' ? [] : rawA.split('\n');
    const linesB = rawB === '' ? [] : rawB.split('\n');

    const ops = computeLineDiff(linesA, linesB, {
      ignoreWs: wsChk.checked,
      ignoreCase: ciChk.checked
    });

    let adds = 0;
    let dels = 0;
    let sames = 0;

    const patchLines = [];
    const html = ops.map((op) => {
      if (op.type === 'add') {
        adds++;
        patchLines.push(`+ ${op.text}`);
        return `<div class="diff-line diff-line-add"><span class="diff-ln"></span><span class="diff-ln">${op.lnB}</span><span class="diff-sig">+</span><span>${escapeHtml(op.text)}</span></div>`;
      }
      if (op.type === 'del') {
        dels++;
        patchLines.push(`- ${op.text}`);
        return `<div class="diff-line diff-line-del"><span class="diff-ln">${op.lnA}</span><span class="diff-ln"></span><span class="diff-sig">-</span><span>${escapeHtml(op.text)}</span></div>`;
      }
      sames++;
      patchLines.push(`  ${op.text}`);
      return `<div class="diff-line"><span class="diff-ln">${op.lnA}</span><span class="diff-ln">${op.lnB}</span><span class="diff-sig"> </span><span>${escapeHtml(op.text)}</span></div>`;
    }).join('');

    lastPatchText = patchLines.join('\n');
    addCountEl.textContent = `+${adds}`;
    delCountEl.textContent = `-${dels}`;
    sameCountEl.textContent = `=${sames}`;

    outEl.innerHTML = html || `<div class="diff-line"><span class="diff-ln"></span><span class="diff-ln"></span><span class="diff-sig"> </span><span>${TRANSLATIONS[currentLang].dfNoDiff}</span></div>`;
  }

  [aEl, bEl].forEach((el) => el.addEventListener('input', renderDiff));
  [wsChk, ciChk].forEach((el) => el.addEventListener('change', renderDiff));

  document.getElementById('df-sample')?.addEventListener('click', () => {
    aEl.value = SAMPLE_A;
    bEl.value = SAMPLE_B;
    renderDiff();
  });

  document.getElementById('df-swap')?.addEventListener('click', () => {
    const tmp = aEl.value;
    aEl.value = bEl.value;
    bEl.value = tmp;
    renderDiff();
  });

  document.getElementById('df-copy')?.addEventListener('click', () => copyText(lastPatchText));
  document.getElementById('df-clear')?.addEventListener('click', () => {
    aEl.value = '';
    bEl.value = '';
    renderDiff();
  });

  aEl.value = SAMPLE_A;
  bEl.value = SAMPLE_B;
  onLangChangeCallbacks.push(renderDiff);
  renderDiff();
}

// ============================================================================
// TOOL 11: Live Regex Tester
// ============================================================================

function initRegexTool() {
  const patternEl = document.getElementById('rx-pattern');
  const flagChks = [...document.querySelectorAll('.rx-flag')];
  const flagsPreview = document.getElementById('rx-flags-preview');
  const textEl = document.getElementById('rx-text');
  const errEl = document.getElementById('rx-error');
  const countBadge = document.getElementById('rx-count-badge');
  const highlightEl = document.getElementById('rx-highlight');
  const matchesBlock = document.getElementById('rx-matches-block');
  const matchListEl = document.getElementById('rx-match-list');

  if (!patternEl || !textEl || !highlightEl) return;

  const PRESETS = {
    email: { pattern: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})', flags: 'gm' },
    ipv4: { pattern: '\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b', flags: 'g' },
    cpf: { pattern: '\\b(\\d{3})\\.(\\d{3})\\.(\\d{3})-(\\d{2})\\b', flags: 'g' },
    url: { pattern: 'https?:\\/\\/[\\w.-]+(?:\\/[\\w\\-._~:/?#[\\]@!$&\'()*+,;=%]*)?', flags: 'gi' },
    date: { pattern: '\\b(\\d{4})-(\\d{2})-(\\d{2})\\b', flags: 'g' }
  };

  function runRegex() {
    const flags = flagChks.filter((c) => c.checked).map((c) => c.value).join('');
    flagsPreview.textContent = flags;
    const pattern = patternEl.value;
    const text = textEl.value;
    const d = TRANSLATIONS[currentLang];

    if (!pattern) {
      errEl.hidden = true;
      countBadge.textContent = d.rxCount(0);
      highlightEl.textContent = text;
      matchesBlock.hidden = true;
      return;
    }

    let re;
    try {
      re = new RegExp(pattern, flags);
      errEl.hidden = true;
    } catch (err) {
      errEl.textContent = d.rxInvalid(err.message);
      errEl.hidden = false;
      countBadge.textContent = d.rxCount(0);
      highlightEl.textContent = text;
      matchesBlock.hidden = true;
      return;
    }

    const matches = [];
    if (flags.includes('g')) {
      let m;
      let guard = 0;
      while ((m = re.exec(text)) !== null && guard < 500) {
        guard++;
        matches.push({ value: m[0], index: m.index, groups: m.slice(1) });
        if (m[0].length === 0) re.lastIndex++;
      }
    } else {
      const m = re.exec(text);
      if (m) matches.push({ value: m[0], index: m.index, groups: m.slice(1) });
    }

    countBadge.textContent = d.rxCount(matches.length);

    // Safe highlighted rendering
    let outHtml = '';
    let cursor = 0;
    matches.forEach((m) => {
      if (m.index >= cursor) {
        outHtml += escapeHtml(text.slice(cursor, m.index));
        outHtml += `<mark class="rx-mark">${escapeHtml(m.value || '∅')}</mark>`;
        cursor = m.index + m.value.length;
      }
    });
    outHtml += escapeHtml(text.slice(cursor));
    highlightEl.innerHTML = outHtml;

    if (matches.length) {
      matchListEl.innerHTML = matches.slice(0, 50).map((m, idx) => {
        const groupsHtml = m.groups.length
          ? m.groups.map((g, gi) => `<span class="rx-group-pill">$${gi + 1}: ${escapeHtml(g ?? '')}</span>`).join('')
          : '';
        return `
          <li class="rx-match-item">
            <span class="rx-match-idx">#${idx + 1} @${m.index}</span>
            <code>${escapeHtml(m.value)}</code>
            ${groupsHtml}
          </li>
        `;
      }).join('');
      matchesBlock.hidden = false;
    } else {
      matchesBlock.hidden = true;
    }
  }

  patternEl.addEventListener('input', runRegex);
  textEl.addEventListener('input', runRegex);
  flagChks.forEach((c) => c.addEventListener('change', runRegex));

  document.querySelectorAll('[data-rx-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const p = PRESETS[chip.dataset.rxPreset];
      if (!p) return;
      patternEl.value = p.pattern;
      flagChks.forEach((c) => { c.checked = p.flags.includes(c.value); });
      sfx.click();
      runRegex();
    });
  });

  onLangChangeCallbacks.push(runRegex);
  runRegex();
}

// ============================================================================
// Controls & Bootstrap
// ============================================================================

function initControls() {
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, { notify: true }));
  });
  document.querySelectorAll('.lang-quick-toggle').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(currentLang === 'pt' ? 'en' : 'pt', { notify: true }));
  });
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme, { notify: true }));
  });
}

applyTheme(currentTheme, { persist: false, notify: false });
applyLanguage(currentLang, { persist: false, notify: false });
initDesktopSidebar();
initControls();
initDrawer();
initScrollspy();
initCommandPalette();
initClock();
initPasswordGenerator();
initImageTool();
initCidrCalculator();
initDevKit();
initHashTool();
initCryptoTool();
initUniversalConverter();
initDateTimeConverter();
initColorConverter();
initToolsSearchAndFavorites();
initDiffTool();
initRegexTool();
initSfx();
registerPwa();
