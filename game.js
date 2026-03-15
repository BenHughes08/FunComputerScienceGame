const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const modeBotBtn = document.getElementById("mode-bot");
const modePvpBtn = document.getElementById("mode-pvp");
const p1Grid = document.getElementById("character-grid-p1");
const p2Grid = document.getElementById("character-grid-p2");
const arenaGrid = document.getElementById("arena-grid");
const p1PickedEl = document.getElementById("p1-picked");
const p2PickedEl = document.getElementById("p2-picked");
const p2TitleEl = document.getElementById("p2-title");
const arenaPickedEl = document.getElementById("arena-picked");
const startMatchBtn = document.getElementById("start-match");
const backToSetupBtn = document.getElementById("back-to-setup");

const arenaEl = document.getElementById("arena");
const platformLayerEl = document.getElementById("platform-layer");
const playerEl = document.getElementById("player");
const enemyEl = document.getElementById("enemy");
const playerHealthEl = document.getElementById("player-health");
const enemyHealthEl = document.getElementById("enemy-health");
const timerEl = document.getElementById("round-timer");
const messageEl = document.getElementById("message");
const p1NameEl = document.getElementById("p1-name");
const p2NameEl = document.getElementById("p2-name");
const p2ControlsEl = document.getElementById("p2-controls");
const restartBtn = document.getElementById("restart");
const mobileControlsEl = document.querySelector(".mobile-controls");
const moneyDisplayEl = document.getElementById("money-display");
const openChestBtn = document.getElementById("open-chest");
const codeInputEl = document.getElementById("redeem-code-input");
const redeemCodeBtn = document.getElementById("redeem-code-btn");
const progressionMessageEl = document.getElementById("progression-message");
const chestModalEl = document.getElementById("chest-modal");
const chestLogoEl = document.getElementById("chest-logo");
const chestWheelTrackEl = document.getElementById("chest-wheel-track");
const chestResultEl = document.getElementById("chest-result");
const chestSpinBtn = document.getElementById("chest-spin");
const chestCloseBtn = document.getElementById("chest-close");

const CHARACTERS = [
  {
    id: "bolt",
    name: "Bolt Kade",
    title: "Momentum Fighter",
    gimmickLabel: "Extra damage while moving",
    gimmick: "momentum",
    stats: { health: 102, speed: 2.85, jump: 10.6, light: 10, heavy: 16, range: 2 },
    colors: { skin: "#ffd2a8", primary: "#36d5ff", accent: "#04749c", aura: "rgba(54,213,255,0.4)" },
  },
  {
    id: "ember",
    name: "Ember Vale",
    title: "Burnout Artist",
    gimmickLabel: "Applies burn over time",
    gimmick: "burn",
    stats: { health: 96, speed: 2.66, jump: 10.3, light: 11, heavy: 15, range: 0 },
    colors: { skin: "#fbc39f", primary: "#ff9f39", accent: "#9c3600", aura: "rgba(255,130,74,0.4)" },
  },
  {
    id: "rook",
    name: "Iron Rook",
    title: "Heavy Guard",
    gimmickLabel: "Huge health and block power",
    gimmick: "fortress",
    stats: { health: 128, speed: 2.18, jump: 9.2, light: 9, heavy: 17, range: 0 },
    colors: { skin: "#efbd96", primary: "#9ab0c7", accent: "#455364", aura: "rgba(154,176,199,0.35)" },
  },
  {
    id: "viper",
    name: "Viper Nyx",
    title: "Poison Dancer",
    gimmickLabel: "Poisons on hit",
    gimmick: "poison",
    stats: { health: 98, speed: 2.73, jump: 10.9, light: 10, heavy: 15, range: 1 },
    colors: { skin: "#f0c8a4", primary: "#98ff61", accent: "#2a7a27", aura: "rgba(137,255,114,0.4)" },
  },
  {
    id: "glacier",
    name: "Glacier Lux",
    title: "Freeze Tactician",
    gimmickLabel: "Slows opponent on heavy hit",
    gimmick: "frost",
    stats: { health: 104, speed: 2.52, jump: 10, light: 9, heavy: 17, range: 1 },
    colors: { skin: "#f1cfb5", primary: "#90ddff", accent: "#347ea8", aura: "rgba(151,230,255,0.45)" },
  },
  {
    id: "pulse",
    name: "Pulse Nova",
    title: "Combo Nerd",
    gimmickLabel: "Fast light combo cadence",
    gimmick: "combo",
    stats: { health: 95, speed: 2.78, jump: 10.7, light: 11, heavy: 14, range: 0 },
    colors: { skin: "#ffd6b3", primary: "#ff7cb8", accent: "#8e2662", aura: "rgba(255,138,198,0.4)" },
  },
  {
    id: "drift",
    name: "Drift Echo",
    title: "Dodge Specialist",
    gimmickLabel: "Chance to evade attacks",
    gimmick: "dodge",
    stats: { health: 92, speed: 2.82, jump: 11.2, light: 10, heavy: 14, range: 0 },
    colors: { skin: "#e8b993", primary: "#f4f4f4", accent: "#7a7a7a", aura: "rgba(230,230,230,0.35)" },
  },
  {
    id: "thorn",
    name: "Thorn Brakk",
    title: "Counter Bruiser",
    gimmickLabel: "Reflects chip when blocking",
    gimmick: "thorns",
    stats: { health: 108, speed: 2.44, jump: 9.8, light: 10, heavy: 16, range: 1 },
    colors: { skin: "#ddb189", primary: "#8fd86a", accent: "#336d2d", aura: "rgba(142,210,105,0.35)" },
  },
  {
    id: "amp",
    name: "Amp Byte",
    title: "Stun Hacker",
    gimmickLabel: "Small chance to stun",
    gimmick: "stun",
    stats: { health: 98, speed: 2.64, jump: 10.4, light: 10, heavy: 15, range: 1 },
    colors: { skin: "#f5c8a6", primary: "#ffe763", accent: "#9a7d00", aura: "rgba(255,232,117,0.45)" },
  },
  {
    id: "sable",
    name: "Sable Mira",
    title: "Shadow Leech",
    gimmickLabel: "Heals from damage dealt",
    gimmick: "lifesteal",
    stats: { health: 97, speed: 2.6, jump: 10.5, light: 10, heavy: 15, range: 0 },
    colors: { skin: "#e8bea1", primary: "#b98dff", accent: "#5c2f8c", aura: "rgba(190,143,255,0.4)" },
  },
  {
    id: "quake",
    name: "Quake Mako",
    title: "Ground Slammer",
    gimmickLabel: "Heavy hits push back far",
    gimmick: "knockback",
    stats: { health: 113, speed: 2.34, jump: 9.7, light: 9, heavy: 18, range: 2 },
    colors: { skin: "#e0b18a", primary: "#ffcd70", accent: "#9c5d13", aura: "rgba(255,205,112,0.4)" },
  },
  {
    id: "atlas",
    name: "Atlas Rune",
    title: "Second Wind",
    gimmickLabel: "Recovers health once at low HP",
    gimmick: "second-wind",
    stats: { health: 106, speed: 2.42, jump: 9.9, light: 9, heavy: 16, range: 0 },
    colors: { skin: "#e9c6a7", primary: "#89c2ff", accent: "#2f5f9c", aura: "rgba(137,194,255,0.35)" },
  },
  {
    id: "flare",
    name: "Flare Dusk",
    title: "Berserk Closer",
    gimmickLabel: "Deals more damage below half health",
    gimmick: "berserk",
    stats: { health: 94, speed: 2.72, jump: 10.6, light: 11, heavy: 15, range: 0 },
    colors: { skin: "#f0c19f", primary: "#ff5a74", accent: "#8d1739", aura: "rgba(255,97,125,0.42)" },
  },
  {
    id: "zen",
    name: "Zen Orbit",
    title: "Calm Counter",
    gimmickLabel: "Small passive healing over time",
    gimmick: "regen",
    stats: { health: 101, speed: 2.46, jump: 10.2, light: 9, heavy: 15, range: 0 },
    colors: { skin: "#ebc4a2", primary: "#68f2dc", accent: "#217a72", aura: "rgba(125,245,226,0.4)" },
  },
  {
    id: "rail",
    name: "Rail Voss",
    title: "Long Reach",
    gimmickLabel: "Best melee range",
    gimmick: "reach",
    stats: { health: 99, speed: 2.5, jump: 10.1, light: 10, heavy: 15, range: 4 },
    colors: { skin: "#f2c7a8", primary: "#ffa66f", accent: "#925133", aura: "rgba(255,166,111,0.38)" },
  },
  {
    id: "pixel",
    name: "Pixel Ivy",
    title: "Tactile Trickster",
    gimmickLabel: "Can triple-jump once per airtime",
    gimmick: "triple-jump",
    stats: { health: 93, speed: 2.7, jump: 10.8, light: 10, heavy: 14, range: 0 },
    colors: { skin: "#efc1a0", primary: "#79ffcf", accent: "#19996c", aura: "rgba(121,255,207,0.42)" },
  },
];

