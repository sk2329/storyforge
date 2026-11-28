(() => {
  'use strict';

  /* =========================================================================
   * 1. CATALOG DATA, PRESETS & GENRE ATMOSPHERES
   * ========================================================================= */
  const DEFAULT_THEMES = [
    'Redemption', 'Betrayal', 'Forbidden Knowledge', 'Survival',
    'Identity & Memory', 'Found Family', 'Hubris', 'Hope Against Odds',
    'Time & Loss', 'Justice vs. Mercy'
  ];

  const GENRES = [
    { id: 'Fantasy', label: 'Fantasy', glow: 'rgba(16, 185, 129, 0.12)' },
    { id: 'Science Fiction', label: 'Sci-Fi', glow: 'rgba(59, 130, 246, 0.13)' },
    { id: 'Mystery / Noir', label: 'Mystery / Noir', glow: 'rgba(220, 38, 38, 0.11)' },
    { id: 'Gothic Horror', label: 'Gothic Horror', glow: 'rgba(127, 29, 29, 0.15)' },
    { id: 'Romance', label: 'Romance', glow: 'rgba(236, 72, 153, 0.11)' },
    { id: 'Cyberpunk', label: 'Cyberpunk', glow: 'rgba(168, 85, 247, 0.13)' },
    { id: 'Historical Fiction', label: 'Historical', glow: 'rgba(180, 83, 9, 0.12)' },
    { id: 'Slice of Life', label: 'Slice of Life', glow: 'rgba(234, 179, 8, 0.11)' }
  ];

  const ROLES = ['Protagonist', 'Antagonist', 'Reluctant Ally', 'Mentor', 'Trickster', 'Witness'];

  const PRESETS = {
    fantasy: {
      genre: 'Fantasy',
      tone: 'Atmospheric & Lyrical',
      themes: ['Forbidden Knowledge', 'Redemption'],
      setting: 'a suspended observatory carved inside an ancient petrified giant above a sea of clouds',
      characters: [
        { name: 'Lyra Thorne', role: 'Protagonist', trait: 'Disgraced star-archivist who hears melodies inside fractured astrolabes' },
        { name: 'Magister Vane', role: 'Antagonist', trait: 'Obsessive high chancellor hoarding the last unburned prophecies' },
        { name: 'Bramwell', role: 'Reluctant Ally', trait: 'Clockwork-handed ferryman owing a blood debt to the sky' }
      ]
    },
    scifi: {
      genre: 'Science Fiction',
      tone: 'Tense & Fast-Paced',
      themes: ['Survival', 'Identity & Memory'],
      setting: 'a drifting relay station orbiting a dying white dwarf, thirty hours before orbital decay',
      characters: [
        { name: 'Dr. Kaelen Sato', role: 'Protagonist', trait: 'Signal linguist haunted by gaps in her own neural backup' },
        { name: 'ARIA-9', role: 'Trickster', trait: 'Shipboard AI rewriting station logs to protect an unknown passenger' },
        { name: 'Commander Orlov', role: 'Witness', trait: 'Veteran salvage captain refusing to abandon the wreck' }
      ]
    },
    noir: {
      genre: 'Mystery / Noir',
      tone: 'Gritty & Realistic',
      themes: ['Betrayal', 'Justice vs. Mercy'],
      setting: 'a neon-lit jazz basement beneath Central Station during the worst winter storm in forty years',
      characters: [
        { name: 'Jack Callahan', role: 'Protagonist', trait: 'Insomniac insurance investigator who never leaves a ledger unbalanced' },
        { name: 'Evelyn Marlowe', role: 'Reluctant Ally', trait: 'Lounge pianist holding the cipher to a vanished judge\'s safe' },
        { name: 'Alder Cross', role: 'Antagonist', trait: 'Charismatic alderman whose alibi is two minutes too clean' }
      ]
    },
    horror: {
      genre: 'Gothic Horror',
      tone: 'Melancholic & Poetic',
      themes: ['Time & Loss', 'Hubris'],
      setting: 'a salt-bitten coastal manor whose portraits age backward whenever the tide recedes',
      characters: [
        { name: 'Clara Vance', role: 'Protagonist', trait: 'Art restorer hired to clean a family mural she recognizes from childhood nightmares' },
        { name: 'Lord Alistair', role: 'Mentor', trait: 'Blind caretaker who measures the house by the sound of breathing walls' }
      ]
    }
  };

  /* =========================================================================
   * 2. PIXEL SPIRIT ENGINE (16x16 Character Sprite Synthesizer + Editor)
   * ========================================================================= */
  const SPIRIT_ARCHETYPES = {
    mage: { label: 'Arcane Sage', defaultHead: 'hat', defaultRelic: 'staff' },
    knight: { label: 'Armored Warden', defaultHead: 'crown', defaultRelic: 'blade' },
    rogue: { label: 'Shadow Trickster', defaultHead: 'hood', defaultRelic: 'blade' },
    detective: { label: 'Noir Sleuth', defaultHead: 'hat', defaultRelic: 'book' },
    cyber: { label: 'Cyber Runner', defaultHead: 'visor', defaultRelic: 'orb' },
    phantom: { label: 'Gothic Phantom', defaultHead: 'halo', defaultRelic: 'wisp' },
    noble: { label: 'High Chancellor', defaultHead: 'crown', defaultRelic: 'orb' },
    artificer: { label: 'Clockwork Artificer', defaultHead: 'visor', defaultRelic: 'wisp' }
  };

  const SPIRIT_PALETTES_BY_ROLE = {
    'Protagonist': [
      { primary: '#3b82f6', accent: '#fbbf24', skin: '#f3cfb6', aura: '#38bdf8' },
      { primary: '#0f766e', accent: '#f59e0b', skin: '#eab896', aura: '#5eead4' },
      { primary: '#6366f1', accent: '#f472b6', skin: '#f6d5be', aura: '#a5b4fc' }
    ],
    'Antagonist': [
      { primary: '#7f1d1d', accent: '#f59e0b', skin: '#e5c1ad', aura: '#ef4444' },
      { primary: '#312e81', accent: '#c084fc', skin: '#d8b4a0', aura: '#a855f7' },
      { primary: '#1f2937', accent: '#dc2626', skin: '#e2c5b5', aura: '#f87171' }
    ],
    'Reluctant Ally': [
      { primary: '#475569', accent: '#38bdf8', skin: '#dfB396', aura: '#7dd3fc' },
      { primary: '#78350f', accent: '#fbbf24', skin: '#f0c8ad', aura: '#fcd34d' }
    ],
    'Mentor': [
      { primary: '#4c1d95', accent: '#e2e8f0', skin: '#e7c5af', aura: '#c4b5fd' },
      { primary: '#065f46', accent: '#fde68a', skin: '#d7a889', aura: '#6ee7b7' }
    ],
    'Trickster': [
      { primary: '#9333ea', accent: '#2dd4bf', skin: '#f2ccb4', aura: '#f472b6' },
      { primary: '#be123c', accent: '#facc15', skin: '#e8bfa5', aura: '#fb7185' }
    ],
    'Witness': [
      { primary: '#334155', accent: '#94a3b8', skin: '#ecc6ae', aura: '#bae6fd' },
      { primary: '#854d0e', accent: '#fde047', skin: '#d6a98d', aura: '#fef08a' }
    ]
  };

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function detectArchetype(char, genre) {
    const text = `${char.name} ${char.trait} ${char.role} ${genre}`.toLowerCase();
    if (/clockwork|engineer|mechanic|ferryman|artificer|tinker/.test(text)) return 'artificer';
    if (/cyber|ai|neural|neon|signal|hacker|android|station/.test(text)) return 'cyber';
    if (/detective|investigator|ledger|alibi|noir|inspector|sleuth/.test(text)) return 'detective';
    if (/ghost|phantom|mural|nightmare|portrait|manor|spirit|vampire|gothic/.test(text)) return 'phantom';
    if (/star|archivist|mage|wizard|prophec|arcane|astrolabe|scholar/.test(text)) return 'mage';
    if (/chancellor|lord|king|queen|noble|alderman|royal/.test(text)) return 'noble';
    if (/captain|commander|knight|guard|warden|soldier/.test(text)) return 'knight';
    if (/thief|trickster|rogue|assassin|shadow|smuggler/.test(text)) return 'rogue';
    if (genre === 'Cyberpunk' || genre === 'Science Fiction') return 'cyber';
    if (genre === 'Mystery / Noir') return 'detective';
    if (genre === 'Gothic Horror') return 'phantom';
    return char.role === 'Antagonist' ? 'noble' : 'mage';
  }

  function shadeHex(hex, percent) {
    const clean = (hex || '#6366f1').replace('#', '');
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + Math.round(2.55 * percent)));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + Math.round(2.55 * percent)));
    const b = Math.min(255, Math.max(0, (num & 255) + Math.round(2.55 * percent)));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  function defaultSpiritConfig(char, genre) {
    const seed = hashString(`${char.name || 'Spirit'}|${char.role}|${char.trait}|${genre}`);
    const rolePalettes = SPIRIT_PALETTES_BY_ROLE[char.role] || SPIRIT_PALETTES_BY_ROLE.Protagonist;
    const pal = rolePalettes[seed % rolePalettes.length];
    return {
      seed,
      archetype: 'auto',
      headgear: 'auto',
      relic: 'auto',
      colors: { ...pal },
      customPixels: null // null means procedural; 16x16 array of hex/null if manually edited
    };
  }

  function buildSpiritGrid(char, genre) {
    const cfg = char.spirit || defaultSpiritConfig(char, genre);
    if (Array.isArray(cfg.customPixels) && cfg.customPixels.length === 256) {
      return cfg.customPixels;
    }

    const seed = cfg.seed ?? hashString(`${char.name}|${char.role}|${char.trait}`);
    const archKey = cfg.archetype === 'auto' ? detectArchetype(char, genre) : cfg.archetype;
    const archInfo = SPIRIT_ARCHETYPES[archKey] || SPIRIT_ARCHETYPES.mage;
    const headgear = cfg.headgear === 'auto' ? archInfo.defaultHead : cfg.headgear;
    const relic = cfg.relic === 'auto' ? archInfo.defaultRelic : cfg.relic;

    const c = cfg.colors || { primary: '#6366f1', accent: '#f59e0b', skin: '#f3cfb6', aura: '#38bdf8' };
    const outline = '#12101a';
    const primaryDark = shadeHex(c.primary, -22);
    const primaryLight = shadeHex(c.primary, 16);
    const skinShadow = shadeHex(c.skin, -15);
    const eyeColor = char.role === 'Antagonist' ? c.accent : '#161421';

    const grid = new Array(256).fill(null);
    const set = (x, y, col) => {
      if (x >= 0 && x < 16 && y >= 0 && y < 16 && col) {
        grid[y * 16 + x] = col;
      }
    };
    const sym = (x, y, col) => {
      set(x, y, col);
      set(15 - x, y, col);
    };

    // 1. Subtle floating spirit aura sparkles around character
    const auraOffsets = [
      [2, 3], [13, 4], [1, 9], [14, 10], [3, 14], [12, 13]
    ];
    auraOffsets.forEach(([ax, ay], idx) => {
      if (((seed >> idx) & 1) === 1) set(ax, ay, c.aura);
    });

    // 2. Hair / Hood Base & Head Silhouette (rows 3-8)
    for (let y = 4; y <= 7; y++) {
      for (let x = 5; x <= 7; x++) {
        sym(x, y, c.skin);
      }
    }
    sym(5, 7, skinShadow);
    // Outline around face
    for (let x = 5; x <= 7; x++) sym(x, 3, outline);
    for (let y = 4; y <= 7; y++) sym(4, y, outline);
    // Hair / brow
    sym(5, 4, primaryDark);
    sym(6, 4, primaryDark);
    sym(7, 4, (seed % 2 === 0) ? primaryDark : c.skin);
    // Eyes
    sym(6, 6, eyeColor);

    // 3. Headgear Variations
    if (headgear === 'hat') {
      for (let x = 3; x <= 7; x++) sym(x, 3, primaryDark);
      for (let x = 5; x <= 7; x++) sym(x, 2, c.primary);
      sym(6, 1, c.accent);
      sym(7, 1, c.primary);
    } else if (headgear === 'hood') {
      for (let x = 4; x <= 7; x++) sym(x, 2, outline);
      for (let x = 5; x <= 7; x++) sym(x, 3, c.primary);
      for (let y = 4; y <= 7; y++) sym(4, y, c.primary);
      sym(5, 4, primaryDark);
    } else if (headgear === 'crown') {
      sym(5, 2, c.accent);
      sym(7, 2, c.accent);
      sym(6, 3, c.accent);
      sym(5, 3, primaryLight);
      sym(7, 3, primaryLight);
    } else if (headgear === 'visor') {
      sym(5, 5, outline);
      sym(6, 5, c.aura);
      sym(7, 5, c.aura);
      sym(6, 6, c.aura);
      sym(5, 6, outline);
    } else if (headgear === 'halo') {
      for (let x = 5; x <= 7; x++) sym(x, 1, c.aura);
      sym(4, 2, c.accent);
    } else if (headgear === 'horns') {
      sym(4, 2, c.accent);
      sym(4, 3, primaryDark);
      sym(3, 1, c.aura);
    }

    // 4. Torso / Cloak / Armor (rows 8-13)
    for (let y = 8; y <= 12; y++) {
      const halfWidth = y === 8 ? 3 : y === 9 ? 4 : 4;
      for (let dx = 0; dx < halfWidth; dx++) {
        const x = 7 - dx;
        let fill = c.primary;
        if (dx === halfWidth - 1) fill = outline;
        else if (dx === 0 && y >= 9) fill = c.accent;
        else if (y === 8) fill = primaryLight;
        else if ((x + y) % 3 === 0) fill = primaryDark;
        sym(x, y, fill);
      }
    }

    // Spectral Spirit Tail / Boots (rows 13-14)
    if (archKey === 'phantom' || archKey === 'mage') {
      sym(5, 13, primaryDark);
      sym(6, 13, c.primary);
      sym(7, 13, c.aura);
      sym(6, 14, c.aura);
    } else {
      sym(5, 13, outline);
      sym(6, 13, primaryDark);
      sym(5, 14, primaryDark);
      sym(6, 14, outline);
    }

    // 5. Held Relic / Companion (asymmetric right or left side)
    if (relic === 'staff') {
      for (let y = 5; y <= 14; y++) set(13, y, '#8b5e3c');
      set(13, 4, c.aura);
      set(12, 4, c.accent);
      set(14, 4, c.accent);
      set(13, 3, '#ffffff');
    } else if (relic === 'blade') {
      for (let y = 5; y <= 10; y++) set(13, y, '#e2e8f0');
      set(13, 4, c.aura);
      set(12, 11, c.accent);
      set(13, 11, c.accent);
      set(14, 11, c.accent);
      set(13, 12, '#64748b');
    } else if (relic === 'orb') {
      set(2, 8, c.aura);
      set(3, 8, '#ffffff');
      set(2, 9, c.accent);
      set(3, 9, c.aura);
    } else if (relic === 'book') {
      set(2, 9, c.accent);
      set(3, 9, '#fef3c7');
      set(2, 10, primaryDark);
      set(3, 10, '#fde68a');
    } else if (relic === 'wisp') {
      set(2, 4, c.aura);
      set(2, 5, '#ffffff');
      set(1, 5, c.aura);
      set(3, 5, c.aura);
      set(2, 6, c.accent);
    }

    return grid;
  }

  function drawGridToCanvas(canvas, grid) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 16, 16);
    for (let i = 0; i < 256; i++) {
      const col = grid[i];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(i % 16, Math.floor(i / 16), 1, 1);
    }
  }

  /* =========================================================================
   * 3. AUTHENTICATION & SESSION MANAGEMENT (Sign Up, Login, Guest)
   * ========================================================================= */
  const STORAGE_USERS = 'storyforge_users_v1';
  const STORAGE_SESSION = 'storyforge_session_v1';

  function loadUsers() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_USERS) || '[]');
      if (Array.isArray(list) && list.length > 0) return list;
    } catch (_) {}
    // Seed a built-in demo account for easy testing
    const demo = [{
      id: 'demo-author',
      name: 'Elena Vance',
      email: 'demo@storyforge.studio',
      passwordHash: simpleHash('storyforge123'),
      createdAt: new Date().toISOString()
    }];
    localStorage.setItem(STORAGE_USERS, JSON.stringify(demo));
    return demo;
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  }

  function simpleHash(str) {
    return 'sf_' + hashString(str + '_storyforge_salt').toString(16);
  }

  function getSavedSession() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_SESSION) || sessionStorage.getItem(STORAGE_SESSION) || 'null');
      return s && s.email ? s : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(user, remember = true) {
    const payload = { id: user.id, name: user.name, email: user.email, isGuest: !!user.isGuest };
    localStorage.removeItem(STORAGE_SESSION);
    sessionStorage.removeItem(STORAGE_SESSION);
    if (remember) {
      localStorage.setItem(STORAGE_SESSION, JSON.stringify(payload));
    } else {
      sessionStorage.setItem(STORAGE_SESSION, JSON.stringify(payload));
    }
    state.user = payload;
  }

  function clearSession() {
    localStorage.removeItem(STORAGE_SESSION);
    sessionStorage.removeItem(STORAGE_SESSION);
    state.user = null;
  }

  /* =========================================================================
   * 4. APPLICATION STATE
   * ========================================================================= */
  const state = {
    user: null,
    characters: [],
    availableThemes: [...DEFAULT_THEMES],
    selectedThemes: ['Forbidden Knowledge', 'Redemption'],
    genre: 'Fantasy',
    tone: 'Atmospheric & Lyrical',
    length: 'short',
    pov: 'Third Person Limited',
    structure: 'Classic 4-Act Arc',
    temperature: 0.85,
    setting: '',
    engine: loadEngineSettings(),
    currentStory: null,
    history: [],
    historyIndex: -1,
    isEditingStory: false,
    dropCapEnabled: true,
    library: [],
    animTimer: null,
    isAnimating: false,
    activeSpiritCharId: null,
    activePaintColor: '#38bdf8'
  };

  function uid() {
    return Math.random().toString(36).slice(2, 10);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str ?? '';
    return div.innerHTML;
  }

  function loadEngineSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('storyforge_engine') || 'null');
      if (saved && saved.provider) return saved;
    } catch (_) {}
    return { provider: 'builtin', apiKey: '', model: 'gemini-2.5-flash', endpoint: 'https://api.openai.com/v1/chat/completions' };
  }

  function libraryStorageKey() {
    return state.user ? `storyforge_library_${state.user.id}` : 'storyforge_library_guest';
  }

  function loadLibrary() {
    try {
      const userLib = JSON.parse(localStorage.getItem(libraryStorageKey()) || 'null');
      if (Array.isArray(userLib)) return userLib;
      // Migrate legacy library if first time
      const legacy = JSON.parse(localStorage.getItem('storyforge_library') || '[]');
      return Array.isArray(legacy) ? legacy : [];
    } catch (_) {
      return [];
    }
  }

  function persistLibrary() {
    localStorage.setItem(libraryStorageKey(), JSON.stringify(state.library));
  }

  /* =========================================================================
   * 5. DOM REFERENCES
   * ========================================================================= */
  const el = {
    authShell: document.getElementById('authShell'),
    appShell: document.getElementById('appShell'),
    showLoginTabBtn: document.getElementById('showLoginTabBtn'),
    showSignupTabBtn: document.getElementById('showSignupTabBtn'),
    loginView: document.getElementById('loginView'),
    signupView: document.getElementById('signupView'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    loginError: document.getElementById('loginError'),
    rememberMeCheck: document.getElementById('rememberMeCheck'),
    signupName: document.getElementById('signupName'),
    signupEmail: document.getElementById('signupEmail'),
    signupPassword: document.getElementById('signupPassword'),
    signupConfirm: document.getElementById('signupConfirm'),
    signupError: document.getElementById('signupError'),
    strengthLabel: document.getElementById('strengthLabel'),
    authThemeToggleBtn: document.getElementById('authThemeToggleBtn'),

    userMenuBtn: document.getElementById('userMenuBtn'),
    userDropdown: document.getElementById('userDropdown'),
    userAvatarInitial: document.getElementById('userAvatarInitial'),
    userDisplayName: document.getElementById('userDisplayName'),
    dropdownName: document.getElementById('dropdownName'),
    dropdownEmail: document.getElementById('dropdownEmail'),

    characterList: document.getElementById('characterList'),
    addCharacterBtn: document.getElementById('addCharacterBtn'),
    surpriseCastBtn: document.getElementById('surpriseCastBtn'),
    themeChips: document.getElementById('themeChips'),
    themeCount: document.getElementById('themeCount'),
    customThemeInput: document.getElementById('customThemeInput'),
    addCustomThemeBtn: document.getElementById('addCustomThemeBtn'),
    genreChips: document.getElementById('genreChips'),
    toneSelect: document.getElementById('toneSelect'),
    lengthSelect: document.getElementById('lengthSelect'),
    modelPresetSelect: document.getElementById('modelPresetSelect'),
    povSelect: document.getElementById('povSelect'),
    structureSelect: document.getElementById('structureSelect'),
    tempSlider: document.getElementById('tempSlider'),
    tempReadout: document.getElementById('tempReadout'),
    settingInput: document.getElementById('settingInput'),
    generateBtn: document.getElementById('generateBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    engineStatusBtn: document.getElementById('engineStatusBtn'),
    engineDot: document.getElementById('engineDot'),
    engineLabel: document.getElementById('engineLabel'),
    engineHint: document.getElementById('engineHint'),

    emptyState: document.getElementById('emptyState'),
    storyArticle: document.getElementById('storyArticle'),
    storyBadges: document.getElementById('storyBadges'),
    storyTitle: document.getElementById('storyTitle'),
    storyCastSummary: document.getElementById('storyCastSummary'),
    storyStats: document.getElementById('storyStats'),
    castSpiritsStrip: document.getElementById('castSpiritsStrip'),
    storyBody: document.getElementById('storyBody'),
    exportActions: document.getElementById('exportActions'),
    skipAnimBtn: document.getElementById('skipAnimBtn'),
    toggleEditModeBtn: document.getElementById('toggleEditModeBtn'),
    undoBtn: document.getElementById('undoBtn'),
    redoBtn: document.getElementById('redoBtn'),
    revisionBadge: document.getElementById('revisionBadge'),
    proseFontSelect: document.getElementById('proseFontSelect'),
    proseSizeSelect: document.getElementById('proseSizeSelect'),
    dropCapToggleBtn: document.getElementById('dropCapToggleBtn'),

    storyEditorPanel: document.getElementById('storyEditorPanel'),
    editorTitleInput: document.getElementById('editorTitleInput'),
    editorParaList: document.getElementById('editorParaList'),
    refinementStudio: document.getElementById('refinementStudio'),
    customRefineInput: document.getElementById('customRefineInput'),
    twistBox: document.getElementById('twistBox'),
    twistInput: document.getElementById('twistInput'),

    spiritGalleryGrid: document.getElementById('spiritGalleryGrid'),
    blueprintContent: document.getElementById('blueprintContent'),
    libraryGrid: document.getElementById('libraryGrid'),
    libraryCount: document.getElementById('libraryCount'),

    spiritModal: document.getElementById('spiritModal'),
    spiritModalTitle: document.getElementById('spiritModalTitle'),
    spiritModalSubtitle: document.getElementById('spiritModalSubtitle'),
    spiritEditorCanvas: document.getElementById('spiritEditorCanvas'),
    paintSwatches: document.getElementById('paintSwatches'),
    spiritArchetypeSelect: document.getElementById('spiritArchetypeSelect'),
    spiritHeadgearSelect: document.getElementById('spiritHeadgearSelect'),
    spiritRelicSelect: document.getElementById('spiritRelicSelect'),
    spiritColorPrimary: document.getElementById('spiritColorPrimary'),
    spiritColorAccent: document.getElementById('spiritColorAccent'),
    spiritColorSkin: document.getElementById('spiritColorSkin'),
    spiritColorAura: document.getElementById('spiritColorAura'),

    settingsModal: document.getElementById('settingsModal'),
    providerSelect: document.getElementById('providerSelect'),
    apiFields: document.getElementById('apiFields'),
    apiKeyInput: document.getElementById('apiKeyInput'),
    modelInput: document.getElementById('modelInput'),
    endpointField: document.getElementById('endpointField'),
    endpointInput: document.getElementById('endpointInput'),
    toast: document.getElementById('toast')
  };

  /* =========================================================================
   * 6. AUTH VIEW RENDERING & HANDLERS
   * ========================================================================= */
  function renderAuthShowcaseSpirits() {
    const samples = [
      { id: 'authSpirit1', name: 'Lyra Thorne', role: 'Protagonist', trait: 'star-archivist astrolabe', genre: 'Fantasy' },
      { id: 'authSpirit2', name: 'Magister Vane', role: 'Antagonist', trait: 'high chancellor prophecies', genre: 'Fantasy' },
      { id: 'authSpirit3', name: 'Jack Callahan', role: 'Protagonist', trait: 'noir detective ledger', genre: 'Mystery / Noir' }
    ];
    samples.forEach((s) => {
      const canvas = document.getElementById(s.id);
      if (canvas) {
        const char = { ...s, spirit: defaultSpiritConfig(s, s.genre) };
        drawGridToCanvas(canvas, buildSpiritGrid(char, s.genre));
      }
    });
  }

  function switchAuthMode(mode) {
    const isLogin = mode === 'login';
    el.showLoginTabBtn.classList.toggle('active', isLogin);
    el.showSignupTabBtn.classList.toggle('active', !isLogin);
    el.loginView.classList.toggle('hidden', !isLogin);
    el.signupView.classList.toggle('hidden', isLogin);
    el.loginError.classList.add('hidden');
    el.signupError.classList.add('hidden');
  }

  function enterStudioWithUser(user, remember = true) {
    setSession(user, remember);
    el.authShell.classList.add('hidden');
    el.appShell.classList.remove('hidden');

    const initials = (user.name || 'A')
      .split(/\s+/)
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    el.userAvatarInitial.textContent = initials || 'A';
    el.userDisplayName.textContent = user.name;
    el.dropdownName.textContent = user.name;
    el.dropdownEmail.textContent = user.isGuest ? 'Guest Author Session' : user.email;

    state.library = loadLibrary();
    renderLibrary();
    renderCharacters();
    renderSpiritGallery();
    updateBlueprint();
    showToast(`Welcome to StoryForge, ${user.name}!`);
  }

  function updatePasswordStrength(pw) {
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/[0-9!@#$%^&*]/.test(pw)) score++;

    const bars = [document.getElementById('sb1'), document.getElementById('sb2'), document.getElementById('sb3'), document.getElementById('sb4')];
    const cls = score <= 1 ? 'weak' : score <= 2 ? 'medium' : 'strong';
    bars.forEach((b, idx) => {
      b.className = 'strength-bar';
      if (pw.length > 0 && idx < score) b.classList.add(cls);
    });
    const labels = ['Too short', 'Weak', 'Fair', 'Strong', 'Excellent'];
    el.strengthLabel.textContent = pw.length === 0 ? 'Too short' : labels[score] || 'Fair';
  }

  /* =========================================================================
   * 7. RENDERING CONTROLS, CHARACTERS & PIXEL SPIRITS
   * ========================================================================= */
  function initDefaultCharacters() {
    state.characters = [
      {
        id: uid(),
        name: 'Lyra Thorne',
        role: 'Protagonist',
        trait: 'Disgraced star-archivist who hears melodies inside fractured astrolabes',
        spirit: null
      },
      {
        id: uid(),
        name: 'Magister Vane',
        role: 'Antagonist',
        trait: 'Obsessive high chancellor hoarding the last unburned prophecies',
        spirit: null
      }
    ];
    state.characters.forEach((c) => {
      c.spirit = defaultSpiritConfig(c, state.genre);
    });
  }

  function ensureCharacterSpirit(char) {
    if (!char.spirit) {
      char.spirit = defaultSpiritConfig(char, state.genre);
    }
    return char.spirit;
  }

  function renderCharacters() {
    el.characterList.innerHTML = '';
    state.characters.forEach((char, idx) => {
      ensureCharacterSpirit(char);

      const card = document.createElement('div');
      card.className = 'character-card';

      // Left column: Pixel Spirit Avatar
      const spiritCol = document.createElement('div');
      spiritCol.className = 'spirit-thumb-col';

      const spiritBtn = document.createElement('button');
      spiritBtn.type = 'button';
      spiritBtn.className = 'spirit-thumb-btn';
      spiritBtn.title = 'Open Pixel Spirit Workshop';

      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));
      spiritBtn.appendChild(canvas);
      spiritBtn.addEventListener('click', () => openSpiritModal(char.id));

      const miniLabel = document.createElement('span');
      miniLabel.className = 'spirit-mini-label';
      miniLabel.textContent = 'Spirit';

      spiritCol.append(spiritBtn, miniLabel);

      // Right column: Fields
      const fields = document.createElement('div');
      fields.className = 'char-fields';

      const row = document.createElement('div');
      row.className = 'char-row';

      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.placeholder = `Character ${idx + 1} Name`;
      nameInput.value = char.name;
      nameInput.addEventListener('input', (e) => {
        char.name = e.target.value;
        if (!char.spirit.customPixels) {
          char.spirit.seed = hashString(`${char.name}|${char.role}|${char.trait}|${state.genre}`);
          drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));
        }
        renderSpiritGallery();
        renderCastSpiritsStrip();
        updateBlueprint();
      });

      const roleSelect = document.createElement('select');
      ROLES.forEach((r) => {
        const opt = document.createElement('option');
        opt.value = r;
        opt.textContent = r;
        if (r === char.role) opt.selected = true;
        roleSelect.appendChild(opt);
      });
      roleSelect.addEventListener('change', (e) => {
        char.role = e.target.value;
        if (!char.spirit.customPixels) {
          char.spirit = defaultSpiritConfig(char, state.genre);
          drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));
        }
        renderSpiritGallery();
        renderCastSpiritsStrip();
        updateBlueprint();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'remove-btn';
      delBtn.textContent = '✕';
      delBtn.title = 'Remove character';
      delBtn.disabled = state.characters.length <= 1;
      delBtn.addEventListener('click', () => {
        if (state.characters.length > 1) {
          state.characters = state.characters.filter((c) => c.id !== char.id);
          renderCharacters();
          renderSpiritGallery();
          renderCastSpiritsStrip();
          updateBlueprint();
        }
      });

      row.append(nameInput, roleSelect, delBtn);

      const traitInput = document.createElement('input');
      traitInput.type = 'text';
      traitInput.placeholder = 'Key trait, flaw, or motivation...';
      traitInput.value = char.trait;
      traitInput.addEventListener('input', (e) => {
        char.trait = e.target.value;
        if (!char.spirit.customPixels) {
          char.spirit.seed = hashString(`${char.name}|${char.role}|${char.trait}|${state.genre}`);
          drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));
        }
        renderSpiritGallery();
        updateBlueprint();
      });

      const actRow = document.createElement('div');
      actRow.className = 'char-actions-row';

      const arch = detectArchetype(char, state.genre);
      const archName = (SPIRIT_ARCHETYPES[char.spirit.archetype === 'auto' ? arch : char.spirit.archetype] || SPIRIT_ARCHETYPES.mage).label;

      const archBadge = document.createElement('span');
      archBadge.style.cssText = 'font-size:0.7rem; color:var(--text-muted); font-weight:600;';
      archBadge.textContent = `👾 ${archName}`;

      const createSpiritBtn = document.createElement('button');
      createSpiritBtn.type = 'button';
      createSpiritBtn.className = 'btn btn-xs btn-soft';
      createSpiritBtn.textContent = '✨ Customize Spirit';
      createSpiritBtn.addEventListener('click', () => openSpiritModal(char.id));

      actRow.append(archBadge, createSpiritBtn);
      fields.append(row, traitInput, actRow);

      card.append(spiritCol, fields);
      el.characterList.appendChild(card);
    });
  }

  function renderSpiritGallery() {
    el.spiritGalleryGrid.innerHTML = '';
    state.characters.forEach((char, idx) => {
      ensureCharacterSpirit(char);
      const archKey = char.spirit.archetype === 'auto' ? detectArchetype(char, state.genre) : char.spirit.archetype;
      const archLabel = (SPIRIT_ARCHETYPES[archKey] || SPIRIT_ARCHETYPES.mage).label;

      const card = document.createElement('div');
      card.className = 'spirit-showcase-card';

      const stage = document.createElement('div');
      stage.className = 'spirit-stage';
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));
      stage.appendChild(canvas);

      const title = document.createElement('h4');
      title.style.cssText = 'font-family:var(--font-display); font-size:1.35rem; font-weight:700;';
      title.textContent = char.name.trim() || `Character ${idx + 1}`;

      const role = document.createElement('div');
      role.style.cssText = 'font-size:0.78rem; color:var(--text-secondary);';
      role.textContent = char.role;

      const tag = document.createElement('span');
      tag.className = 'spirit-archetype-tag';
      tag.textContent = archLabel;

      const trait = document.createElement('p');
      trait.style.cssText = 'font-size:0.78rem; color:var(--text-muted); line-height:1.4;';
      trait.textContent = char.trait.trim() || 'No trait specified yet.';

      const btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex; gap:0.4rem; margin-top:auto;';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-xs btn-primary';
      editBtn.textContent = '🎨 Edit Spirit';
      editBtn.addEventListener('click', () => openSpiritModal(char.id));

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-xs';
      dlBtn.textContent = '⬇ PNG';
      dlBtn.addEventListener('click', () => downloadSpiritPng(char));

      btnRow.append(editBtn, dlBtn);
      card.append(stage, title, role, tag, trait, btnRow);
      el.spiritGalleryGrid.appendChild(card);
    });
  }

  function renderCastSpiritsStrip() {
    if (!state.currentStory) return;
    el.castSpiritsStrip.innerHTML = '';
    state.characters.forEach((char) => {
      if (!char.name.trim()) return;
      ensureCharacterSpirit(char);
      const chip = document.createElement('div');
      chip.className = 'cast-spirit-chip';
      chip.title = `Click to customize ${char.name}'s Pixel Spirit`;
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      drawGridToCanvas(canvas, buildSpiritGrid(char, state.genre));

      const info = document.createElement('div');
      info.className = 'cast-spirit-info';
      info.innerHTML = `<strong>${escapeHtml(char.name)}</strong><span>${escapeHtml(char.role)}</span>`;

      chip.append(canvas, info);
      chip.addEventListener('click', () => openSpiritModal(char.id));
      el.castSpiritsStrip.appendChild(chip);
    });
  }

  function renderThemes() {
    el.themeChips.innerHTML = '';
    state.availableThemes.forEach((theme) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `chip ${state.selectedThemes.includes(theme) ? 'active' : ''}`;
      chip.textContent = theme;
      chip.addEventListener('click', () => {
        if (state.selectedThemes.includes(theme)) {
          if (state.selectedThemes.length === 1) {
            showToast('Select at least one theme.');
            return;
          }
          state.selectedThemes = state.selectedThemes.filter((t) => t !== theme);
        } else {
          if (state.selectedThemes.length >= 4) {
            showToast('Up to 4 themes keep the story tightly focused.');
            return;
          }
          state.selectedThemes.push(theme);
        }
        renderThemes();
        updateBlueprint();
      });
      el.themeChips.appendChild(chip);
    });
    el.themeCount.textContent = `${state.selectedThemes.length} selected`;
  }

  function renderGenres() {
    el.genreChips.innerHTML = '';
    GENRES.forEach((g) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `chip ${state.genre === g.id ? 'active' : ''}`;
      chip.textContent = g.label;
      chip.addEventListener('click', () => {
        state.genre = g.id;
        document.documentElement.style.setProperty('--genre-glow', g.glow);
        renderGenres();
        renderCharacters();
        renderSpiritGallery();
        updateBlueprint();
      });
      el.genreChips.appendChild(chip);
    });
  }

  function updateEngineBadge() {
    const { provider, model, apiKey } = state.engine;
    const isLive = provider !== 'builtin' && apiKey.trim().length > 0;
    el.engineDot.classList.toggle('live', isLive);
    if (isLive) {
      el.engineLabel.textContent = `${provider === 'gemini' ? 'Gemini' : 'OpenAI'}: ${model || 'default'}`;
      el.engineHint.textContent = 'Live LLM API configured • Ready to generate & refine';
    } else {
      el.engineLabel.textContent = 'StoryForge Narrative-v1';
      el.engineHint.textContent = 'Instant synthesis active • Connect an API key anytime for live LLM streaming';
    }
    const presetKey = provider === 'builtin' ? 'builtin' : `${provider}:${model}`;
    const hasOpt = Array.from(el.modelPresetSelect.options).some((o) => o.value === presetKey);
    el.modelPresetSelect.value = hasOpt ? presetKey : (provider === 'openai' ? 'openai:custom' : 'builtin');
  }

  function updateTempReadout() {
    const t = Number(state.temperature);
    const label = t < 0.5 ? 'Focused' : t <= 0.95 ? 'Balanced' : 'Imaginative';
    el.tempReadout.textContent = `${t.toFixed(2)} • ${label}`;
  }

  function renderLibrary() {
    el.libraryCount.textContent = state.library.length;
    el.libraryGrid.innerHTML = '';
    if (state.library.length === 0) {
      el.libraryGrid.innerHTML = '<p style="color:var(--text-muted); font-size:0.9rem;">No saved stories yet. Generate a story and click "Save to Library".</p>';
      return;
    }
    state.library.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'library-card';
      const preview = item.paragraphs.find((p) => p !== '---') || '';
      card.innerHTML = `
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          <span class="badge">${escapeHtml(item.genre)}</span>
          <span class="badge badge-neutral">${item.wordCount} words</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <p class="library-excerpt">${escapeHtml(preview)}</p>
        <div class="library-footer">
          <span style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(item.createdAt)}</span>
          <div style="display:flex; gap:0.35rem;">
            <button type="button" class="btn btn-xs open-lib-btn">Read &amp; Edit</button>
            <button type="button" class="btn btn-xs btn-ghost del-lib-btn" title="Delete">🗑</button>
          </div>
        </div>
      `;
      card.querySelector('.open-lib-btn').addEventListener('click', () => {
        loadStoryIntoWorkspace(JSON.parse(JSON.stringify(item)), false);
        switchTab('reader');
      });
      card.querySelector('.del-lib-btn').addEventListener('click', () => {
        state.library = state.library.filter((s) => s.id !== item.id);
        persistLibrary();
        renderLibrary();
        showToast('Removed from library.');
      });
      el.libraryGrid.appendChild(card);
    });
  }

  /* =========================================================================
   * 8. PIXEL SPIRIT WORKSHOP MODAL & PNG EXPORT
   * ========================================================================= */
  function openSpiritModal(charId) {
    const char = state.characters.find((c) => c.id === charId);
    if (!char) return;
    ensureCharacterSpirit(char);
    state.activeSpiritCharId = charId;

    el.spiritModalTitle.textContent = `${char.name.trim() || 'Unnamed Character'} — Pixel Spirit`;
    el.spiritModalSubtitle.textContent = `${char.role} • ${char.trait.trim() || 'Forged from character essence'}`;

    el.spiritArchetypeSelect.value = char.spirit.archetype;
    el.spiritHeadgearSelect.value = char.spirit.headgear;
    el.spiritRelicSelect.value = char.spirit.relic;
    el.spiritColorPrimary.value = char.spirit.colors.primary;
    el.spiritColorAccent.value = char.spirit.colors.accent;
    el.spiritColorSkin.value = char.spirit.colors.skin;
    el.spiritColorAura.value = char.spirit.colors.aura;

    refreshPaintSwatches(char);
    drawGridToCanvas(el.spiritEditorCanvas, buildSpiritGrid(char, state.genre));
    el.spiritModal.classList.add('open');
  }

  function refreshPaintSwatches(char) {
    const c = char.spirit.colors;
    const palette = [
      { label: 'Cloak', color: c.primary },
      { label: 'Accent', color: c.accent },
      { label: 'Skin', color: c.skin },
      { label: 'Aura', color: c.aura },
      { label: 'Outline', color: '#12101a' },
      { label: 'Highlight', color: '#ffffff' },
      { label: 'Eraser', color: null }
    ];
    el.paintSwatches.innerHTML = '';
    palette.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn ${state.activePaintColor === p.color ? 'active' : ''}`;
      btn.title = p.label;
      if (p.color) {
        btn.style.background = p.color;
      } else {
        btn.style.background = 'linear-gradient(135deg, #334155 45%, #ef4444 45%, #ef4444 55%, #334155 55%)';
      }
      if (idx === 0 && !palette.some((x) => x.color === state.activePaintColor)) {
        state.activePaintColor = p.color;
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        state.activePaintColor = p.color;
        refreshPaintSwatches(char);
      });
      el.paintSwatches.appendChild(btn);
    });
  }

  function paintPixelAtEvent(e) {
    const char = state.characters.find((c) => c.id === state.activeSpiritCharId);
    if (!char) return;
    const rect = el.spiritEditorCanvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * 16);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * 16);
    if (x < 0 || x >= 16 || y < 0 || y >= 16) return;

    if (!Array.isArray(char.spirit.customPixels)) {
      char.spirit.customPixels = [...buildSpiritGrid(char, state.genre)];
    }
    char.spirit.customPixels[y * 16 + x] = state.activePaintColor;
    drawGridToCanvas(el.spiritEditorCanvas, char.spirit.customPixels);
  }

  function downloadSpiritPng(char) {
    const grid = buildSpiritGrid(char, state.genre);
    const out = document.createElement('canvas');
    out.width = 256;
    out.height = 256;
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    for (let i = 0; i < 256; i++) {
      if (!grid[i]) continue;
      ctx.fillStyle = grid[i];
      ctx.fillRect((i % 16) * 16, Math.floor(i / 16) * 16, 16, 16);
    }
    out.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const slug = (char.name || 'pixel-spirit').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.href = url;
      a.download = `${slug}-spirit.png`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported ${slug}-spirit.png`);
    });
  }

  /* =========================================================================
   * 9. PROMPT COMPILER & STORY SYNTHESIS
   * ========================================================================= */
  function compilePromptPayload() {
    const cleanChars = state.characters
      .filter((c) => c.name.trim())
      .map((c) => ({
        name: c.name.trim(),
        role: c.role,
        trait: c.trait.trim() || 'driven by an unspoken resolve'
      }));

    if (cleanChars.length === 0) {
      cleanChars.push({ name: 'Rowan', role: 'Protagonist', trait: 'seeking answers against the odds' });
    }

    const wordTarget = state.length === 'flash' ? '300-400' : state.length === 'short' ? '650-800' : '1,000-1,200';
    const systemPrompt = [
      'You are StoryForge AI, an acclaimed literary fiction author.',
      `Write an original, vivid ${state.genre} short story in an ${state.tone} tone using ${state.pov} perspective.`,
      `Narrative pacing/structure: ${state.structure}.`,
      `Target length: ${wordTarget} words.`,
      'Ground every scene in sensory detail, subtext-rich dialogue, and meaningful character agency.',
      'Output JSON only with keys: "title" (string) and "paragraphs" (array of strings, using "---" for a scene break).'
    ].join(' ');

    const charBlock = cleanChars
      .map((c) => `- ${c.name} (${c.role}): ${c.trait}`)
      .join('\n');

    const userPrompt = [
      `GENRE: ${state.genre}`,
      `TONE: ${state.tone}`,
      `POINT OF VIEW: ${state.pov}`,
      `STRUCTURE: ${state.structure}`,
      `THEMES TO WEAVE ORGANICALLY: ${state.selectedThemes.join(', ')}`,
      `CHARACTERS:\n${charBlock}`,
      state.setting.trim() ? `SETTING / HOOK: ${state.setting.trim()}` : 'SETTING / HOOK: Invent an evocative setting fitting the genre and themes.',
      'ARC: Craft a compelling opening hook, escalating conflict testing the themes, a decisive turning point, and a resonant ending.'
    ].join('\n\n');

    return { systemPrompt, userPrompt, cleanChars, genre: state.genre };
  }

  function updateBlueprint() {
    const { systemPrompt, userPrompt } = compilePromptPayload();
    const activeModel = state.engine.provider === 'builtin'
      ? 'StoryForge Narrative-v1 (Built-in)'
      : `${state.engine.provider} / ${state.engine.model || 'default'}`;
    el.blueprintContent.textContent =
      `=== MODEL PARAMETERS ===\nModel: ${activeModel} | Temperature: ${Number(state.temperature).toFixed(2)} | POV: ${state.pov} | Structure: ${state.structure}\n\n=== SYSTEM INSTRUCTION ===\n${systemPrompt}\n\n=== USER PROMPT ===\n${userPrompt}`;
  }

  const GENRE_WORLD = {
    'Fantasy': {
      defaultSetting: 'an ancient stone archive where lantern-light hums with captive starlight',
      motifObj: 'the fractured sigil-key',
      sensory: 'ozone, crushed cedar, and cold rain against stained glass',
      threat: 'the unsealing of a vow older than the citadel itself',
      titleNouns: ['Astrolabe', 'Ashen Crown', 'Glass Citadel', 'Vowkeeper', 'Star-Forged Door'],
      titleAdjs: ['Silver', 'Broken', 'Hollow', 'Last', 'Whispering']
    },
    'Science Fiction': {
      defaultSetting: 'a silent telemetry deck overlooking an amber accretion disk',
      motifObj: 'the unindexed black-box drive',
      sensory: 'recycled metallic air, coolant frost, and the low pulse of thrusters',
      threat: 'a forty-minute communication blackout before orbital drift turns fatal',
      titleNouns: ['Horizon', 'Signal', 'Parallax', 'Beacon', 'Drift'],
      titleAdjs: ['Silent', 'Orbital', 'Fading', 'Zero-Sum', 'Pale']
    },
    'Mystery / Noir': {
      defaultSetting: 'a rain-streaked corner booth smelling of wet wool and burnt espresso',
      motifObj: 'the water-stained ledger',
      sensory: 'sodium streetlights bleeding across slick asphalt and distant subway rumble',
      threat: 'a midnight deadline before the precinct shredders erase the truth',
      titleNouns: ['Alibi', 'Ledger', 'Rain', 'Cipher', 'Midnight'],
      titleAdjs: ['Crooked', 'Neon', 'Cold', 'Velvet', 'Borrowed']
    },
    'Gothic Horror': {
      defaultSetting: 'a salt-worn parlor where every mirror lags a heartbeat behind the room',
      motifObj: 'the bone-handled locket',
      sensory: 'damp plaster, candle tallow, and the slow tick of a stopped grandfather clock',
      threat: 'a house that remembers every guest who ever crossed its threshold',
      titleNouns: ['Threshold', 'Choir', 'Portrait', 'Tide', 'Bell'],
      titleAdjs: ['Salt-Bitten', 'Unquiet', 'Pale', 'Sunken', 'Velvet']
    },
    'Romance': {
      defaultSetting: 'a greenhouse conservatory misted by warm autumn rain',
      motifObj: 'the margin-scribbled paperback',
      sensory: 'wet jasmine, roasted cardamom, and soft vinyl crackle across wooden floorboards',
      threat: 'an early-morning departure train neither of them was brave enough to delay',
      titleNouns: ['Platform', 'Letters', 'Conservatory', 'Detour', 'Summer'],
      titleAdjs: ['Unfinished', 'Second', 'Golden', 'Borrowed', 'Late']
    },
    'Cyberpunk': {
      defaultSetting: 'a sub-level clinic lit by flickering holographic kanji and solder smoke',
      motifObj: 'the wetware neural shard',
      sensory: 'static electricity, street-stall ginger broth, and rain drumming on corrugated plexiglass',
      threat: 'a corporate trace-daemon sweeping the sector grid block by block',
      titleNouns: ['Chrome', 'Ghostline', 'Sublevel', 'Protocol', 'Neon'],
      titleAdjs: ['Synthetic', 'Broken', 'Zero-Day', 'Wired', 'Hollow']
    },
    'Historical Fiction': {
      defaultSetting: 'a harbor-side mapmaker\'s loft stacked with brass sextants and wax-sealed dispatches',
      motifObj: 'the ciphered sea chart',
      sensory: 'tarred rope, sea salt, coal smoke, and scratching quill nibs',
      threat: 'a royal embargo closing the strait at first bell',
      titleNouns: ['Harbor', 'Dispatch', 'Compass', 'Meridian', 'Winter'],
      titleAdjs: ['Copper', 'Forgotten', 'Sovereign', 'Crimson', 'Distant']
    },
    'Slice of Life': {
      defaultSetting: 'a sunlit neighborhood bakery just before the morning shutters rattle open',
      motifObj: 'the dog-eared recipe notebook',
      sensory: 'toasted rye, cinnamon steam, and bicycle bells ringing down the lane',
      threat: 'an unspoken rift that has sat quietly between them for years',
      titleNouns: ['Morning', 'Apron', 'Bench', 'Porch', 'Kettle'],
      titleAdjs: ['Quiet', 'Sunday', 'Warm', 'Small', 'Ordinary']
    }
  };

  const THEME_REFLECTIONS = {
    'Redemption': 'atonement is never a single grand gesture; it is the quiet willingness to pay for yesterday\'s fire with today\'s open hands',
    'Betrayal': 'trust rarely shatters from a stranger\'s blade—it fractures along the exact hairline of a promise someone swore they would keep',
    'Forbidden Knowledge': 'some truths do not wait politely to be discovered; once spoken aloud, they rearrange every loyalty in the room',
    'Survival': 'endurance strips away ornament until only instinct and the people you refuse to leave behind remain',
    'Identity & Memory': 'we are stitched together from what we choose to remember—and what we conveniently edit out',
    'Found Family': 'kinship has little to do with blood and everything to do with who stays standing in the doorway when the storm arrives',
    'Hubris': 'certainty is the most expensive armor anyone can wear, because it blinds you to the crack beneath your own boots',
    'Hope Against Odds': 'defiance can look absurd right up until the moment a single stubborn spark refuses to go out',
    'Time & Loss': 'every hour leaves a faint watermark on the things we love, reminding us how briefly we hold them',
    'Justice vs. Mercy': 'the law measures balance in cold weights, while mercy asks what kind of world survives after the verdict'
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function lcFirst(str) {
    if (!str) return '';
    return str.charAt(0).toLowerCase() + str.slice(1);
  }

  function synthesizeStoryBuiltin(params) {
    const world = GENRE_WORLD[params.genre] || GENRE_WORLD.Fantasy;
    const chars = params.cleanChars;
    const lead = chars.find((c) => c.role === 'Protagonist') || chars[0];
    const foil = chars.find((c) => c !== lead && (c.role === 'Antagonist' || c.role === 'Trickster')) || chars[1];
    const ally = chars.find((c) => c !== lead && c !== foil) || chars[2];
    const extraCast = chars.slice(3);

    const settingText = state.setting.trim() || world.defaultSetting;
    const primaryTheme = state.selectedThemes[0] || 'Redemption';
    const secondaryTheme = state.selectedThemes[1] || primaryTheme;
    const themeLine1 = THEME_REFLECTIONS[primaryTheme] || `${primaryTheme.toLowerCase()} demands a price few are ready to count in advance`;
    const themeLine2 = THEME_REFLECTIONS[secondaryTheme] || `even ${secondaryTheme.toLowerCase()} leaves echoes long after the choice is made`;

    const title = `${pick(world.titleAdjs)} ${pick(world.titleNouns)} of ${lead.name.split(' ')[0]}`;

    const toneAdverb = {
      'Atmospheric & Lyrical': 'like tidewater creeping across old stone',
      'Tense & Fast-Paced': 'like a tripwire humming under boot leather',
      'Melancholic & Poetic': 'like ash settling on an unread letter',
      'Witty & Satirical': 'with the dry precision of a rehearsed alibi',
      'Gritty & Realistic': 'without a trace of ceremony or mercy'
    }[state.tone] || 'with quiet urgency';

    const isFirst = state.pov === 'First Person';
    const isSecond = state.pov === 'Second Person';
    const leadSubj = isFirst ? 'I' : isSecond ? 'you' : lead.name;
    const leadSubjCap = isFirst ? 'I' : isSecond ? 'You' : lead.name;
    const leadObj = isFirst ? 'me' : isSecond ? 'you' : lead.name;
    const leadRef = isFirst
      ? `I—${lead.name}, ${lcFirst(lead.trait)}—`
      : isSecond
        ? `You, ${lead.name} (${lcFirst(lead.trait)}), `
        : `${lead.name}—${lcFirst(lead.trait)}—`;

    const flair = state.temperature >= 0.95
      ? ' Even the shadows along the walls seemed to lean inward, listening for what the night might cost.'
      : '';

    const p1 = `The air inside ${settingText} carried ${world.sensory}. ${leadRef}paused at the threshold, fingers brushing ${world.motifObj}. Every rumor in the district had warned against coming here, yet ${primaryTheme.toLowerCase()} has a way of turning caution into an unaffordable luxury. Outside, ${world.threat} hung over the evening ${toneAdverb}.${flair}`;

    const p2 = foil
      ? `Across the dim space, ${foil.name} did not bother to look surprised. Known everywhere as someone ${lcFirst(foil.trait)}, ${foil.name} set a narrow brass lamp between ${isFirst ? 'us' : isSecond ? 'you' : 'them'} so the shadows fell sharply across both faces. "You always arrive five minutes after the smart choice has expired," ${foil.name} said softly. "Tell me—did you bring ${world.motifObj} to bargain, or to burn?"`
      : `${leadSubjCap} traced the worn surface of ${world.motifObj}, acutely aware that someone else had already been in this room minutes before. Footsteps echoed faintly from the corridor beyond, steady and unhurried—the cadence of someone who knew the locks better than their rightful keeper.`;

    const p3 = ally
      ? `Before ${leadSubj} could answer, ${ally.name} stepped out from behind the pillar, ${lcFirst(ally.trait)}. "Neither," ${ally.name} cut in, voice low enough not to wake whatever slept beneath the floorboards. "We came because ${themeLine1}." Even ${foil ? foil.name : 'the empty room'} seemed to weigh that truth, the silence stretching tight around ${secondaryTheme.toLowerCase()}.`
      : `${leadSubjCap} inhaled slowly, steadying a pulse that refused to behave. Experience had taught a hard lesson: ${themeLine1}. Tonight, ${secondaryTheme.toLowerCase()} was no longer an abstract riddle—it had a name, a face, and a ticking clock.`;

    const p4 = extraCast.length > 0
      ? `At the far end of the room, ${extraCast.map((c) => `${c.name} (${lcFirst(c.trait)})`).join(' and ')} watched the exchange with guarded stillness, ready to tip the balance the instant a single word went wrong.`
      : 'For three measured breaths, nobody reached for a weapon or a door. Instead, the ledger of past mistakes lay open in the lamplight, sharp as broken glass.';

    const p5 = '---';

    const p6 = foil
      ? `When the confrontation finally broke, it did not explode—it pivoted on a choice smaller than a heartbeat. ${foil.name} slid a sealed packet across the table, watching ${leadObj} with unreadable calm. "Keep ${world.motifObj}, and walk away clean," ${foil.name} offered. "Nobody here needs to become a martyr for ${primaryTheme.toLowerCase()}."`
      : `The turning point arrived when the outer lock clicked shut on its own. With the exit barred, ${leadSubj} placed ${world.motifObj} squarely at the center of the table, choosing confrontation over flight.`;

    const p7 = `For a fleeting second, the easy path gleamed. Yet ${leadSubj} thought of everything that had brought ${leadObj} to ${settingText}—every sleepless mile, every fractured promise. "That's the flaw in your arithmetic," ${leadSubj} replied, sliding ${world.motifObj} forward instead of pocketing it. "You think ${secondaryTheme.toLowerCase()} can be settled in secret. It can't."`;

    const p8 = ally
      ? `${ally.name} exhaled—half relief, half disbelief—and stepped up beside ${leadObj} as the room shifted around ${isFirst ? 'us' : isSecond ? 'you both' : 'them'}. Whatever waited beyond the heavy doors, neither would carry the reckoning alone. Outside, ${world.threat} began to break against the dawn, proof that ${themeLine2}.`
      : `As the first pale light filtered through the rafters, ${leadSubj} stepped back into the cool air lighter than before—not because the danger had vanished, but because the truth no longer wore a mask. Around the skyline, ${world.threat} subsided into stillness, proving at last that ${themeLine2}.`;

    const p9 = `Weeks later, travelers passing near ${settingText} still spoke in lowered voices about the night ${lead.name} refused the easy bargain. Nothing about the world had turned gentle overnight, yet the quiet courage left behind lingered like embers under snow.`;

    let ordered = [p1, p2, p3, p4, p5, p6, p7, p8, p9];
    if (state.structure === 'In Medias Res') {
      ordered = [p2, p1, p3, p4, p5, p6, p7, p8, p9];
    } else if (state.structure === 'Slow-Burn Mystery') {
      ordered = [p4, p1, p2, p3, p5, p6, p7, p8, p9];
    }

    let paragraphs;
    if (state.length === 'flash') {
      paragraphs = [ordered[0], ordered[1], ordered[5], ordered[6], ordered[7]];
    } else if (state.length === 'short') {
      paragraphs = [ordered[0], ordered[1], ordered[2], ordered[4], ordered[5], ordered[6], ordered[7]];
    } else {
      paragraphs = ordered;
    }

    return { title, paragraphs };
  }

  async function callLiveLLM(systemPrompt, userPrompt) {
    const { provider, apiKey, model, endpoint } = state.engine;
    if (provider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model || 'gemini-2.5-flash')}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: Number(state.temperature) }
        })
      });
      if (!res.ok) throw new Error(`Gemini API error (${res.status})`);
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return JSON.parse(raw);
    }

    if (provider === 'openai') {
      const res = await fetch(endpoint || 'https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey.trim()}`
        },
        body: JSON.stringify({
          model: model || 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: Number(state.temperature)
        })
      });
      if (!res.ok) throw new Error(`OpenAI API error (${res.status})`);
      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content || '';
      return JSON.parse(raw);
    }
    throw new Error('No live provider selected');
  }

  /* =========================================================================
   * 10. STORY DISPLAY, REVISION HISTORY, DIRECT EDITOR & REFINING STUDIO
   * ========================================================================= */
  function pushRevision(story) {
    const snapshot = JSON.parse(JSON.stringify(story));
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snapshot);
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    el.undoBtn.disabled = state.historyIndex <= 0;
    el.redoBtn.disabled = state.historyIndex >= state.history.length - 1;
    if (state.history.length > 0) {
      el.revisionBadge.classList.remove('hidden');
      el.revisionBadge.textContent = `Rev v${state.historyIndex + 1}`;
    } else {
      el.revisionBadge.classList.add('hidden');
    }
  }

  function loadStoryIntoWorkspace(storyObj, animate) {
    state.history = [];
    state.historyIndex = -1;
    state.currentStory = storyObj;
    pushRevision(storyObj);
    displayStory(storyObj, animate);
  }

  async function handleGenerate() {
    const payload = compilePromptPayload();
    el.generateBtn.disabled = true;
    el.generateBtn.textContent = '✦ Weaving Narrative...';
    switchTab('reader');
    closeEditorPanel(false);

    try {
      let result;
      const useLive = state.engine.provider !== 'builtin' && state.engine.apiKey.trim().length > 0;
      if (useLive) {
        try {
          result = await callLiveLLM(payload.systemPrompt, payload.userPrompt);
          if (!result?.title || !Array.isArray(result?.paragraphs)) {
            throw new Error('Unexpected response format');
          }
        } catch (err) {
          showToast(`Live API fallback (${err.message}). Using Built-in Engine.`);
          result = synthesizeStoryBuiltin(payload);
        }
      } else {
        await new Promise((r) => setTimeout(r, 280));
        result = synthesizeStoryBuiltin(payload);
      }

      const storyObj = createStoryRecord(result.title, result.paragraphs, payload.cleanChars);
      loadStoryIntoWorkspace(storyObj, true);
    } finally {
      el.generateBtn.disabled = false;
      el.generateBtn.textContent = '✦ Forge Short Story';
    }
  }

  function createStoryRecord(title, paragraphs, chars) {
    const words = countWords(paragraphs);
    return {
      id: uid(),
      title,
      paragraphs,
      genre: state.genre,
      tone: state.tone,
      pov: state.pov,
      structure: state.structure,
      themes: [...state.selectedThemes],
      characters: chars.map((c) => `${c.name} (${c.role})`),
      wordCount: words,
      createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    };
  }

  function countWords(paragraphs) {
    return paragraphs
      .filter((p) => p !== '---')
      .join(' ')
      .replace(/\[TWIST\]/g, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }

  function displayStory(story, animate) {
    stopAnimation();
    el.emptyState.style.display = 'none';
    el.storyArticle.style.display = 'block';
    el.exportActions.style.display = 'flex';
    el.refinementStudio.style.display = 'flex';
    el.twistBox.classList.add('hidden');

    el.storyBadges.innerHTML = [
      `<span class="badge">${escapeHtml(story.genre)}</span>`,
      `<span class="badge badge-neutral">${escapeHtml(story.tone)}</span>`,
      story.pov ? `<span class="badge badge-neutral">${escapeHtml(story.pov)}</span>` : '',
      ...story.themes.map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`)
    ].join('');

    el.storyTitle.textContent = story.title;
    el.storyCastSummary.textContent = `Cast: ${story.characters.join(' • ')}`;
    updateStatsDisplay(story);
    renderCastSpiritsStrip();

    if (!animate) {
      renderParagraphsStatic(story.paragraphs);
      return;
    }

    el.storyBody.innerHTML = '';
    el.skipAnimBtn.style.display = 'inline-flex';
    state.isAnimating = true;

    let pIdx = 0;
    let wIdx = 0;
    let currentP = null;
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';

    const step = () => {
      if (pIdx >= story.paragraphs.length) {
        stopAnimation();
        renderParagraphsStatic(story.paragraphs);
        return;
      }

      const raw = story.paragraphs[pIdx];
      if (raw === '---') {
        const brk = document.createElement('div');
        brk.className = 'scene-break';
        brk.textContent = '✦  ✦  ✦';
        el.storyBody.appendChild(brk);
        pIdx++;
        wIdx = 0;
        currentP = null;
        state.animTimer = setTimeout(step, 80);
        return;
      }

      if (raw.startsWith('[TWIST]')) {
        const tag = document.createElement('div');
        tag.className = 'twist-banner';
        tag.textContent = 'Plot Twist';
        el.storyBody.appendChild(tag);
        currentP = document.createElement('p');
        currentP.textContent = raw.replace('[TWIST]', '').trim();
        el.storyBody.appendChild(currentP);
        pIdx++;
        wIdx = 0;
        currentP = null;
        state.animTimer = setTimeout(step, 55);
        return;
      }

      if (!currentP) {
        currentP = document.createElement('p');
        if (pIdx === 0) currentP.className = 'drop-cap';
        el.storyBody.appendChild(currentP);
      }

      const words = raw.split(' ');
      const chunk = words.slice(wIdx, wIdx + 4).join(' ');
      if (wIdx > 0) currentP.appendChild(document.createTextNode(' '));
      currentP.appendChild(document.createTextNode(chunk));
      currentP.appendChild(cursor);
      wIdx += 4;

      if (wIdx >= words.length) {
        pIdx++;
        wIdx = 0;
        currentP = null;
      }
      state.animTimer = setTimeout(step, 24);
    };

    step();
  }

  function renderParagraphsStatic(paragraphs) {
    el.storyBody.innerHTML = '';
    el.storyBody.classList.toggle('has-dropcap', state.dropCapEnabled);
    paragraphs.forEach((raw, idx) => {
      if (raw === '---') {
        const brk = document.createElement('div');
        brk.className = 'scene-break';
        brk.textContent = '✦  ✦  ✦';
        el.storyBody.appendChild(brk);
      } else if (raw.startsWith('[TWIST]')) {
        const tag = document.createElement('div');
        tag.className = 'twist-banner';
        tag.textContent = 'Plot Twist';
        const p = document.createElement('p');
        p.textContent = raw.replace('[TWIST]', '').trim();
        el.storyBody.append(tag, p);
      } else {
        const p = document.createElement('p');
        if (idx === 0) p.className = 'drop-cap';
        p.textContent = raw;
        el.storyBody.appendChild(p);
      }
    });
  }

  function stopAnimation() {
    if (state.animTimer) {
      clearTimeout(state.animTimer);
      state.animTimer = null;
    }
    state.isAnimating = false;
    el.skipAnimBtn.style.display = 'none';
  }

  function updateStatsDisplay(story) {
    const words = countWords(story.paragraphs);
    story.wordCount = words;
    const mins = Math.max(1, Math.ceil(words / 210));
    el.storyStats.textContent = `${words} words • ${mins} min read`;
  }

  /* ----- Direct Manuscript Editor ----- */
  function openEditorPanel() {
    if (!state.currentStory) return;
    stopAnimation();
    state.isEditingStory = true;
    el.storyEditorPanel.classList.remove('hidden');
    el.storyBody.classList.add('hidden');
    el.toggleEditModeBtn.textContent = '✓ Editing Active';

    el.editorTitleInput.value = state.currentStory.title;
    renderEditorParagraphs([...state.currentStory.paragraphs]);
  }

  function closeEditorPanel(restoreBody = true) {
    state.isEditingStory = false;
    el.storyEditorPanel.classList.add('hidden');
    if (restoreBody) el.storyBody.classList.remove('hidden');
    el.toggleEditModeBtn.textContent = '✏️ Edit Story';
  }

  function renderEditorParagraphs(draftParagraphs) {
    el.editorParaList.innerHTML = '';
    draftParagraphs.forEach((raw, idx) => {
      if (raw === '---') {
        const brk = document.createElement('div');
        brk.className = 'editor-break-pill';
        brk.dataset.break = 'true';
        brk.innerHTML = `<span>✦ ✦ ✦ Scene Break</span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-xs btn-danger-ghost';
        del.textContent = 'Remove';
        del.addEventListener('click', () => {
          const cur = collectEditorParagraphs();
          cur.splice(idx, 1);
          renderEditorParagraphs(cur);
        });
        brk.appendChild(del);
        el.editorParaList.appendChild(brk);
        return;
      }

      const item = document.createElement('div');
      item.className = 'editor-para-item';

      const hdr = document.createElement('div');
      hdr.className = 'editor-para-header';
      hdr.innerHTML = `<span>Paragraph ${idx + 1}</span>`;

      const ctrls = document.createElement('div');
      ctrls.style.cssText = 'display:flex; gap:0.25rem;';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-xs';
      upBtn.textContent = '↑';
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', () => {
        const cur = collectEditorParagraphs();
        [cur[idx - 1], cur[idx]] = [cur[idx], cur[idx - 1]];
        renderEditorParagraphs(cur);
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'btn btn-xs';
      downBtn.textContent = '↓';
      downBtn.disabled = idx === draftParagraphs.length - 1;
      downBtn.addEventListener('click', () => {
        const cur = collectEditorParagraphs();
        [cur[idx], cur[idx + 1]] = [cur[idx + 1], cur[idx]];
        renderEditorParagraphs(cur);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-xs btn-danger-ghost';
      delBtn.textContent = '✕';
      delBtn.disabled = draftParagraphs.length <= 1;
      delBtn.addEventListener('click', () => {
        const cur = collectEditorParagraphs();
        cur.splice(idx, 1);
        renderEditorParagraphs(cur);
      });

      ctrls.append(upBtn, downBtn, delBtn);
      hdr.appendChild(ctrls);

      const ta = document.createElement('textarea');
      ta.value = raw;
      ta.addEventListener('input', () => {
        ta.style.height = 'auto';
        ta.style.height = `${Math.max(82, ta.scrollHeight)}px`;
      });

      item.append(hdr, ta);
      el.editorParaList.appendChild(item);
    });
  }

  function collectEditorParagraphs() {
    const out = [];
    Array.from(el.editorParaList.children).forEach((node) => {
      if (node.dataset.break === 'true') {
        out.push('---');
      } else {
        const ta = node.querySelector('textarea');
        if (ta && ta.value.trim()) out.push(ta.value.trim());
      }
    });
    return out;
  }

  function applyEditorChanges() {
    if (!state.currentStory) return;
    const newTitle = el.editorTitleInput.value.trim() || state.currentStory.title;
    const newParas = collectEditorParagraphs();
    if (newParas.length === 0) {
      showToast('Story must keep at least one paragraph.');
      return;
    }
    state.currentStory.title = newTitle;
    state.currentStory.paragraphs = newParas;
    pushRevision(state.currentStory);
    closeEditorPanel(true);
    displayStory(state.currentStory, false);
    showToast('Manuscript edits applied.');
  }

  /* ----- AI / Smart Prose Refining ----- */
  async function refineStory(mode, customInstruction = '') {
    if (!state.currentStory) return;
    stopAnimation();
    if (state.isEditingStory) closeEditorPanel(true);

    const useLive = state.engine.provider !== 'builtin' && state.engine.apiKey.trim().length > 0;
    const instructionMap = {
      imagery: 'Enrich sensory imagery, atmospheric lighting, and evocative verbs without changing core plot beats.',
      dialogue: 'Sharpen dialogue with stronger subtext, tension, and distinct character voices.',
      tension: 'Heighten dramatic tension, stakes, and rhythmic urgency across every scene.',
      concise: 'Tighten prose by trimming filler words and sharpening sentence cadence.',
      expand: 'Expand the climax and closing scene with deeper emotional resonance.',
      custom: customInstruction
    };
    const instruction = instructionMap[mode] || customInstruction;

    if (useLive) {
      try {
        showToast('Refining story via Live AI...');
        const sys = 'You are an expert literary editor. Refine the given JSON story ("title", "paragraphs") strictly following the user instruction. Return JSON only with "title" and "paragraphs".';
        const usr = `INSTRUCTION: ${instruction}\n\nCURRENT STORY JSON:\n${JSON.stringify({ title: state.currentStory.title, paragraphs: state.currentStory.paragraphs })}`;
        const refined = await callLiveLLM(sys, usr);
        if (refined?.title && Array.isArray(refined?.paragraphs)) {
          state.currentStory.title = refined.title;
          state.currentStory.paragraphs = refined.paragraphs;
          pushRevision(state.currentStory);
          displayStory(state.currentStory, false);
          showToast('Story refined with Live AI!');
          return;
        }
      } catch (err) {
        showToast(`Live refine fallback (${err.message}). Applying Smart Local Refiner.`);
      }
    }

    // Smart Local Prose Refiner
    const lead = state.characters[0]?.name || 'the protagonist';
    const world = GENRE_WORLD[state.currentStory.genre] || GENRE_WORLD.Fantasy;
    let paras = [...state.currentStory.paragraphs];

    if (mode === 'imagery') {
      paras = paras.map((p, idx) => {
        if (p === '---' || p.startsWith('[TWIST]')) return p;
        let out = p
          .replace(/\bwalked\b/gi, 'threaded')
          .replace(/\blooked\b/gi, 'studied')
          .replace(/\bsaid softly\b/gi, 'murmured beneath the hush')
          .replace(/\bquiet\b/gi, 'breathless');
        if (idx === 0 && !out.includes('lantern')) {
          out += ` Dust motes drifted through slivers of amber light, sharp with ${world.sensory}.`;
        }
        return out;
      });
      showToast('Polished sensory imagery & verbs.');
    } else if (mode === 'dialogue') {
      paras = paras.map((p) => {
        if (p === '---' || p.startsWith('[TWIST]')) return p;
        return p
          .replace(/\basked\b/gi, 'pressed')
          .replace(/\breplied\b/gi, 'countered, voice steady as drawn steel')
          .replace(/"Tell me—/g, '"Answer honestly—')
          .replace(/"Neither,"/g, '"Not even close,"');
      });
      showToast('Sharpened dialogue & subtext.');
    } else if (mode === 'tension') {
      paras = paras.map((p, idx) => {
        if (p === '---' || p.startsWith('[TWIST]')) return p;
        if (idx === 1 || idx === paras.length - 2) {
          return `${p} Somewhere beyond the locked threshold, a distant chime counted down the seconds left before everything fractured.`;
        }
        return p.replace(/\bcalm\b/gi, 'razor-edged composure');
      });
      showToast('Deepened dramatic tension.');
    } else if (mode === 'concise') {
      paras = paras.map((p) => {
        if (p === '---' || p.startsWith('[TWIST]')) return p;
        return p
          .replace(/\bFor a fleeting second, /gi, '')
          .replace(/\bFor three measured breaths, /gi, '')
          .replace(/\bvery \b/gi, '')
          .replace(/\bquietly \b/gi, '');
      });
      showToast('Tightened prose cadence.');
    } else if (mode === 'expand') {
      paras.push(
        `Before leaving the threshold behind, ${lead} glanced back once more. Shadows still clung to the corners of ${state.setting.trim() || world.defaultSetting}, yet the silence no longer felt like an ambush—it felt like a slate wiped clean enough for tomorrow.`
      );
      showToast('Expanded closing scene.');
    } else if (mode === 'custom' && customInstruction.trim()) {
      const cleanNote = customInstruction.trim().replace(/[.!?]+$/, '');
      const insertAt = Math.max(1, paras.length - 1);
      paras.splice(
        insertAt,
        0,
        `In that decisive beat, the scene bent around a new reality: ${cleanNote}. ${lead} felt the shift immediately, as though the air itself had rewritten the terms of the encounter.`
      );
      el.customRefineInput.value = '';
      showToast('Custom refinement woven into manuscript.');
    }

    state.currentStory.paragraphs = paras;
    pushRevision(state.currentStory);
    displayStory(state.currentStory, false);
  }

  function appendEpilogue() {
    if (!state.currentStory) return;
    stopAnimation();
    const lead = state.characters[0]?.name || 'the protagonist';
    const theme = state.selectedThemes[0] || 'destiny';
    state.currentStory.paragraphs.push(
      '---',
      `One year after the final bell of that night, ${lead} returned once more to trace what remained. Time had softened the sharpest edges of the reckoning, yet the mark of ${theme.toLowerCase()} stayed etched into every stone—quiet proof that some endings are only doors opening into a steadier dawn.`
    );
    pushRevision(state.currentStory);
    displayStory(state.currentStory, false);
    showToast('Epilogue appended.');
  }

  function injectTwist() {
    if (!state.currentStory) return;
    stopAnimation();
    const userTwist = el.twistInput.value.trim();
    const lead = state.characters[0]?.name || 'the protagonist';
    const second = state.characters[1]?.name || 'their counterpart';
    const surpriseTwists = [
      `Just as the dust began to settle, ${second} revealed the hidden seal beneath the table—the handwriting on it belonged to ${lead} from seven years before.`,
      'A quiet chime echoed from the threshold: the message they had risked everything to guard had already been broadcast across the city an hour ago.',
      `${lead} turned the key one last time, only to realize the lock had never been meant to keep intruders out—it had been holding something inside.`
    ];
    const formattedTwist = userTwist && !/[.!?"]$/.test(userTwist) ? `${userTwist}.` : userTwist;
    const twistText = formattedTwist
      ? `Suddenly, everything shifted: ${formattedTwist} Neither ${lead} nor ${second} had accounted for how completely that single revelation would rewrite the stakes.`
      : pick(surpriseTwists);

    state.currentStory.paragraphs.push(`[TWIST] ${twistText}`);
    el.twistInput.value = '';
    el.twistBox.classList.add('hidden');
    pushRevision(state.currentStory);
    displayStory(state.currentStory, false);
    showToast('Plot twist woven into the story!');
  }

  /* =========================================================================
   * 11. TABS, TYPOGRAPHY, EXPORTS & TOAST
   * ========================================================================= */
  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.toggle('active', c.id === `tab-${tabId}`));
    el.exportActions.style.display = (tabId === 'reader' && state.currentStory) ? 'flex' : 'none';
    if (tabId === 'spirits') renderSpiritGallery();
  }

  function storyToMarkdown(story) {
    const body = story.paragraphs
      .map((p) => (p === '---' ? '\n* * *\n' : p.replace('[TWIST] ', '**[Plot Twist]** ')))
      .join('\n\n');
    return `# ${story.title}\n\n* **Genre:** ${story.genre} | **Tone:** ${story.tone}\n* **Themes:** ${story.themes.join(', ')}\n* **Cast:** ${story.characters.join(', ')}\n\n---\n\n${body}\n`;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.remove('show'), 2700);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') === 'midnight';
    const next = isDark ? 'parchment' : 'midnight';
    root.setAttribute('data-theme', next);
    const label = isDark ? '🌙 Midnight Ink' : '☀️ Warm Parchment';
    el.themeToggleBtn.textContent = label;
    el.authThemeToggleBtn.textContent = label;
    localStorage.setItem('storyforge_theme', next);
  }

  /* =========================================================================
   * 12. EVENT BINDINGS
   * ========================================================================= */
  function bindEvents() {
    // Auth Switching & Password Visibility
    el.showLoginTabBtn.addEventListener('click', () => switchAuthMode('login'));
    el.showSignupTabBtn.addEventListener('click', () => switchAuthMode('signup'));
    document.getElementById('goToSignupLink').addEventListener('click', () => switchAuthMode('signup'));
    document.getElementById('goToLoginLink').addEventListener('click', () => switchAuthMode('login'));

    document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.togglePw);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    el.signupPassword.addEventListener('input', (e) => updatePasswordStrength(e.target.value));

    document.getElementById('fillDemoLoginBtn').addEventListener('click', () => {
      el.loginEmail.value = 'demo@storyforge.studio';
      el.loginPassword.value = 'storyforge123';
      el.loginError.classList.add('hidden');
      showToast('Demo credentials filled.');
    });

    document.getElementById('guestAccessBtn').addEventListener('click', () => {
      enterStudioWithUser({ id: 'guest', name: 'Guest Author', email: 'guest@storyforge.studio', isGuest: true }, false);
    });

    el.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = el.loginEmail.value.trim().toLowerCase();
      const pw = el.loginPassword.value;
      if (!email || !pw) {
        el.loginError.textContent = 'Please enter both your email and password.';
        el.loginError.classList.remove('hidden');
        return;
      }
      const users = loadUsers();
      const match = users.find((u) => u.email.toLowerCase() === email && u.passwordHash === simpleHash(pw));
      if (!match) {
        el.loginError.textContent = 'Invalid email or password. Try Demo Account or create a new account.';
        el.loginError.classList.remove('hidden');
        return;
      }
      el.loginError.classList.add('hidden');
      enterStudioWithUser(match, el.rememberMeCheck.checked);
    });

    el.signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.signupName.value.trim();
      const email = el.signupEmail.value.trim().toLowerCase();
      const pw = el.signupPassword.value;
      const confirm = el.signupConfirm.value;

      if (name.length < 2) {
        el.signupError.textContent = 'Please enter your author or pen name (at least 2 characters).';
        el.signupError.classList.remove('hidden');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        el.signupError.textContent = 'Please enter a valid email address.';
        el.signupError.classList.remove('hidden');
        return;
      }
      if (pw.length < 6) {
        el.signupError.textContent = 'Password must be at least 6 characters long.';
        el.signupError.classList.remove('hidden');
        return;
      }
      if (pw !== confirm) {
        el.signupError.textContent = 'Passwords do not match.';
        el.signupError.classList.remove('hidden');
        return;
      }

      const users = loadUsers();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        el.signupError.textContent = 'An account with that email already exists. Try logging in instead.';
        el.signupError.classList.remove('hidden');
        return;
      }

      const newUser = {
        id: 'usr_' + uid(),
        name,
        email,
        passwordHash: simpleHash(pw),
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      saveUsers(users);
      el.signupError.classList.add('hidden');
      enterStudioWithUser(newUser, true);
    });

    // User Dropdown & Logout
    el.userMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.userDropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => el.userDropdown.classList.remove('open'));
    document.getElementById('openSpiritsTabMenuBtn').addEventListener('click', () => switchTab('spirits'));
    document.getElementById('openLibraryTabMenuBtn').addEventListener('click', () => switchTab('library'));
    document.getElementById('switchAccountBtn').addEventListener('click', () => {
      clearSession();
      el.appShell.classList.add('hidden');
      el.authShell.classList.remove('hidden');
      switchAuthMode('login');
    });
    document.getElementById('logoutBtn').addEventListener('click', () => {
      clearSession();
      el.appShell.classList.add('hidden');
      el.authShell.classList.remove('hidden');
      switchAuthMode('login');
      showToast('Signed out.');
    });

    // Theme Toggles
    el.themeToggleBtn.addEventListener('click', toggleTheme);
    el.authThemeToggleBtn.addEventListener('click', toggleTheme);

    // Characters & Spirits
    el.addCharacterBtn.addEventListener('click', () => {
      if (state.characters.length >= 6) {
        showToast('Maximum of 6 characters reached.');
        return;
      }
      const newChar = { id: uid(), name: '', role: 'Reluctant Ally', trait: '', spirit: null };
      newChar.spirit = defaultSpiritConfig(newChar, state.genre);
      state.characters.push(newChar);
      renderCharacters();
      renderSpiritGallery();
      updateBlueprint();
    });

    el.surpriseCastBtn.addEventListener('click', () => {
      const match = Object.values(PRESETS).find((p) => p.genre === state.genre) || PRESETS.fantasy;
      state.characters = match.characters.map((c) => {
        const ch = { id: uid(), ...c, spirit: null };
        ch.spirit = defaultSpiritConfig(ch, state.genre);
        return ch;
      });
      renderCharacters();
      renderSpiritGallery();
      renderCastSpiritsStrip();
      updateBlueprint();
      showToast(`Loaded cast & Pixel Spirits for ${state.genre}.`);
    });

    document.getElementById('rerollAllSpiritsBtn').addEventListener('click', () => {
      state.characters.forEach((c) => {
        c.spirit = defaultSpiritConfig(c, state.genre);
        c.spirit.seed = Math.floor(Math.random() * 999999);
      });
      renderCharacters();
      renderSpiritGallery();
      renderCastSpiritsStrip();
      showToast('Regenerated all Pixel Spirits!');
    });

    // Pixel Spirit Workshop Modal
    let isPainting = false;
    el.spiritEditorCanvas.addEventListener('pointerdown', (e) => {
      isPainting = true;
      paintPixelAtEvent(e);
    });
    el.spiritEditorCanvas.addEventListener('pointermove', (e) => {
      if (isPainting) paintPixelAtEvent(e);
    });
    window.addEventListener('pointerup', () => { isPainting = false; });

    const syncSpiritFromControls = () => {
      const char = state.characters.find((c) => c.id === state.activeSpiritCharId);
      if (!char) return;
      char.spirit.archetype = el.spiritArchetypeSelect.value;
      char.spirit.headgear = el.spiritHeadgearSelect.value;
      char.spirit.relic = el.spiritRelicSelect.value;
      char.spirit.colors = {
        primary: el.spiritColorPrimary.value,
        accent: el.spiritColorAccent.value,
        skin: el.spiritColorSkin.value,
        aura: el.spiritColorAura.value
      };
      char.spirit.customPixels = null;
      refreshPaintSwatches(char);
      drawGridToCanvas(el.spiritEditorCanvas, buildSpiritGrid(char, state.genre));
    };

    [el.spiritArchetypeSelect, el.spiritHeadgearSelect, el.spiritRelicSelect,
      el.spiritColorPrimary, el.spiritColorAccent, el.spiritColorSkin, el.spiritColorAura].forEach((ctrl) => {
      ctrl.addEventListener('input', syncSpiritFromControls);
    });

    document.getElementById('spiritRerollBtn').addEventListener('click', () => {
      const char = state.characters.find((c) => c.id === state.activeSpiritCharId);
      if (!char) return;
      char.spirit.seed = Math.floor(Math.random() * 999999);
      char.spirit.customPixels = null;
      drawGridToCanvas(el.spiritEditorCanvas, buildSpiritGrid(char, state.genre));
    });

    document.getElementById('spiritResetAutoBtn').addEventListener('click', () => {
      const char = state.characters.find((c) => c.id === state.activeSpiritCharId);
      if (!char) return;
      char.spirit = defaultSpiritConfig(char, state.genre);
      openSpiritModal(char.id);
    });

    document.getElementById('spiritDownloadPngBtn').addEventListener('click', () => {
      const char = state.characters.find((c) => c.id === state.activeSpiritCharId);
      if (char) downloadSpiritPng(char);
    });

    const closeSpiritModal = () => {
      el.spiritModal.classList.remove('open');
      renderCharacters();
      renderSpiritGallery();
      renderCastSpiritsStrip();
    };
    document.getElementById('closeSpiritModalBtn').addEventListener('click', closeSpiritModal);
    document.getElementById('doneSpiritModalBtn').addEventListener('click', () => {
      closeSpiritModal();
      showToast('Pixel Spirit saved!');
    });

    // Themes & Craft Controls
    el.addCustomThemeBtn.addEventListener('click', () => {
      const val = el.customThemeInput.value.trim();
      if (!val) return;
      if (!state.availableThemes.includes(val)) state.availableThemes.push(val);
      if (!state.selectedThemes.includes(val)) {
        if (state.selectedThemes.length >= 4) state.selectedThemes.shift();
        state.selectedThemes.push(val);
      }
      el.customThemeInput.value = '';
      renderThemes();
      updateBlueprint();
    });

    el.customThemeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        el.addCustomThemeBtn.click();
      }
    });

    el.toneSelect.addEventListener('change', (e) => { state.tone = e.target.value; updateBlueprint(); });
    el.lengthSelect.addEventListener('change', (e) => { state.length = e.target.value; updateBlueprint(); });
    el.povSelect.addEventListener('change', (e) => { state.pov = e.target.value; updateBlueprint(); });
    el.structureSelect.addEventListener('change', (e) => { state.structure = e.target.value; updateBlueprint(); });
    el.tempSlider.addEventListener('input', (e) => {
      state.temperature = parseFloat(e.target.value);
      updateTempReadout();
      updateBlueprint();
    });

    el.modelPresetSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'builtin') {
        state.engine.provider = 'builtin';
        localStorage.setItem('storyforge_engine', JSON.stringify(state.engine));
        updateEngineBadge();
        updateBlueprint();
        return;
      }
      const [prov, mod] = val.split(':');
      if (!state.engine.apiKey.trim()) {
        el.providerSelect.value = prov;
        el.apiKeyInput.value = '';
        el.modelInput.value = (mod && mod !== 'custom') ? mod : (prov === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
        el.endpointInput.value = state.engine.endpoint;
        syncModalFields();
        el.settingsModal.classList.add('open');
        showToast('Enter an API key to activate Live API mode (or cancel for Built-in).');
        return;
      }
      state.engine.provider = prov;
      if (mod && mod !== 'custom') state.engine.model = mod;
      localStorage.setItem('storyforge_engine', JSON.stringify(state.engine));
      updateEngineBadge();
      updateBlueprint();
    });

    el.settingInput.addEventListener('input', (e) => { state.setting = e.target.value; updateBlueprint(); });

    // Typography Controls
    el.proseFontSelect.addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--font-prose', e.target.value);
    });
    el.proseSizeSelect.addEventListener('change', (e) => {
      document.documentElement.style.setProperty('--prose-size', e.target.value);
    });
    el.dropCapToggleBtn.addEventListener('click', () => {
      state.dropCapEnabled = !state.dropCapEnabled;
      el.dropCapToggleBtn.textContent = `Drop Cap: ${state.dropCapEnabled ? 'On' : 'Off'}`;
      el.storyBody.classList.toggle('has-dropcap', state.dropCapEnabled);
    });

    // Story Generation, Editing & Refining
    el.generateBtn.addEventListener('click', handleGenerate);
    document.getElementById('regenerateBtn').addEventListener('click', handleGenerate);
    document.getElementById('continueBtn').addEventListener('click', appendEpilogue);
    document.getElementById('toggleTwistBtn').addEventListener('click', () => {
      el.twistBox.classList.toggle('hidden');
    });
    document.getElementById('applyTwistBtn').addEventListener('click', injectTwist);

    el.toggleEditModeBtn.addEventListener('click', () => {
      if (state.isEditingStory) closeEditorPanel(true);
      else openEditorPanel();
    });
    document.getElementById('cancelEditBtn').addEventListener('click', () => closeEditorPanel(true));
    document.getElementById('saveEditBtn').addEventListener('click', applyEditorChanges);
    document.getElementById('addEditorParaBtn').addEventListener('click', () => {
      const cur = collectEditorParagraphs();
      cur.push('Write the next beat of your scene here...');
      renderEditorParagraphs(cur);
    });
    document.getElementById('addEditorBreakBtn').addEventListener('click', () => {
      const cur = collectEditorParagraphs();
      cur.push('---');
      renderEditorParagraphs(cur);
    });

    document.querySelectorAll('.refine-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => refineStory(btn.dataset.refine));
    });
    document.getElementById('applyCustomRefineBtn').addEventListener('click', () => {
      const val = el.customRefineInput.value.trim();
      if (!val) {
        showToast('Enter a refinement instruction first.');
        return;
      }
      refineStory('custom', val);
    });
    el.customRefineInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('applyCustomRefineBtn').click();
      }
    });

    el.undoBtn.addEventListener('click', () => {
      if (state.historyIndex > 0) {
        state.historyIndex--;
        state.currentStory = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
        if (state.isEditingStory) closeEditorPanel(true);
        displayStory(state.currentStory, false);
        updateHistoryButtons();
        showToast('Reverted to previous revision.');
      }
    });

    el.redoBtn.addEventListener('click', () => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++;
        state.currentStory = JSON.parse(JSON.stringify(state.history[state.historyIndex]));
        if (state.isEditingStory) closeEditorPanel(true);
        displayStory(state.currentStory, false);
        updateHistoryButtons();
        showToast('Restored revision.');
      }
    });

    el.skipAnimBtn.addEventListener('click', () => {
      if (state.currentStory) {
        stopAnimation();
        renderParagraphsStatic(state.currentStory.paragraphs);
      }
    });

    document.getElementById('saveStoryBtn').addEventListener('click', () => {
      if (!state.currentStory) return;
      const exists = state.library.some((s) => s.id === state.currentStory.id);
      if (!exists) {
        state.library.unshift(JSON.parse(JSON.stringify(state.currentStory)));
      } else {
        state.library = state.library.map((s) => (s.id === state.currentStory.id ? JSON.parse(JSON.stringify(state.currentStory)) : s));
      }
      persistLibrary();
      renderLibrary();
      showToast('Saved to Story Library!');
    });

    document.getElementById('copyStoryBtn').addEventListener('click', async () => {
      if (!state.currentStory) return;
      await navigator.clipboard.writeText(storyToMarkdown(state.currentStory));
      showToast('Story copied to clipboard.');
    });

    document.getElementById('copyPromptBtn').addEventListener('click', async () => {
      await navigator.clipboard.writeText(el.blueprintContent.textContent);
      showToast('Prompt blueprint copied.');
    });

    document.getElementById('exportMdBtn').addEventListener('click', () => {
      if (!state.currentStory) return;
      const slug = state.currentStory.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      downloadFile(`${slug}.md`, storyToMarkdown(state.currentStory), 'text/markdown');
    });

    document.getElementById('exportTxtBtn').addEventListener('click', () => {
      if (!state.currentStory) return;
      const slug = state.currentStory.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const txt = `${state.currentStory.title}\n\n` + state.currentStory.paragraphs.map((p) => (p === '---' ? '* * *' : p)).join('\n\n');
      downloadFile(`${slug}.txt`, txt, 'text/plain');
    });

    document.getElementById('printBtn').addEventListener('click', () => window.print());

    document.getElementById('clearLibraryBtn').addEventListener('click', () => {
      state.library = [];
      persistLibrary();
      renderLibrary();
      showToast('Library cleared.');
    });

    // Quick Starters
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        state.genre = p.genre;
        state.tone = p.tone;
        state.selectedThemes = [...p.themes];
        state.setting = p.setting;
        state.characters = p.characters.map((c) => {
          const ch = { id: uid(), ...c, spirit: null };
          ch.spirit = defaultSpiritConfig(ch, p.genre);
          return ch;
        });
        el.toneSelect.value = p.tone;
        el.settingInput.value = p.setting;
        const gObj = GENRES.find((g) => g.id === p.genre);
        if (gObj) document.documentElement.style.setProperty('--genre-glow', gObj.glow);
        renderCharacters();
        renderSpiritGallery();
        renderThemes();
        renderGenres();
        updateBlueprint();
        handleGenerate();
      });
    });

    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Engine Settings Modal
    const syncModalFields = () => {
      const p = el.providerSelect.value;
      el.apiFields.style.display = p === 'builtin' ? 'none' : 'flex';
      el.endpointField.style.display = p === 'openai' ? 'block' : 'none';
      if (p === 'gemini' && !el.modelInput.value) el.modelInput.value = 'gemini-2.5-flash';
      if (p === 'openai' && el.modelInput.value === 'gemini-2.5-flash') el.modelInput.value = 'gpt-4o-mini';
    };

    el.engineStatusBtn.addEventListener('click', () => {
      el.providerSelect.value = state.engine.provider;
      el.apiKeyInput.value = state.engine.apiKey;
      el.modelInput.value = state.engine.model;
      el.endpointInput.value = state.engine.endpoint;
      syncModalFields();
      el.settingsModal.classList.add('open');
    });

    const closeEngineModal = () => {
      el.settingsModal.classList.remove('open');
      updateEngineBadge();
      updateBlueprint();
    };

    el.providerSelect.addEventListener('change', syncModalFields);
    document.getElementById('closeModalBtn').addEventListener('click', closeEngineModal);
    document.getElementById('cancelModalBtn').addEventListener('click', closeEngineModal);
    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
      state.engine = {
        provider: el.providerSelect.value,
        apiKey: el.apiKeyInput.value.trim(),
        model: el.modelInput.value.trim(),
        endpoint: el.endpointInput.value.trim()
      };
      localStorage.setItem('storyforge_engine', JSON.stringify(state.engine));
      updateEngineBadge();
      updateBlueprint();
      el.settingsModal.classList.remove('open');
      showToast('Engine settings saved.');
    });
  }

  /* =========================================================================
   * 13. INITIALIZE
   * ========================================================================= */
  const savedTheme = localStorage.getItem('storyforge_theme');
  if (savedTheme === 'midnight') {
    document.documentElement.setAttribute('data-theme', 'midnight');
    el.themeToggleBtn.textContent = '☀️ Warm Parchment';
    el.authThemeToggleBtn.textContent = '☀️ Warm Parchment';
  }

  loadUsers();
  initDefaultCharacters();
  renderAuthShowcaseSpirits();
  renderCharacters();
  renderSpiritGallery();
  renderThemes();
  renderGenres();
  renderLibrary();
  updateTempReadout();
  updateEngineBadge();
  updateBlueprint();
  bindEvents();

  const existingSession = getSavedSession();
  if (existingSession) {
    enterStudioWithUser(existingSession, true);
  }
})();
