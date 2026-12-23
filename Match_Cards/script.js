/* ===== Konfiguration ===== */
// Spalten × Reihen im Hochformat. Die Anzahl der Karten muss gerade sein,
// damit jede Karte einen Partner hat. Im Querformat dreht style.css das Feld.
const SIZES = { "3x4": [3, 4], "4x4": [4, 4], "4x5": [4, 5], "5x6": [5, 6] };
// Vorschauzeit pro Paar in Millisekunden: Große Felder werden länger gezeigt
const LEVELS = { easy: 500, normal: 300, hard: 150 };
const FLIP_TIME = 550;

/* ===== DOM-Referenzen ===== */
const $ = id => document.getElementById(id);
const boardEl = $("board");
const settingsDialog = $("settings");
const winDialog = $("winDialog");

/* ===== Einstellungen ===== */
function pickSaved(key, allowed, fallback) {
  const saved = loadSetting(key);
  return allowed.includes(saved) ? saved : fallback;
}

const languages = Object.keys(TRANSLATIONS);
const browserLang = (navigator.language || "de").slice(0, 2);
const settings = {
  lang: pickSaved("memory.lang", languages, languages.includes(browserLang) ? browserLang : "de"),
  size: pickSaved("memory.size", Object.keys(SIZES), "4x4"),
  level: pickSaved("memory.level", Object.keys(LEVELS), "normal"),
  theme: pickSaved("memory.theme", [...Object.keys(EMOJI_THEMES), MONSTER_THEME], "random"),
};

function changeSetting(name, value) {
  settings[name] = value;
  saveSetting("memory." + name, value);
}

/* ===== Spielzustand ===== */
let game = null;
let timers = [];

function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
function repeat(fn, ms) { timers.push(setInterval(fn, ms)); }
function stopTimers() {
  timers.forEach(id => { clearTimeout(id); clearInterval(id); });
  timers = [];
}

/* ===== Spielstart ===== */
function newGame() {
  stopTimers();
  if (winDialog.open) winDialog.close();

  const [cols, rows] = SIZES[settings.size];
  const pairs = (cols * rows) / 2;
  const { theme, pictures } = pickRound(settings.theme, pairs);
  game = {
    theme, pairs, size: settings.size,
    locked: true, first: null,
    seconds: 0, moves: 0, errors: 0, found: 0,
    status: "memorize", countdown: 0,
  };

  boardEl.style.setProperty("--c", cols);
  boardEl.style.setProperty("--r", rows);
  boardEl.replaceChildren(...shuffle([...pictures, ...pictures]).map(createCard));
  renderTexts();
  startPreview(pairs * LEVELS[settings.level]);
}

function createCard(picture) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  card.dataset.icon = picture.id;
  card.innerHTML = `
    <span class="card-inner">
      <span class="card-front"></span>
      <span class="card-back">${picture.html}</span>
    </span>`;
  card.addEventListener("click", () => selectCard(card));
  return card;
}

/* ===== Vorschau-Phase ===== */
function startPreview(duration) {
  const start = Date.now();
  const cards = [...boardEl.children];
  cards.forEach(card => card.classList.add("flipped"));
  boardEl.classList.add("locked");

  const tick = () => {
    const elapsed = Date.now() - start;
    game.countdown = Math.max(1, Math.ceil((duration - elapsed) / 1000));
    $("progress").style.width = Math.max(0, 100 - (elapsed / duration) * 100) + "%";
    renderStatus();
  };
  tick();
  repeat(tick, 50);

  later(() => {
    stopTimers();
    $("progress").style.width = "0%";
    cards.forEach(card => card.classList.remove("flipped"));
    game.status = "play";
    renderStatus();
    later(() => {
      unlock();
      repeat(() => {
        if (settingsDialog.open) return; // Pause, solange die Einstellungen offen sind
        game.seconds++;
        renderHud();
      }, 1000);
    }, FLIP_TIME);
  }, duration);
}

function unlock() {
  game.locked = false;
  boardEl.classList.remove("locked");
}

/* ===== Karten aufdecken ===== */
function selectCard(card) {
  if (game.locked || card.classList.contains("flipped")) return;
  card.classList.add("flipped");
  labelCards();

  if (!game.first) {
    game.first = card;
    return;
  }

  const first = game.first;
  game.first = null;
  game.moves++;

  if (first.dataset.icon === card.dataset.icon) {
    first.classList.add("matched");
    card.classList.add("matched");
    game.found++;
    if (game.found === game.pairs) win();
  } else {
    game.errors++;
    game.locked = true;
    boardEl.classList.add("locked");
    later(() => {
      first.classList.remove("flipped");
      card.classList.remove("flipped");
      labelCards();
      unlock();
    }, 900);
  }
  renderHud();
}