const ARENAS = [
  { id: "neon", name: "Neon Alley", cssClass: "arena-neon", desc: "Classic rainy night street." },
  { id: "rooftop", name: "Skyline Roof", cssClass: "arena-rooftop", desc: "Windy rooftop at blue hour." },
  { id: "sunset", name: "Sunset Plaza", cssClass: "arena-sunset", desc: "Warm dusk and long shadows." },
  { id: "subway", name: "Subway Tunnel", cssClass: "arena-subway", desc: "Industrial tracks and steel glow." },
  { id: "dock", name: "Harbor Dock", cssClass: "arena-dock", desc: "Sea mist and crane lights." },
  { id: "arcade", name: "Retro Arcade", cssClass: "arena-arcade", desc: "Screens, synths, and sparks." },
];

const CHARACTER_AVATAR_MAP = {
  bolt: { glyph: "⚡", tag: "Speed" },
  ember: { glyph: "🔥", tag: "Burn" },
  rook: { glyph: "🛡", tag: "Guard" },
  viper: { glyph: "☠", tag: "Poison" },
  glacier: { glyph: "❄", tag: "Freeze" },
  pulse: { glyph: "✦", tag: "Combo" },
  drift: { glyph: "◈", tag: "Dodge" },
  thorn: { glyph: "⛭", tag: "Counter" },
  amp: { glyph: "⚙", tag: "Stun" },
  sable: { glyph: "☽", tag: "Leech" },
  quake: { glyph: "⬟", tag: "Slam" },
  atlas: { glyph: "᛭", tag: "Regen" },
  flare: { glyph: "✹", tag: "Berserk" },
  zen: { glyph: "◎", tag: "Calm" },
  rail: { glyph: "➤", tag: "Range" },
  pixel: { glyph: "▣", tag: "Jump" },
};

const CHARACTER_RARITY_MAP = {
  bolt: "common",
  ember: "common",
  drift: "common",
  pixel: "common",
  pulse: "uncommon",
  thorn: "uncommon",
  atlas: "uncommon",
  zen: "uncommon",
  viper: "rare",
  amp: "rare",
  rail: "rare",
  glacier: "rare",
  sable: "epic",
  quake: "epic",
  flare: "epic",
  rook: "legendary",
};

const RARITY_CONFIG = {
  common: {
    label: "Common",
    short: "C",
    color: "#9aa4b2",
    accent: "#6b7280",
    weight: 48,
    gameplay: { healthMul: 0.99, speedMul: 0.995, attackMul: 0.99, gimmickMul: 0.96, cooldownMul: 1.01 },
  },
  uncommon: {
    label: "Uncommon",
    short: "U",
    color: "#44d66c",
    accent: "#238f42",
    weight: 29,
    gameplay: { healthMul: 1, speedMul: 1, attackMul: 1, gimmickMul: 1, cooldownMul: 1 },
  },
  rare: {
    label: "Rare",
    short: "R",
    color: "#4fa7ff",
    accent: "#1f67b5",
    weight: 15,
    gameplay: { healthMul: 1.01, speedMul: 1.005, attackMul: 1.01, gimmickMul: 1.06, cooldownMul: 1.01 },
  },
  epic: {
    label: "Epic",
    short: "E",
    color: "#b26cff",
    accent: "#6c33b0",
    weight: 6,
    gameplay: { healthMul: 1.02, speedMul: 1.01, attackMul: 1.015, gimmickMul: 1.1, cooldownMul: 1.02 },
  },
  legendary: {
    label: "Legendary",
    short: "L",
    color: "#ffbf3f",
    accent: "#ff7f24",
    weight: 2,
    gameplay: { healthMul: 1.03, speedMul: 1.01, attackMul: 1.02, gimmickMul: 1.14, cooldownMul: 1.04 },
  },
};

const RARITY_ORDER = ["common", "uncommon", "rare", "epic", "legendary"];
const CHEST_COST = 300;
const PROGRESSION_STORAGE_KEY = "neon-alley-brawl-progress-v1";
const DEFAULT_UNLOCKED = ["bolt", "ember", "drift", "pixel"];

const keys = new Set();
const gravity = 0.62;
const floorY = 22;

const controlsP1 = {
  left: "KeyA",
  right: "KeyD",
  jump: "KeyW",
  attack: "KeyJ",
  altAttack: "KeyK",
  block: "KeyL",
};

const controlsP2 = {
  left: "ArrowLeft",
  right: "ArrowRight",
  jump: "ArrowUp",
  attack: "KeyN",
  altAttack: "KeyM",
  block: "Comma",
};

const state = {
  mode: "bot",
  selectedP1: CHARACTERS[0].id,
  selectedP2: CHARACTERS[1].id,
  selectedArena: ARENAS[0].id,
  inGame: false,
  gameOver: false,
  clock: 70,
  timerId: null,
  player: null,
  enemy: null,
  solids: [],
  currentArenaLayout: null,
  projectiles: [],
  projectileLayer: null,
  projectileNodes: new Map(),
  uiCache: {
    p1Width: -1,
    p2Width: -1,
    p1Low: false,
    p2Low: false,
  },
  lastFrameTime: 0,
  progression: {
    money: 750,
    infiniteMoney: false,
    unlocked: new Set(DEFAULT_UNLOCKED),
    redeemedCodes: {},
  },
  chestSpinBusy: false,
};

const GLOBAL_JUMP_BOOST = 1.28;

const ATTACK_CLASS_CONFIG = {
  bolt: { mode: "melee", damage: 13, range: 90, cooldown: 440 },
  ember: {
    mode: "projectile",
    damage: 8,
    cooldown: 560,
    projectile: { name: "Cinder Orb", speed: 7.3, size: 16, life: 1300, color: "#ff914f", aura: "#ffd0a8", motion: "drift-up" },
  },
  rook: { mode: "melee", damage: 15, range: 88, cooldown: 590 },
  viper: { mode: "melee", damage: 12, range: 92, cooldown: 480 },
  glacier: {
    mode: "projectile",
    damage: 8,
    cooldown: 600,
    projectile: { name: "Frost Spike", speed: 8.4, size: 14, life: 1180, color: "#9ee5ff", aura: "#daf6ff", motion: "straight" },
  },
  pulse: { mode: "melee", damage: 10, range: 86, cooldown: 360 },
  drift: { mode: "melee", damage: 11, range: 87, cooldown: 420 },
  thorn: { mode: "melee", damage: 13, range: 94, cooldown: 520 },
  amp: {
    mode: "projectile",
    damage: 7,
    cooldown: 540,
    projectile: { name: "Glitch Ball", speed: 6.8, size: 17, life: 1320, color: "#ffe45f", aura: "#fff0aa", motion: "wobble" },
  },
  sable: {
    mode: "projectile",
    damage: 8,
    cooldown: 520,
    projectile: { name: "Shade Needle", speed: 9.2, size: 12, life: 960, color: "#c099ff", aura: "#e0c9ff", motion: "straight" },
  },
  quake: { mode: "melee", damage: 16, range: 98, cooldown: 620 },
  atlas: { mode: "melee", damage: 12, range: 88, cooldown: 500 },
  flare: { mode: "melee", damage: 12, range: 89, cooldown: 430 },
  zen: {
    mode: "projectile",
    damage: 7,
    cooldown: 510,
    projectile: { name: "Orbit Pulse", speed: 7.1, size: 15, life: 1240, color: "#70f5de", aura: "#b4fff2", motion: "wobble" },
  },
  rail: {
    mode: "projectile",
    damage: 9,
    cooldown: 640,
    projectile: { name: "Rail Bolt", speed: 11.6, size: 11, life: 860, color: "#ffb47d", aura: "#ffe0c7", motion: "straight" },
  },
  pixel: {
    mode: "projectile",
    damage: 7,
    cooldown: 470,
    projectile: { name: "Pixel Cube", speed: 7.6, size: 14, life: 1200, color: "#7effd3", aura: "#d0ffef", motion: "step" },
  },
};

