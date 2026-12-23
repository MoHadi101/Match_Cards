/* ===== Bilder-Themen =====
   Jede Runde nimmt ihre Bilder aus einem Thema. Ein Thema braucht
   mindestens 15 verschiedene Emojis für das größte Spielfeld, besser 24,
   damit möglichst wenige Bilder aus der letzten Runde wiederkommen. */
const EMOJI_THEMES = {
  tiere: {
    symbol: "🐶",
    names: { de: "Tiere", en: "Animals", it: "Animali", tr: "Hayvanlar", ar: "حيوانات" },
    icons: "🐶 🐱 🐭 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🦉 🦄 🐝 🦋 🐢 🐘 🦒 🦔",
  },
  meer: {
    symbol: "🐠",
    names: { de: "Meer", en: "Sea", it: "Mare", tr: "Deniz", ar: "البحر" },
    icons: "🐠 🐙 🦀 🐳 🦈 🐬 🦑 🦐 🐚 🐡 🦞 🌊 ⚓ ⛵ 🏝️ 🐊 🦆 🚤 🎣 🧜‍♀️ 🏄 🦢 🔱 🏖️",
  },
  essen: {
    symbol: "🍕",
    names: { de: "Essen", en: "Food", it: "Cibo", tr: "Yemek", ar: "طعام" },
    icons: "🍕 🍔 🍟 🌭 🌮 🍣 🍩 🍪 🎂 🍦 🍫 🍿 🥨 🥐 🧀 🥚 🍝 🥞 🍭 🥪 🥗 🍯 ☕ 🥟",
  },
  obst: {
    symbol: "🍓",
    names: { de: "Obst & Gemüse", en: "Fruit & veg", it: "Frutta e verdura", tr: "Meyve ve sebze", ar: "فواكه وخضار" },
    icons: "🍎 🍌 🍇 🍒 🍓 🥝 🍑 🍍 🥥 🍉 🍋 🍊 🍐 🥕 🌽 🥦 🍆 🥑 🍅 🥒 🌶️ 🥔 🍄 🥜",
  },
  natur: {
    symbol: "🌸",
    names: { de: "Natur", en: "Nature", it: "Natura", tr: "Doğa", ar: "الطبيعة" },
    icons: "🌸 🌻 🌹 🌷 🌵 🌴 🌲 🍁 🍀 🌈 ⛄ 🔥 💧 ⚡ ❄️ 🌙 ⭐ ☀️ 🌋 🌪️ ☁️ 🍂 🌾 🏔️",
  },
  fahrzeuge: {
    symbol: "🚗",
    names: { de: "Fahrzeuge", en: "Vehicles", it: "Veicoli", tr: "Taşıtlar", ar: "مركبات" },
    icons: "🚗 🚕 🚌 🚓 🚑 🚒 🚜 🚚 🏎️ 🏍️ 🚲 🛴 🚂 🚇 ✈️ 🚁 🚀 🛸 ⛵ 🚢 🚠 🎈 🛹 🛶",
  },
  sport: {
    symbol: "⚽",
    names: { de: "Sport & Spiel", en: "Sports & games", it: "Sport e giochi", tr: "Spor ve oyun", ar: "رياضة وألعاب" },
    icons: "⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🏓 🥊 🎯 🎳 ⛸️ 🎿 🏆 🎮 🎲 🧩 🪁 🏹 🥇 ♟️ 🎰 🏸 🛷",
  },
  musik: {
    symbol: "🎸",
    names: { de: "Musik & Kunst", en: "Music & art", it: "Musica e arte", tr: "Müzik ve sanat", ar: "موسيقى وفن" },
    icons: "🎸 🎹 🥁 🎺 🎻 🎷 🎤 🎧 🎨 🎬 🎭 📷 📺 📻 🎪 🎟️ 🖍️ ✏️ 📚 💃 🎵 🔔 🧶 🎠",
  },
  gruselig: {
    symbol: "👻",
    names: { de: "Grusel & Magie", en: "Spooky & magic", it: "Paura e magia", tr: "Korku ve sihir", ar: "رعب وسحر" },
    icons: "👻 🎃 💀 👽 🤖 👾 🧙 🧛 🧟 🧚 🐉 🦇 🕷️ 🕸️ 🔮 🧪 🗝️ 👑 💎 ⚔️ 🏰 🌕 🕯️ 🦖",
  },
  gesichter: {
    symbol: "😎",
    names: { de: "Gesichter", en: "Faces", it: "Faccine", tr: "Yüzler", ar: "وجوه" },
    icons: "😎 😂 😍 😡 😱 😴 🤢 🥶 🥵 🤯 🥳 🤠 🤓 😇 😈 🤡 😭 🤑 🤐 🤕 😜 🥺 🤫 🤔",
  },
};

const MONSTER_THEME = "monster";
const MONSTER_NAMES = { de: "Monster", en: "Monsters", it: "Mostri", tr: "Canavarlar", ar: "وحوش" };

function themeName(theme, lang) {
  if (theme === MONSTER_THEME) return "👾 " + MONSTER_NAMES[lang];
  const { symbol, names } = EMOJI_THEMES[theme];
  return `${symbol} ${names[lang] || names.de}`;
}

/* ===== Gezeichnete Monster =====
   Werden für jede Runde neu erfunden. Farbe und Form sind innerhalb
   einer Runde so verteilt, dass man alle gut unterscheiden kann. */
