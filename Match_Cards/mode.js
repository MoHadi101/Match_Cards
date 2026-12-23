/* ===== Hell / Dunkel =====
   Wird im <head> geladen, damit beim Start nichts aufblitzt. */
const MODE_KEY = "memory.mode";

function loadSetting(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function saveSetting(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Speicher gesperrt */ }
}

// Ohne eigene Wahl gilt die Einstellung des Geräts
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function applyMode() {
  const saved = loadSetting(MODE_KEY);
  const system = systemDark.matches ? "dark" : "light";
  document.documentElement.dataset.mode = ["dark", "light"].includes(saved) ? saved : system;
}

function toggleMode() {
  saveSetting(MODE_KEY, document.documentElement.dataset.mode === "dark" ? "light" : "dark");
  applyMode();
}

applyMode();
systemDark.addEventListener("change", applyMode);