const ARENA_LAYOUTS = {
  neon: {
    spawn: { p1: 0.16, p2: 0.84 },
    solids: [
      { kind: "floor",    xPct: 0.5,  yPct: 0.06, w: 430, h: 22, rot: -1 },
      { kind: "floor",    xPct: 0.2,  yPct: 0.22, w: 250, h: 20, rot: -4 },
      { kind: "floor",    xPct: 0.8,  yPct: 0.22, w: 250, h: 20, rot:  3 },
      { kind: "platform", xPct: 0.5,  yPct: 0.40, w: 180, h: 14, rot:  2 },
      { kind: "platform", xPct: 0.28, yPct: 0.62, w: 160, h: 14, rot: -3 },
      { kind: "wall",     xPct: 0.5,  yPct: 0.0,  w: 36, h: 88, rot:  0 },
    ],
  },
  rooftop: {
    spawn: { p1: 0.13, p2: 0.87 },
    solids: [
      { kind: "floor",    xPct: 0.5,  yPct: 0.05, w: 520, h: 24, rot:  0 },
      { kind: "platform", xPct: 0.18, yPct: 0.28, w: 185, h: 14, rot: -5 },
      { kind: "platform", xPct: 0.5,  yPct: 0.50, w: 195, h: 14, rot:  2 },
      { kind: "platform", xPct: 0.82, yPct: 0.70, w: 185, h: 14, rot: -4 },
      { kind: "wall",     xPct: 0.06, yPct: 0.0,  w: 28, h: 150, rot:  0 },
      { kind: "wall",     xPct: 0.94, yPct: 0.0,  w: 28, h: 150, rot:  0 },
    ],
  },
  sunset: {
    spawn: { p1: 0.18, p2: 0.82 },
    solids: [
      { kind: "floor",    xPct: 0.23, yPct: 0.06, w: 285, h: 22, rot: -2 },
      { kind: "floor",    xPct: 0.77, yPct: 0.06, w: 285, h: 22, rot:  2 },
      { kind: "floor",    xPct: 0.5,  yPct: 0.22, w: 320, h: 20, rot:  0 },
      { kind: "platform", xPct: 0.18, yPct: 0.43, w: 180, h: 14, rot: -5 },
      { kind: "platform", xPct: 0.82, yPct: 0.63, w: 180, h: 14, rot:  5 },
      { kind: "wall",     xPct: 0.5,  yPct: 0.0,  w: 34, h: 74, rot:  0 },
    ],
  },
  subway: {
    spawn: { p1: 0.14, p2: 0.86 },
    solids: [
      { kind: "floor",    xPct: 0.5,  yPct: 0.04, w: 580, h: 26, rot:  0 },
      { kind: "floor",    xPct: 0.18, yPct: 0.28, w: 220, h: 22, rot: -1 },
      { kind: "floor",    xPct: 0.82, yPct: 0.28, w: 220, h: 22, rot:  1 },
      { kind: "platform", xPct: 0.5,  yPct: 0.50, w: 210, h: 14, rot:  0 },
      { kind: "wall",     xPct: 0.35, yPct: 0.0,  w: 32, h: 110, rot: -1 },
      { kind: "wall",     xPct: 0.65, yPct: 0.0,  w: 32, h: 110, rot:  1 },
    ],
  },
  dock: {
    spawn: { p1: 0.15, p2: 0.85 },
    solids: [
      { kind: "floor",    xPct: 0.5,  yPct: 0.05, w: 350, h: 22, rot: -1 },
      { kind: "floor",    xPct: 0.16, yPct: 0.16, w: 220, h: 20, rot: -4 },
      { kind: "floor",    xPct: 0.84, yPct: 0.16, w: 230, h: 20, rot:  4 },
      { kind: "platform", xPct: 0.5,  yPct: 0.36, w: 175, h: 14, rot:  4 },
      { kind: "platform", xPct: 0.28, yPct: 0.58, w: 155, h: 14, rot: -3 },
      { kind: "wall",     xPct: 0.5,  yPct: 0.0,  w: 44, h: 58, rot:  0 },
    ],
  },
  arcade: {
    spawn: { p1: 0.12, p2: 0.88 },
    solids: [
      { kind: "floor",    xPct: 0.3,  yPct: 0.05, w: 280, h: 22, rot: -2 },
      { kind: "floor",    xPct: 0.7,  yPct: 0.05, w: 280, h: 22, rot:  2 },
      { kind: "platform", xPct: 0.5,  yPct: 0.27, w: 200, h: 14, rot:  0 },
      { kind: "platform", xPct: 0.22, yPct: 0.50, w: 165, h: 14, rot: -2 },
      { kind: "platform", xPct: 0.78, yPct: 0.68, w: 165, h: 14, rot:  2 },
      { kind: "wall",     xPct: 0.08, yPct: 0.0,  w: 26, h: 128, rot:  0 },
      { kind: "wall",     xPct: 0.92, yPct: 0.0,  w: 26, h: 128, rot:  0 },
    ],
  },
};

function setMessage(text) {
  if (messageEl.textContent !== text) {
    messageEl.textContent = text;
  }
}

function getCharacterById(id) {
  return CHARACTERS.find((entry) => entry.id === id) || CHARACTERS[0];
}

function getAttackConfig(characterId) {
  return ATTACK_CLASS_CONFIG[characterId] || { mode: "melee", damage: 11, range: 88, cooldown: 480 };
}

function getArenaById(id) {
  return ARENAS.find((entry) => entry.id === id) || ARENAS[0];
}

function getCharacterRarity(id) {
  return CHARACTER_RARITY_MAP[id] || "common";
}

function getRarityConfig(rarity) {
  return RARITY_CONFIG[rarity] || RARITY_CONFIG.common;
}

function getGameplayProfile(characterId) {
  const rarity = getCharacterRarity(characterId);
  return getRarityConfig(rarity).gameplay;
}

function isCharacterUnlocked(characterId) {
  return state.progression.unlocked.has(characterId);
}

function formatMoney() {
  if (state.progression.infiniteMoney) return "$INFINITY";
  return `$${Math.floor(state.progression.money)}`;
}

function saveProgress() {
  // Progression is intentionally session-only and resets on page refresh.
}

function loadProgress() {
  state.progression.money = 750;
  state.progression.infiniteMoney = false;
  state.progression.unlocked = new Set(DEFAULT_UNLOCKED);
  state.progression.redeemedCodes = {};
}

function refreshProgressionUI() {
  moneyDisplayEl.textContent = formatMoney();
  openChestBtn.querySelector(".chest-btn-cost").textContent = `$${CHEST_COST}`;
  openChestBtn.disabled = state.chestSpinBusy;
}

function setProgressionMessage(text) {
  if (progressionMessageEl.textContent !== text) {
    progressionMessageEl.textContent = text;
  }
}

function addMoney(amount) {
  if (state.progression.infiniteMoney) {
    refreshProgressionUI();
    return;
  }
  state.progression.money = Math.max(0, state.progression.money + Math.floor(amount));
  refreshProgressionUI();
  saveProgress();
}

function spendMoney(amount) {
  if (state.progression.infiniteMoney) return true;
  if (state.progression.money < amount) return false;
  state.progression.money -= amount;
  refreshProgressionUI();
  saveProgress();
  return true;
}

function ensureSelectableCharacters() {
  if (!isCharacterUnlocked(state.selectedP1)) {
    const fallback = CHARACTERS.find((entry) => isCharacterUnlocked(entry.id));
    if (fallback) state.selectedP1 = fallback.id;
  }
  if (!isCharacterUnlocked(state.selectedP2)) {
    const fallback = CHARACTERS.find((entry) => isCharacterUnlocked(entry.id));
    if (fallback) state.selectedP2 = fallback.id;
  }
}