/* ===== Gewonnen ===== */
function win() {
  stopTimers();
  game.locked = true;
  game.status = "done";
  renderStatus();
  later(() => {
    if (settingsDialog.open) settingsDialog.close();
    renderFinalStats();
    winDialog.showModal();
    launchConfetti();
  }, 600);
}

function launchConfetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#ffd34d", "#f472b6", "#60a5fa", "#a78bfa", "#34d399"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "%";
    c.style.background = colors[randomInt(colors.length)];
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.5 + "s";
    c.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
    winDialog.appendChild(c); // im Dialog, sonst läge es dahinter
    setTimeout(() => c.remove(), 5000);
  }
}

/* ===== Anzeige ===== */
const text = key => TRANSLATIONS[settings.lang][key];
const sizeLabel = size => size.replace("x", "×");

function renderHud() {
  $("time").textContent = game.seconds + "s";
  $("moves").textContent = game.moves;
  $("errors").textContent = game.errors;
  $("pairs").textContent = `${game.found}/${game.pairs}`;
}

function renderStatus() {
  const value = text(game.status).replace("{n}", game.countdown);
  if ($("statusText").textContent !== value) $("statusText").textContent = value;
}

function renderFinalStats() {
  const stats = [["time", game.seconds + "s"], ["moves", game.moves], ["errors", game.errors]];
  $("finalStats").innerHTML = stats
    .map(([key, value]) => `<div class="stat"><span>${text(key)}</span><b>${value}</b></div>`).join("");
}

function labelCards() {
  [...boardEl.children].forEach((card, i) => {
    const open = card.classList.contains("flipped");
    const picture = card.dataset.icon.replace("monster-", "Monster ");
    card.setAttribute("aria-label", text("card").replace("{n}", i + 1) + (open ? ": " + picture : ""));
  });
}

function renderTexts() {
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = text(el.dataset.text); });
  document.querySelectorAll("[data-label]").forEach(el => { el.setAttribute("aria-label", text(el.dataset.label)); });
  $("language").value = settings.lang;
  $("langCode").textContent = settings.lang.toUpperCase();
  $("roundInfo").innerHTML = `<span>${themeName(game.theme, settings.lang)}</span> <bdi>${sizeLabel(game.size)}</bdi>`;
  renderHud();
  renderStatus();
  renderFinalStats();
  labelCards();
}

/* ===== Einstellungen ===== */
function openSettings() {
  const choices = (name, values, label) => values.map(value =>
    `<label><input type="radio" name="${name}" value="${value}"${settings[name] === value ? " checked" : ""}><span>${label(value)}</span></label>`).join("");
  $("sizes").innerHTML = choices("size", Object.keys(SIZES), size => `<bdi>${sizeLabel(size)}</bdi>`);
  $("levels").innerHTML = choices("level", Object.keys(LEVELS), text);
  $("theme").replaceChildren(
    new Option(text("surprise"), "random"),
    ...[...Object.keys(EMOJI_THEMES), MONSTER_THEME].map(key => new Option(themeName(key, settings.lang), key)));
  $("theme").value = settings.theme;
  settingsDialog.showModal();
}

/* ===== Event-Listener ===== */
$("newGameBtn").addEventListener("click", newGame);
$("playAgainBtn").addEventListener("click", newGame);
winDialog.addEventListener("cancel", event => { event.preventDefault(); newGame(); });
$("modeBtn").addEventListener("click", toggleMode);
$("language").addEventListener("change", event => {
  changeSetting("lang", event.target.value);
  renderTexts();
});
$("settingsBtn").addEventListener("click", openSettings);
$("closeSettings").addEventListener("click", () => settingsDialog.close());
settingsDialog.addEventListener("click", event => {
  if (event.target === settingsDialog) settingsDialog.close(); // Klick neben das Fenster
});
$("settingsForm").addEventListener("submit", event => {
  const form = event.target.elements;
  changeSetting("size", form.size.value);
  changeSetting("level", form.level.value);
  changeSetting("theme", $("theme").value);
  newGame();
});

/* ===== Beim Laden starten ===== */
newGame();