const MONSTER_BODIES = [
  '<path d="M20 88V50a30 30 0 0 1 60 0v38l-10-8-10 8-10-8-10 8-10-8z"/>',          // Geist
  '<circle cx="50" cy="56" r="33"/>',                                               // Kugel
  '<rect x="19" y="26" width="62" height="60" rx="14"/>',                           // Klotz
  '<path d="M50 18c10 0 38 48 38 58 0 12-76 12-76 0 0-10 28-58 38-58z"/>',          // Tropfen
  '<path d="M50 20l10 13 16-5 1 17 15 8-10 13 6 16-17 2-6 14-15-7-15 7-6-14-17-2 6-16L8 53l15-8 1-17 16 5z"/>', // Zacken
];

const MONSTER_EXTRAS = [
  '<path d="M32 34L22 8l22 18zM68 34L78 8 56 26z"/>',                               // Hörner
  '<g fill="none" stroke-width="4" stroke-linecap="round"><path d="M40 30L30 9M60 30L70 9"/></g><circle cx="30" cy="9" r="6"/><circle cx="70" cy="9" r="6"/>', // Fühler
  '<circle cx="24" cy="27" r="12"/><circle cx="76" cy="27" r="12"/>',               // Ohren
  '<path d="M34 32L32 8l11 14 7-18 7 18L68 8l-2 24z"/>',                            // Haare
];

const MONSTER_EYES = [
  [[50, 48, 14]],
  [[37, 48, 10], [63, 48, 10]],
  [[30, 52, 8], [50, 43, 9], [70, 52, 8]],
];

const MONSTER_MOUTHS = [
  '<path d="M34 67q16 16 32 0z" fill="#3b1030"/><path d="M42 67h6v6zM52 67h6l-6 6z" fill="#fff"/>',
  '<path d="M36 69q14 12 28 0" fill="none" stroke="#2b1035" stroke-width="4" stroke-linecap="round"/>',
  '<ellipse cx="50" cy="72" rx="8" ry="7" fill="#3b1030"/>',
  '<path d="M33 68h34v9H33z" fill="#fff" stroke="#2b1035" stroke-width="3"/><path d="M42 68v9M50 68v9M58 68v9" stroke="#2b1035" stroke-width="2"/>',
];

function randomInt(n) {
  return Math.floor(Math.random() * n);
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createMonsters(count) {
  const hueStart = randomInt(360);
  const offsets = [randomInt(5), randomInt(4), randomInt(3), randomInt(4)];

  return Array.from({ length: count }, (_, i) => {
    const hue = Math.round(hueStart + (i * 360) / count) % 360;
    const body = MONSTER_BODIES[(i + offsets[0]) % 5];
    const extra = MONSTER_EXTRAS[(i + offsets[1]) % 4];
    const eyes = MONSTER_EYES[(i + offsets[2]) % 3];
    const mouth = MONSTER_MOUTHS[(i + offsets[3] + randomInt(2)) % 4];
    const look = randomInt(5) - 2;

    const fill = `hsl(${hue} 78% ${i % 2 ? 48 : 62}%)`;
    const dark = `hsl(${hue} 70% 28%)`;
    const eyeSvg = eyes.map(([x, y, r]) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${dark}" stroke-width="2"/>` +
      `<circle cx="${x + look}" cy="${y + 1}" r="${r * 0.5}" fill="#1b1030"/>` +
      `<circle cx="${x + look + r * 0.18}" cy="${y - r * 0.15}" r="${r * 0.16}" fill="#fff"/>`).join("");

    return {
      id: "monster-" + i,
      html: `<svg viewBox="0 0 100 100" aria-hidden="true">` +
        `<g fill="${dark}" stroke="${dark}">${extra}</g>` +
        `<g fill="${fill}" stroke="${dark}" stroke-width="3" stroke-linejoin="round">${body}</g>` +
        `${eyeSvg}${mouth}</svg>`,
    };
  });
}

/* ===== Bilder für eine Runde auswählen ===== */
const LAST_ROUND_KEY = "memory.lastRound";

function readLastRound() {
  try { return JSON.parse(loadSetting(LAST_ROUND_KEY)) || {}; } catch { return {}; }
}

function pickTheme(choice, lastTheme) {
  if (choice === MONSTER_THEME || EMOJI_THEMES[choice]) return choice;
  // Überraschung: nie zweimal hintereinander dasselbe Thema, Monster etwas öfter
  if (lastTheme !== MONSTER_THEME && Math.random() < 0.25) return MONSTER_THEME;
  const others = Object.keys(EMOJI_THEMES).filter(key => key !== lastTheme);
  return others[randomInt(others.length)];
}

// Ergebnis: { theme, pictures: [{ id, html }] }
function pickRound(choice, count) {
  const last = readLastRound();
  const theme = pickTheme(choice, last.theme);
  let pictures;

  if (theme === MONSTER_THEME) {
    pictures = createMonsters(count);
  } else {
    // Zuerst Bilder, die in der letzten Runde nicht dabei waren
    const used = last.icons || [];
    const icons = shuffle(EMOJI_THEMES[theme].icons.split(" "));
    const fresh = icons.filter(icon => !used.includes(icon));
    const seen = icons.filter(icon => used.includes(icon));
    pictures = [...fresh, ...seen].slice(0, count).map(icon => ({ id: icon, html: icon }));
  }

  const icons = theme === MONSTER_THEME ? [] : pictures.map(p => p.id);
  saveSetting(LAST_ROUND_KEY, JSON.stringify({ theme, icons }));
  return { theme, pictures };
}