function buildSelectionCards() {
  p1Grid.innerHTML = "";
  p2Grid.innerHTML = "";
  arenaGrid.innerHTML = "";

  for (const character of CHARACTERS) {
    const p1Card = createCharacterCard(character, "p1");
    const p2Card = createCharacterCard(character, "p2");
    p1Grid.append(p1Card);
    p2Grid.append(p2Card);
  }

  for (const arena of ARENAS) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "pick-card";
    card.dataset.group = "arena";
    card.dataset.id = arena.id;
    card.innerHTML = `<h4>${arena.name}</h4><p>${arena.desc}</p>`;
    card.addEventListener("click", () => {
      state.selectedArena = arena.id;
      refreshSelections();
    });
    arenaGrid.append(card);
  }

  ensureSelectableCharacters();
  refreshSelections();
  refreshProgressionUI();
}

function createCharacterCard(character, side) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "pick-card";
  card.dataset.group = side;
  card.dataset.id = character.id;
  const rarity = getCharacterRarity(character.id);
  const rarityCfg = getRarityConfig(rarity);
  const avatar = CHARACTER_AVATAR_MAP[character.id] || { glyph: "◆", tag: "Fighter" };
  const attackModeLabel = getAttackConfig(character.id).mode === "projectile" ? "Projectile Class" : "Melee Class";
  const unlocked = isCharacterUnlocked(character.id);
  card.innerHTML = `
    <div class="card-head">
      <div class="char-avatar" style="--avatar-primary:${character.colors.primary};--avatar-accent:${character.colors.accent};--avatar-aura:${character.colors.aura};">
        <span>${avatar.glyph}</span>
      </div>
      <div class="card-title-block">
        <h4>${character.name}</h4>
        <p>${character.title}</p>
      </div>
      <span class="rarity-badge rarity-${rarity}" style="--rarity-color:${rarityCfg.color};--rarity-accent:${rarityCfg.accent};">${rarityCfg.short}</span>
    </div>
    <p class="meta">${rarityCfg.label} | ${avatar.tag} | ${character.gimmickLabel} | ${attackModeLabel}</p>
    ${unlocked ? "" : '<span class="locked-tag">LOCKED</span>'}
  `;
  card.classList.toggle("locked", !unlocked);

  card.addEventListener("click", () => {
    if (!isCharacterUnlocked(character.id)) {
      setProgressionMessage(`${character.name} is locked. Open chests to unlock more fighters.`);
      return;
    }

    if (side === "p1") {
      state.selectedP1 = character.id;
    } else {
      state.selectedP2 = character.id;
    }
    refreshSelections();
  });

  return card;
}

function refreshSelections() {
  ensureSelectableCharacters();

  for (const card of document.querySelectorAll(".pick-card")) {
    const id = card.dataset.id;
    const group = card.dataset.group;
    const lockedCharacter = (group === "p1" || group === "p2") && !isCharacterUnlocked(id);
    const active =
      (group === "p1" && id === state.selectedP1) ||
      (group === "p2" && id === state.selectedP2) ||
      (group === "arena" && id === state.selectedArena);
    card.classList.toggle("selected", active);
    card.classList.toggle("locked", lockedCharacter);
  }

  const p1Char = getCharacterById(state.selectedP1);
  const p2Char = getCharacterById(state.selectedP2);
  const arena = getArenaById(state.selectedArena);

  p1PickedEl.textContent = `${p1Char.name} - ${p1Char.gimmickLabel}`;
  p2PickedEl.textContent = `${p2Char.name} - ${p2Char.gimmickLabel}`;
  arenaPickedEl.textContent = `${arena.name}`;
  p2TitleEl.textContent = state.mode === "bot" ? "Bot Character" : "Player 2 Character";

  const p1Unlocked = isCharacterUnlocked(state.selectedP1);
  const p2Unlocked = isCharacterUnlocked(state.selectedP2);
  startMatchBtn.disabled = !(p1Unlocked && p2Unlocked);
}

function createFighter(config) {
  const stats = config.character.stats;
  const gameplayProfile = getGameplayProfile(config.character.id);
  const baseAttackConfig = getAttackConfig(config.character.id);
  const attackConfig = {
    ...baseAttackConfig,
    damage: Math.max(1, Math.round(baseAttackConfig.damage * gameplayProfile.attackMul)),
    cooldown: Math.round(baseAttackConfig.cooldown * gameplayProfile.cooldownMul),
    projectile: baseAttackConfig.projectile ? { ...baseAttackConfig.projectile } : null,
  };

  return {
    x: config.x,
    y: 0,
    vx: 0,
    vy: 0,
    facing: config.facing,
    width: 64,
    height: 134,
    isAI: config.isAI,
    controls: config.controls,
    displayName: config.displayName,
    character: config.character,
    maxHealth: Math.round(stats.health * gameplayProfile.healthMul),
    health: Math.round(stats.health * gameplayProfile.healthMul),
    speed: stats.speed * gameplayProfile.speedMul,
    jumpForce: stats.jump * GLOBAL_JUMP_BOOST,
    bonusRange: stats.range,
    attackConfig,
    rarity: getCharacterRarity(config.character.id),
    gimmickPower: gameplayProfile.gimmickMul,
    blocking: false,
    attacking: false,
    attackType: "",
    canAttack: true,
    isHit: false,
    aiCooldown: 0,
    canTripleJump: true,
    secondWindUsed: false,
    stunUntil: 0,
    slowUntil: 0,
    poisonTickAt: 0,
    poisonTicks: 0,
    burnTickAt: 0,
    burnTicks: 0,
    regenTickAt: 0,
    isGrounded: true,
    renderX: null,
    renderY: null,
    renderFacing: null,
    runClass: false,
    jumpClass: false,
    blockClass: false,
    hitClass: false,
    attackClass: false,
    projectileAttackClass: false,
    stunnedClass: false,
  };
}

function applyCharacterLook(fighter, element) {
  element.style.setProperty("--skin", fighter.character.colors.skin);
  element.style.setProperty("--primary", fighter.character.colors.primary);
  element.style.setProperty("--accent", fighter.character.colors.accent);
  element.style.setProperty("--aura", fighter.character.colors.aura);
  element.dataset.char = fighter.character.id;
}

function setupArena() {
  const selected = getArenaById(state.selectedArena);
  arenaEl.className = `arena ${selected.cssClass}`;
  state.currentArenaLayout = ARENA_LAYOUTS[selected.id] || { spawn: { p1: 0.16, p2: 0.84 }, solids: [] };
  ensureProjectileLayer();
  renderArenaPlatforms(selected.id);
}

function ensureProjectileLayer() {
  if (state.projectileLayer) return;
  const layer = document.createElement("div");
  layer.className = "projectile-layer";
  layer.setAttribute("aria-hidden", "true");
  arenaEl.append(layer);
  state.projectileLayer = layer;
}

function clearProjectileNodes() {
  if (!state.projectileNodes.size) return;
  for (const node of state.projectileNodes.values()) {
    node.remove();
  }
  state.projectileNodes.clear();
}

function renderArenaPlatforms(arenaId) {
  platformLayerEl.innerHTML = "";
  const layout = ARENA_LAYOUTS[arenaId]?.solids || [];
  const arenaWidth = arenaEl.clientWidth;
  const arenaHeight = arenaEl.clientHeight;
  state.solids = [];

  for (const entry of layout) {
    const x = Math.round(entry.xPct * arenaWidth - entry.w / 2);
    const rawY =
      typeof entry.yPct === "number"
        ? Math.round(entry.yPct * arenaHeight)
        : entry.y;
    const y = Math.max(0, Math.min(rawY, arenaHeight - entry.h - 6));

    const solid = {
      kind: entry.kind,
      x,
      y,
      width: entry.w,
      height: entry.h,
      rotation: entry.rot || 0,
      oneWay: entry.kind === "platform",
      blockSides: entry.kind === "wall" || entry.kind === "floor",
      blockBelow: entry.kind === "floor" || entry.kind === "wall",
    };
    state.solids.push(solid);

    const platformEl = document.createElement("div");
    platformEl.className = `arena-solid ${solid.kind}`;
    platformEl.style.width = `${solid.width}px`;
    platformEl.style.height = `${solid.height}px`;
    platformEl.style.left = `${solid.x}px`;
    platformEl.style.bottom = `${floorY + solid.y}px`;
    platformEl.style.transform = `rotate(${solid.rotation}deg)`;
    platformLayerEl.append(platformEl);
  }
}

function getSpawnX(which) {
  const layout = state.currentArenaLayout || { spawn: { p1: 0.16, p2: 0.84 } };
  const pct = which === "p1" ? layout.spawn.p1 : layout.spawn.p2;
  const arenaWidth = arenaEl.clientWidth || 980;
  return Math.round(arenaWidth * pct - 32);
}

function startMatch() {
  if (!isCharacterUnlocked(state.selectedP1) || !isCharacterUnlocked(state.selectedP2)) {
    setProgressionMessage("Your selected fighter is locked. Open a chest to unlock them first.");
    refreshSelections();
    return;
  }

  const p1Char = getCharacterById(state.selectedP1);
  const p2Char = getCharacterById(state.selectedP2);

  setupScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  state.inGame = true;
  state.gameOver = false;
  state.projectiles = [];
  clearProjectileNodes();
  state.uiCache.p1Width = -1;
  state.uiCache.p2Width = -1;
  state.uiCache.p1Low = false;
  state.uiCache.p2Low = false;
  state.lastFrameTime = 0;

  setupArena();

  state.player = createFighter({
    x: getSpawnX("p1"),
    facing: 1,
    isAI: false,
    controls: controlsP1,
    displayName: "Player 1",
    character: p1Char,
  });

  state.enemy = createFighter({
    x: getSpawnX("p2"),
    facing: -1,
    isAI: state.mode === "bot",
    controls: controlsP2,
    displayName: state.mode === "bot" ? "Bot" : "Player 2",
    character: p2Char,
  });

  p1NameEl.textContent = `${state.player.displayName}: ${p1Char.name}`;
  p2NameEl.textContent = `${state.enemy.displayName}: ${p2Char.name}`;
  p2ControlsEl.textContent =
    state.mode === "bot"
      ? "Opponent: AI controlled"
      : "P2: Arrow keys move/jump, N (or M) attack, , block";

  mobileControlsEl.style.display = state.mode === "bot" ? "" : "none";

  applyCharacterLook(state.player, playerEl);
  applyCharacterLook(state.enemy, enemyEl);
  playerEl.className = "fighter player";
  enemyEl.className = "fighter enemy";
  startRound();
  updateHealthUI();
  render();
}

function startRound() {
  clearInterval(state.timerId);
  state.clock = 70;
  timerEl.textContent = String(state.clock);
  setMessage("Fight!");

  state.timerId = setInterval(() => {
    if (!state.inGame || state.gameOver) {
      clearInterval(state.timerId);
      return;
    }

    state.clock -= 1;
    timerEl.textContent = String(state.clock);
    if (state.clock <= 0) {
      finishRound();
    }
  }, 1000);
}

function resetCurrentMatch() {
  if (!state.inGame) return;
  startMatch();
}

function updateHealthUI() {
  const player = state.player;
  const enemy = state.enemy;
  if (!player || !enemy) return;

  const p1Width = Math.max(0, (player.health / player.maxHealth) * 100);
  const p2Width = Math.max(0, (enemy.health / enemy.maxHealth) * 100);
  const p1Low = player.health <= player.maxHealth * 0.35;
  const p2Low = enemy.health <= enemy.maxHealth * 0.35;

  if (state.uiCache.p1Width !== p1Width) {
    playerHealthEl.style.width = `${p1Width}%`;
    state.uiCache.p1Width = p1Width;
  }
  if (state.uiCache.p2Width !== p2Width) {
    enemyHealthEl.style.width = `${p2Width}%`;
    state.uiCache.p2Width = p2Width;
  }

  if (state.uiCache.p1Low !== p1Low) {
    playerHealthEl.style.background = p1Low
      ? "linear-gradient(90deg, #ff5e69, #ffa062)"
      : "linear-gradient(90deg, #40e994, #39f3ff)";
    state.uiCache.p1Low = p1Low;
  }

  if (state.uiCache.p2Low !== p2Low) {
    enemyHealthEl.style.background = p2Low
      ? "linear-gradient(90deg, #ff5e69, #ffa062)"
      : "linear-gradient(90deg, #ffd447, #ff8b35)";
    state.uiCache.p2Low = p2Low;
  }
}

function applyPhysics(fighter, dt) {
  const previousX = fighter.x;
  const previousY = fighter.y;
  fighter.isGrounded = false;

  fighter.vy -= gravity * dt;
  fighter.y += fighter.vy * dt;

  fighter.x += fighter.vx * dt;
  const maxX = arenaEl.clientWidth - fighter.width - 10;
  if (fighter.x < 10) fighter.x = 10;
  if (fighter.x > maxX) fighter.x = maxX;

  resolveHorizontalCollision(fighter, previousX);
  resolveVerticalCollision(fighter, previousY);

  if (fighter.y < 0) {
    fighter.y = 0;
    fighter.vy = 0;
    fighter.isGrounded = true;
    fighter.canTripleJump = true;
  }
}

function resolveHorizontalCollision(fighter, previousX) {
  const previousLeft = previousX;
  const previousRight = previousX + fighter.width;
  const fighterBottom = fighter.y;
  const fighterTop = fighter.y + fighter.height;

  for (const solid of state.solids) {
    if (!solid.blockSides) continue;
    const solidLeft = solid.x;
    const solidRight = solid.x + solid.width;
    const solidBottom = solid.y;
    const solidTop = solid.y + solid.height;

    const overlapY = fighterTop > solidBottom + 2 && fighterBottom < solidTop - 2;
    if (!overlapY) continue;

    const fighterLeft = fighter.x;
    const fighterRight = fighter.x + fighter.width;
    const overlapsX = fighterRight > solidLeft && fighterLeft < solidRight;
    if (!overlapsX) continue;

    if (fighter.vx > 0 && previousRight <= solidLeft + 1) {
      fighter.x = solidLeft - fighter.width;
    } else if (fighter.vx < 0 && previousLeft >= solidRight - 1) {
      fighter.x = solidRight;
    }
  }
}

function resolveVerticalCollision(fighter, previousY) {
  const previousTop = previousY + fighter.height;
  const fighterTop = fighter.y + fighter.height;

  for (const solid of state.solids) {
    const fighterLeft = fighter.x + 2;
    const fighterRight = fighter.x + fighter.width - 2;
    const solidLeft = solid.x;
    const solidRight = solid.x + solid.width;
    const overlapsX = fighterRight > solidLeft && fighterLeft < solidRight;
    if (!overlapsX) continue;

    const solidTop = solid.y + solid.height;
    const landedOnTop = fighter.vy <= 0 && previousY >= solidTop - 2 && fighter.y <= solidTop + 1;
    if (landedOnTop) {
      fighter.y = solidTop;
      fighter.vy = 0;
      fighter.isGrounded = true;
      fighter.canTripleJump = true;
      return;
    }

    if (solid.oneWay || !solid.blockBelow) continue;

    const hitUnderside = fighter.vy > 0 && previousTop <= solid.y + 2 && fighterTop >= solid.y;
    if (hitUnderside) {
      fighter.y = solid.y - fighter.height;
      fighter.vy = 0;
      return;
    }
  }
}

function updateFacing() {
  const player = state.player;
  const enemy = state.enemy;
  if (!player || !enemy) return;

  if (player.x < enemy.x) {
    player.facing = 1;
    enemy.facing = -1;
  } else {
    player.facing = -1;
    enemy.facing = 1;
  }
}

function fighterDistance(a, b) {
  const ac = a.x + a.width / 2;
  const bc = b.x + b.width / 2;
  return Math.abs(ac - bc);
}

function canLandHit(attacker, defender, range, type) {
  if (fighterDistance(attacker, defender) >= range) {
    return false;
  }

  const attackerBottom = attacker.y;
  const attackerTop = attacker.y + attacker.height;
  const defenderBottom = defender.y;
  const defenderTop = defender.y + defender.height;

  const verticalOverlap = Math.min(attackerTop, defenderTop) - Math.max(attackerBottom, defenderBottom);
  if (verticalOverlap >= 18) {
    return true;
  }

  const attackerCenterY = attackerBottom + attacker.height / 2;
  const defenderCenterY = defenderBottom + defender.height / 2;
  const verticalGap = Math.abs(attackerCenterY - defenderCenterY);
  const maxVerticalReach = type === "heavy" ? 56 : 44;
  return verticalGap <= maxVerticalReach;
}

function isStunned(fighter, now) {
  return fighter.stunUntil > now;
}

function getGimmickPower(fighter) {
  return fighter.gimmickPower || 1;
}

function computeBlockReduction(fighter) {
  if (!fighter.blocking) return 0;
  if (fighter.character.gimmick === "fortress") {
    const power = getGimmickPower(fighter);
    return Math.min(0.84, 0.78 + (power - 1) * 0.2);
  }
  return 0.58;
}

function applyHitGimmicks(attacker, defender, dealtDamage, attackType, now) {
  const gimmick = attacker.character.gimmick;
  const power = getGimmickPower(attacker);

  if (gimmick === "lifesteal") {
    attacker.health = Math.min(attacker.maxHealth, attacker.health + Math.ceil(dealtDamage * (0.25 * power)));
  }
  if (gimmick === "burn") {
    defender.burnTicks = Math.min(6, Math.round(4 * power));
    defender.burnTickAt = now + Math.max(600, Math.round(800 / Math.max(1, power * 0.98)));
  }
  if (gimmick === "poison") {
    defender.poisonTicks = Math.min(7, Math.round(5 * power));
    defender.poisonTickAt = now + Math.max(550, Math.round(720 / Math.max(1, power * 0.98)));
  }
  if (gimmick === "frost") {
    defender.slowUntil = now + Math.round(1700 * power);
  }
  if (gimmick === "stun" && Math.random() < Math.min(0.28, 0.16 * power)) {
    defender.stunUntil = now + Math.round(760 * power);
  }
  if (gimmick === "knockback" && attackType === "melee") {
    const push = attacker.facing * (24 * power);
    defender.x += push;
  }
}

function applyResolvedHit(attacker, defender, rawDamage, attackType, now) {
  if (defender.character.gimmick === "dodge" && Math.random() < Math.min(0.25, 0.14 * getGimmickPower(defender))) {
    setMessage(`${defender.character.name} evaded!`);
    return;
  }

  const blockedAmount = computeBlockReduction(defender);
  const reducedDamage = Math.max(1, Math.ceil(rawDamage * (1 - blockedAmount)));
  defender.health -= reducedDamage;
  defender.isHit = true;

  if (blockedAmount > 0) {
    setMessage("Blocked hit.");
    if (defender.character.gimmick === "thorns") {
      attacker.health -= Math.max(1, Math.round(2 * getGimmickPower(defender)));
    }
  } else {
    const styleLabel = attackType === "projectile" ? "Projectile connected!" : "Melee hit landed!";
    setMessage(styleLabel);
  }

  applyHitGimmicks(attacker, defender, reducedDamage, attackType, now);

  if (defender.health <= 0) {
    defender.health = 0;
    updateHealthUI();
    finishRound();
  }

  setTimeout(() => {
    defender.isHit = false;
  }, 170);
}

function spawnProjectile(attacker, defender, now) {
  const profile = attacker.attackConfig.projectile;
  if (!profile) return;

  state.projectiles.push({
    id: `${attacker.character.id}-${Math.random().toString(16).slice(2)}`,
    owner: attacker,
    target: defender,
    x: attacker.x + attacker.width / 2 + attacker.facing * 30,
    y: attacker.y + attacker.height * 0.56,
    vx: attacker.facing * profile.speed,
    vy: 0,
    spawnAt: now,
    expiresAt: now + profile.life,
    size: profile.size,
    color: profile.color,
    aura: profile.aura,
    motion: profile.motion,
    damage: attacker.attackConfig.damage,
    seed: Math.random() * Math.PI * 2,
  });
}

function projectileHitsFighter(projectile, fighter) {
  const half = projectile.size / 2;
  const projectileLeft = projectile.x - half;
  const projectileRight = projectile.x + half;
  const projectileBottom = projectile.y - half;
  const projectileTop = projectile.y + half;

  const fighterLeft = fighter.x + 6;
  const fighterRight = fighter.x + fighter.width - 6;
  const fighterBottom = fighter.y + 10;
  const fighterTop = fighter.y + fighter.height - 4;

  return projectileRight > fighterLeft && projectileLeft < fighterRight && projectileTop > fighterBottom && projectileBottom < fighterTop;
}

function projectileHitsSolid(projectile) {
  const half = projectile.size / 2;
  for (const solid of state.solids) {
    const left = solid.x;
    const right = solid.x + solid.width;
    const bottom = solid.y;
    const top = solid.y + solid.height;
    if (projectile.x + half > left && projectile.x - half < right && projectile.y + half > bottom && projectile.y - half < top) {
      return true;
    }
  }
  return false;
}

function updateProjectiles(now, dt) {
  if (!state.projectiles.length) return;

  const arenaWidth = arenaEl.clientWidth;
  const arenaHeight = arenaEl.clientHeight;

  for (let i = state.projectiles.length - 1; i >= 0; i -= 1) {
    const projectile = state.projectiles[i];
    const age = now - projectile.spawnAt;
    projectile.x += projectile.vx * dt;

    if (projectile.motion === "wobble") {
      projectile.y += Math.sin(age * 0.024 + projectile.seed) * 1.4 * dt;
    } else if (projectile.motion === "drift-up") {
      projectile.y += 0.35 * dt;
    } else if (projectile.motion === "step") {
      projectile.y += (Math.sin(Math.floor(age / 110) + projectile.seed) > 0 ? 1.1 : -1.1) * dt;
    }

    let shouldRemove = false;

    if (projectileHitsFighter(projectile, projectile.target)) {
      applyResolvedHit(projectile.owner, projectile.target, projectile.damage, "projectile", now);
      shouldRemove = true;
    }

    if (!shouldRemove && projectileHitsSolid(projectile)) {
      shouldRemove = true;
    }

    if (
      !shouldRemove &&
      (projectile.x < -20 || projectile.x > arenaWidth + 20 || projectile.y < -20 || projectile.y > arenaHeight + 30)
    ) {
      shouldRemove = true;
    }

    if (!shouldRemove && now > projectile.expiresAt) {
      shouldRemove = true;
    }

    if (shouldRemove) {
      const node = state.projectileNodes.get(projectile.id);
      if (node) {
        node.remove();
        state.projectileNodes.delete(projectile.id);
      }
      state.projectiles.splice(i, 1);
    }
  }
}

function renderProjectiles() {
  if (!state.projectileLayer) return;
  if (!state.projectiles.length) {
    clearProjectileNodes();
    return;
  }

  const active = new Set();
  for (const projectile of state.projectiles) {
    active.add(projectile.id);
    let node = state.projectileNodes.get(projectile.id);
    if (!node) {
      node = document.createElement("div");
      node.className = `projectile motion-${projectile.motion}`;
      node.style.width = `${projectile.size}px`;
      node.style.height = `${projectile.size}px`;
      node.style.setProperty("--projectile", projectile.color);
      node.style.setProperty("--projectile-aura", projectile.aura);
      state.projectileLayer.append(node);
      state.projectileNodes.set(projectile.id, node);
    }

    const x = projectile.x - projectile.size / 2;
    const y = floorY + projectile.y - projectile.size / 2;
    if (node._x !== x) {
      node.style.left = `${x}px`;
      node._x = x;
    }
    if (node._y !== y) {
      node.style.bottom = `${y}px`;
      node._y = y;
    }
  }

  for (const [id, node] of state.projectileNodes) {
    if (!active.has(id)) {
      node.remove();
      state.projectileNodes.delete(id);
    }
  }
}

function tryAttack(attacker, defender, now) {
  if (!attacker.canAttack || attacker.attacking || state.gameOver || isStunned(attacker, now)) {
    return;
  }

  attacker.attacking = true;
  attacker.canAttack = false;
  attacker.attackType = attacker.attackConfig.mode;

  let baseDamage = attacker.attackConfig.damage;
  let recovery = attacker.attackConfig.cooldown;
  const gimmickPower = getGimmickPower(attacker);
  if (attacker.character.gimmick === "combo") {
    recovery -= Math.round(70 * gimmickPower);
  }
  if (attacker.character.gimmick === "berserk" && attacker.health <= attacker.maxHealth * 0.5) {
    baseDamage += Math.round(4 * gimmickPower);
  }
  if (attacker.character.gimmick === "momentum" && Math.abs(attacker.vx) > 1.8) {
    baseDamage += Math.round(3 * gimmickPower);
  }

  if (attacker.attackConfig.mode === "melee") {
    const range =
      attacker.attackConfig.range +
      attacker.bonusRange +
      (attacker.character.gimmick === "reach" ? Math.round(8 * gimmickPower) : 0);
    if (canLandHit(attacker, defender, range, "melee")) {
      applyResolvedHit(attacker, defender, baseDamage, "melee", now);
    }
  } else {
    spawnProjectile(attacker, defender, now);
    setMessage(`${attacker.character.name} launched ${attacker.attackConfig.projectile.name}!`);
  }

  updateHealthUI();

  setTimeout(() => {
    attacker.attacking = false;
    attacker.attackType = "";
  }, attacker.attackConfig.mode === "projectile" ? 220 : 210);

  setTimeout(() => {
    attacker.canAttack = true;
  }, recovery);
}

function runStatusEffects(fighter, now) {
  const power = getGimmickPower(fighter);

  if (fighter.character.gimmick === "regen") {
    if (fighter.regenTickAt === 0) {
      fighter.regenTickAt = now + 1400;
    }
    if (now >= fighter.regenTickAt && fighter.health > 0) {
      fighter.health = Math.min(fighter.maxHealth, fighter.health + Math.max(1, Math.round(power)));
      fighter.regenTickAt = now + 1400;
    }
  }

  if (fighter.poisonTicks > 0 && now >= fighter.poisonTickAt) {
    fighter.health -= 2;
    fighter.poisonTicks -= 1;
    fighter.poisonTickAt = now + 720;
  }

  if (fighter.burnTicks > 0 && now >= fighter.burnTickAt) {
    fighter.health -= 3;
    fighter.burnTicks -= 1;
    fighter.burnTickAt = now + 800;
  }

  if (fighter.character.gimmick === "second-wind" && !fighter.secondWindUsed && fighter.health <= fighter.maxHealth * 0.2) {
    fighter.health = Math.min(fighter.maxHealth, fighter.health + Math.round(22 * power));
    fighter.secondWindUsed = true;
    setMessage(`${fighter.character.name} triggered second wind!`);
  }

  if (fighter.health < 0) {
    fighter.health = 0;
  }
}

function performJump(fighter, now) {
  if (fighter.isGrounded) {
    fighter.vy = fighter.jumpForce;
    fighter.isGrounded = false;
    return;
  }

  if (fighter.character.gimmick === "triple-jump" && fighter.canTripleJump && fighter.y > 0) {
    fighter.vy = fighter.jumpForce * Math.min(1.03, 0.92 * getGimmickPower(fighter));
    fighter.canTripleJump = false;
    fighter.stunUntil = Math.max(0, fighter.stunUntil - 120);
  }
}

function processHumanControl(fighter, opponent, now) {
  fighter.vx = 0;
  const isFrozen = fighter.slowUntil > now;
  const stunned = isStunned(fighter, now);

  fighter.blocking = !stunned && keys.has(fighter.controls.block);
  if (stunned) {
    return;
  }

  const speed = isFrozen ? fighter.speed * 0.58 : fighter.speed;
  if (keys.has(fighter.controls.left)) fighter.vx = -speed;
  if (keys.has(fighter.controls.right)) fighter.vx = speed;

  if (keys.has(fighter.controls.jump)) {
    keys.delete(fighter.controls.jump);
    performJump(fighter, now);
  }

  if (keys.has(fighter.controls.attack) || keys.has(fighter.controls.altAttack)) {
    keys.delete(fighter.controls.attack);
    keys.delete(fighter.controls.altAttack);
    tryAttack(fighter, opponent, now);
  }
}

function processAIControl(fighter, opponent, now) {
  if (state.gameOver) {
    fighter.vx = 0;
    return;
  }

  const stunned = isStunned(fighter, now);
  if (stunned) {
    fighter.vx = 0;
    fighter.blocking = false;
    return;
  }

  fighter.aiCooldown -= 1;
  fighter.blocking = false;

  const gap = fighter.x - opponent.x;
  const distance = Math.abs(gap);
  const speed = fighter.slowUntil > now ? fighter.speed * 0.58 : fighter.speed;
  const isProjectileClass = fighter.attackConfig.mode === "projectile";

  if (!isProjectileClass && distance > 92) {
    fighter.vx = gap > 0 ? -speed : speed;
  } else if (isProjectileClass && distance < 160) {
    fighter.vx = gap > 0 ? speed * 0.9 : -speed * 0.9;
  } else {
    fighter.vx = 0;
    if (opponent.attacking && Math.random() < 0.2) {
      fighter.blocking = true;
    }

    if (fighter.aiCooldown <= 0) {
      tryAttack(fighter, opponent, now);
      fighter.aiCooldown = isProjectileClass ? 64 : 50;
    }
  }

  if (Math.random() < 0.0028 && fighter.isGrounded) {
    fighter.vy = fighter.jumpForce;
  }
}

function finishRound() {
  if (state.gameOver) return;
  state.gameOver = true;
  clearInterval(state.timerId);
  state.projectiles = [];

  const p1 = state.player;
  const p2 = state.enemy;
  let result = "Draw";

  if (p1.health > p2.health) {
    result = `${p1.displayName} wins!`;
  }
  if (p2.health > p1.health) {
    result = `${p2.displayName} wins!`;
  }
  if (p1.health <= 0) {
    result = `KO! ${p2.displayName} wins!`;
  }
  if (p2.health <= 0) {
    result = `KO! ${p1.displayName} wins!`;
  }

  let reward = 0;
  if (state.mode === "bot") {
    if (p1.health > p2.health) reward = 140;
    else if (p1.health === p2.health) reward = 35;
  } else {
    reward = 80;
  }

  if (reward > 0) {
    addMoney(reward);
    setProgressionMessage(`Round reward: +$${reward}`);
  }

  setMessage(`${result} ${reward > 0 ? `+$${reward}. ` : ""}Press Restart or return to Setup.`);
}

function applyClasses(fighter, element, now) {
  const runClass = Math.abs(fighter.vx) > 0.6 && fighter.isGrounded;
  const jumpClass = fighter.y > 0;
  const blockClass = fighter.blocking;
  const hitClass = fighter.isHit;
  const attackClass = Boolean(fighter.attackType);
  const projectileAttackClass = fighter.attackType === "projectile";
  const stunnedClass = isStunned(fighter, now);

  if (fighter.runClass !== runClass) {
    element.classList.toggle("run", runClass);
    fighter.runClass = runClass;
  }
  if (fighter.jumpClass !== jumpClass) {
    element.classList.toggle("jump", jumpClass);
    fighter.jumpClass = jumpClass;
  }
  if (fighter.blockClass !== blockClass) {
    element.classList.toggle("block", blockClass);
    fighter.blockClass = blockClass;
  }
  if (fighter.hitClass !== hitClass) {
    element.classList.toggle("hit", hitClass);
    fighter.hitClass = hitClass;
  }
  if (fighter.attackClass !== attackClass) {
    element.classList.toggle("attack", attackClass);
    fighter.attackClass = attackClass;
  }
  if (fighter.projectileAttackClass !== projectileAttackClass) {
    element.classList.toggle("attack-projectile", projectileAttackClass);
    fighter.projectileAttackClass = projectileAttackClass;
  }
  if (fighter.stunnedClass !== stunnedClass) {
    element.classList.toggle("stunned", stunnedClass);
    fighter.stunnedClass = stunnedClass;
  }
}

function renderFighterPosition(fighter, element) {
  if (fighter.renderX !== fighter.x) {
    element.style.left = `${fighter.x}px`;
    fighter.renderX = fighter.x;
  }

  const screenY = floorY + fighter.y;
  if (fighter.renderY !== screenY) {
    element.style.bottom = `${screenY}px`;
    fighter.renderY = screenY;
  }

  if (fighter.renderFacing !== fighter.facing) {
    element.style.transform = `scaleX(${fighter.facing})`;
    fighter.renderFacing = fighter.facing;
  }
}

function render(now) {
  if (!state.inGame) return;

  const player = state.player;
  const enemy = state.enemy;

  applyClasses(player, playerEl, now);
  applyClasses(enemy, enemyEl, now);

  renderFighterPosition(player, playerEl);
  renderFighterPosition(enemy, enemyEl);

  renderProjectiles();
}

function runFrame(now) {
  if (!state.lastFrameTime) {
    state.lastFrameTime = now;
  }

  const rawDeltaMs = now - state.lastFrameTime;
  state.lastFrameTime = now;

  // Normalize simulation to 60fps baseline and clamp large frame drops to avoid time spikes.
  const dt = Math.min(2, Math.max(0.5, rawDeltaMs / (1000 / 60)));

  if (state.inGame && state.player && state.enemy && !state.gameOver) {
    const playerHealthBefore = state.player.health;
    const enemyHealthBefore = state.enemy.health;

    runStatusEffects(state.player, now);
    runStatusEffects(state.enemy, now);
    processHumanControl(state.player, state.enemy, now);

    if (state.enemy.isAI) {
      processAIControl(state.enemy, state.player, now);
    } else {
      processHumanControl(state.enemy, state.player, now);
    }

    applyPhysics(state.player, dt);
    applyPhysics(state.enemy, dt);
    updateFacing();
    updateProjectiles(now, dt);

    if (state.player.health !== playerHealthBefore || state.enemy.health !== enemyHealthBefore) {
      updateHealthUI();
    }

    if (state.player.health <= 0 || state.enemy.health <= 0) {
      finishRound();
    }
  }

  render(now);
  requestAnimationFrame(runFrame);
}

function chooseWeightedRarity() {
  let totalWeight = 0;
  for (const rarity of RARITY_ORDER) {
    totalWeight += getRarityConfig(rarity).weight;
  }

  let roll = Math.random() * totalWeight;
  for (const rarity of RARITY_ORDER) {
    roll -= getRarityConfig(rarity).weight;
    if (roll <= 0) return rarity;
  }

  return "common";
}

function getLockedByRarity(rarity) {
  return CHARACTERS.filter((entry) => getCharacterRarity(entry.id) === rarity && !isCharacterUnlocked(entry.id));
}

function getAnyLockedCharacters() {
  return CHARACTERS.filter((entry) => !isCharacterUnlocked(entry.id));
}

function getSpinRaritySequence(targetRarity) {
  const sequence = [];
  for (let i = 0; i < 26; i += 1) {
    if (i === 23) {
      sequence.push(targetRarity);
      continue;
    }
    sequence.push(chooseWeightedRarity());
  }
  return sequence;
}

function renderWheel(sequence) {
  chestWheelTrackEl.innerHTML = "";
  for (const rarity of sequence) {
    const cfg = getRarityConfig(rarity);
    const el = document.createElement("div");
    el.className = `wheel-item rarity-${rarity}`;
    el.textContent = cfg.label;
    chestWheelTrackEl.append(el);
  }
  chestWheelTrackEl.style.transition = "none";
  chestWheelTrackEl.style.transform = "translateX(0px)";
}

function openChestModal() {
  chestModalEl.classList.remove("hidden");
  chestModalEl.setAttribute("aria-hidden", "false");
  chestResultEl.textContent = "Press spin to reveal your rarity.";
  chestLogoEl.classList.remove("opening");
}

function closeChestModal() {
  chestModalEl.classList.add("hidden");
  chestModalEl.setAttribute("aria-hidden", "true");
}

function unlockCharacter(character) {
  state.progression.unlocked.add(character.id);
  saveProgress();
  buildSelectionCards();
  setProgressionMessage(`Unlocked ${character.name}!`);
}

function runChestSpin() {
  if (state.chestSpinBusy) return;

  const lockedAll = getAnyLockedCharacters();
  if (!lockedAll.length) {
    chestResultEl.textContent = "All fighters already unlocked. Chest converted to coins!";
    addMoney(180);
    setProgressionMessage("Duplicate chest reward: +$180");
    return;
  }

  state.chestSpinBusy = true;
  chestSpinBtn.disabled = true;
  chestCloseBtn.disabled = true;
  openChestBtn.disabled = true;

  let rolledRarity = chooseWeightedRarity();
  let rarityPool = getLockedByRarity(rolledRarity);
  if (!rarityPool.length) {
    rarityPool = lockedAll;
    rolledRarity = getCharacterRarity(rarityPool[Math.floor(Math.random() * rarityPool.length)].id);
  }

  const rewardCharacter = rarityPool[Math.floor(Math.random() * rarityPool.length)];
  const finalRarity = getCharacterRarity(rewardCharacter.id);
  const finalCfg = getRarityConfig(finalRarity);
  const sequence = getSpinRaritySequence(finalRarity);
  const stopIndex = 23;

  renderWheel(sequence);
  chestResultEl.textContent = "Spinning...";
  chestLogoEl.classList.add("opening");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const itemWidth = 124;
      const wrapWidth = chestWheelTrackEl.parentElement.clientWidth;
      const targetX = -(stopIndex * itemWidth - wrapWidth / 2 + itemWidth / 2);
      chestWheelTrackEl.style.transition = "transform 2.7s cubic-bezier(0.12, 0.68, 0.14, 1)";
      chestWheelTrackEl.style.transform = `translateX(${targetX}px)`;
    });
  });

  setTimeout(() => {
    unlockCharacter(rewardCharacter);
    chestResultEl.textContent = `${finalCfg.label}! You unlocked ${rewardCharacter.name}.`;
    chestResultEl.className = `chest-result rarity-${finalRarity}`;
    state.chestSpinBusy = false;
    chestSpinBtn.disabled = false;
    chestCloseBtn.disabled = false;
    refreshProgressionUI();
  }, 2900);
}

function onOpenChestClick() {
  if (state.chestSpinBusy) return;
  if (!spendMoney(CHEST_COST)) {
    setProgressionMessage(`Not enough money. You need $${CHEST_COST} for a chest.`);
    return;
  }

  chestResultEl.className = "chest-result";
  openChestModal();
  setProgressionMessage(`Spent $${CHEST_COST}. Good luck!`);
}

function redeemCode() {
  const input = codeInputEl.value.trim();
  if (!input) return;

  if (input === "slimeR") {
    if (state.progression.redeemedCodes.slimeR) {
      setProgressionMessage("Code slimeR already redeemed.");
      return;
    }
    state.progression.infiniteMoney = true;
    state.progression.redeemedCodes.slimeR = true;
    saveProgress();
    refreshProgressionUI();
    codeInputEl.value = "";
    setProgressionMessage("Code accepted: Infinite money activated.");
    return;
  }

  setProgressionMessage("Invalid code.");
}

window.addEventListener("resize", () => {
  if (state.inGame) {
    renderArenaPlatforms(state.selectedArena);
  }
});

function setMode(mode) {
  state.mode = mode;
  modeBotBtn.classList.toggle("active", mode === "bot");
  modePvpBtn.classList.toggle("active", mode === "pvp");
  refreshSelections();
}

function backToSetup() {
  clearInterval(state.timerId);
  state.inGame = false;
  state.gameOver = false;
  state.projectiles = [];
  clearProjectileNodes();
  keys.clear();
  gameScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
}

window.addEventListener("keydown", (event) => {
  keys.add(event.code);
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.code);
});

modeBotBtn.addEventListener("click", () => setMode("bot"));
modePvpBtn.addEventListener("click", () => setMode("pvp"));
startMatchBtn.addEventListener("click", startMatch);
restartBtn.addEventListener("click", resetCurrentMatch);
backToSetupBtn.addEventListener("click", backToSetup);
openChestBtn.addEventListener("click", onOpenChestClick);
chestSpinBtn.addEventListener("click", runChestSpin);
chestCloseBtn.addEventListener("click", closeChestModal);
redeemCodeBtn.addEventListener("click", redeemCode);
codeInputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    redeemCode();
  }
});
chestModalEl.addEventListener("click", (event) => {
  if (event.target === chestModalEl) {
    closeChestModal();
  }
});

for (const button of document.querySelectorAll(".touch-btn")) {
  const keyCode = button.dataset.key;
  if (!keyCode) continue;

  button.addEventListener("touchstart", (event) => {
    event.preventDefault();
    keys.add(keyCode);
  });

  button.addEventListener("touchend", (event) => {
    event.preventDefault();
    keys.delete(keyCode);
  });

  button.addEventListener("mousedown", () => keys.add(keyCode));
  button.addEventListener("mouseup", () => keys.delete(keyCode));
  button.addEventListener("mouseleave", () => keys.delete(keyCode));
}

loadProgress();
buildSelectionCards();
refreshProgressionUI();
setProgressionMessage("Win rounds to earn money and unlock fighters.");
setMode("bot");
requestAnimationFrame(runFrame);
