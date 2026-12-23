# 🎴 Memory Match

Ein modernes Memory-Spiel im Browser – mit jeder Runde neuen Bildern, 4 Spielfeldern, 5 Sprachen und hellem oder dunklem Design.

Gebaut mit reinem **HTML, CSS und JavaScript** – keine Bibliotheken und kein Build-Tool erforderlich.

![Status](https://img.shields.io/badge/status-fertig-brightgreen)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5\&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3\&logoColor=white)
![JS](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript\&logoColor=black)
[![Live Demo](https://img.shields.io/badge/🎮_Live_Demo-Jetzt_spielen!-brightgreen?style=for-the-badge)](https://memory-match-cards.netlify.app)

---

## ✨ Features

* 🎲 **Jede Runde neue Bilder** – 10 Emoji-Themen mit je 24 Bildern und Monster, die jedes Mal neu gezeichnet werden.
* 🔢 **4 Spielfelder** – 3×4, 4×4, 4×5 und 5×6. Jede Karte hat einen Partner.
* 🎚️ **3 Schwierigkeitsgrade** – bestimmen, wie lange die Karten am Anfang zu sehen sind.
* 🌍 **5 Sprachen** – Deutsch, Englisch, Italienisch, Türkisch und Arabisch (von rechts nach links).
* 🌓 **Hell und Dunkel** – folgt dem Gerät oder der eigenen Wahl.
* 📱 **Voll responsiv** – das ganze Spielfeld passt ohne Scrollen auf Handy, Tablet und Computer, auch im Querformat.
* ⏱️ **Zeit, Züge und Fehler** – mit Konfetti und Statistik am Ende.
* 💾 **Merkt sich alles** – Sprache, Farben, Spielfeld, Schwierigkeit und Bilder.
* 🚫 **Keine externen Abhängigkeiten** – kein CDN, keine Bilddateien, keine Schriften.

---

## 🎮 Spielanleitung

**Spiel starten**
Beim Laden wird automatisch ein neues Spiel erstellt.

**Vorschau-Phase**
Alle Karten werden kurz aufgedeckt. Countdown und Balken zeigen, wie viel Zeit noch bleibt.

**Karten drehen sich um**
Nach Ablauf der Vorschau werden alle Karten wieder verdeckt.

**Jetzt spielen!**
Klicke nacheinander auf zwei Karten:

* ✅ **Gleiche Symbole** → Die Karten bleiben offen und werden grün markiert.
* ❌ **Unterschiedliche Symbole** → Die Karten drehen sich nach 0,9 Sekunden wieder zurück und der Fehlerzähler wird um 1 erhöht.

**Gewinnen**
Sobald alle Paare gefunden wurden, erscheint ein Konfetti-Regen mit deiner Statistik:

* ⏱️ Zeit
* 🔄 Züge
* ❌ Fehler

---

## 🎚️ Schwierigkeitsgrade

Größere Spielfelder werden länger gezeigt:

| Schwierigkeit | 3×4 | 4×4 | 4×5 | 5×6 |
| ------------- | --: | --: | --: | --: |
| Einfach       | 3 s | 4 s | 5 s | 7,5 s |
| Normal        | 1,8 s | 2,4 s | 3 s | 4,5 s |
| Schwer        | 0,9 s | 1,2 s | 1,5 s | 2,3 s |

---

## 🎨 Anpassungen

| Was | Wo |
| --- | --- |
| Bilder und Themen | `EMOJI_THEMES` in `themes.js` |
| Spielfelder | `SIZES` in `script.js` (Anzahl der Karten muss gerade sein) |
| Vorschauzeit | `LEVELS` in `script.js` (Millisekunden pro Paar) |
| Texte und Sprachen | `translations.js`, dazu ein Eintrag im Sprachmenü in `index.html` und Themennamen in `themes.js` |
| Farben | die Variablen ganz oben in `style.css` |

Ein neues Thema erscheint automatisch im Menü:

```javascript
wetter: {
  symbol: "☀️",
  names: { de: "Wetter", en: "Weather", it: "Meteo", tr: "Hava", ar: "الطقس" },
  icons: "☀️ 🌈 ⛄ ...",
},
```

Es braucht mindestens so viele verschiedene Emojis, wie das größte Spielfeld Paare hat (15), besser 24.

---

## 💡 Ideen für Erweiterungen

* [ ] 🔊 **Sound-Effekte** – Flip, Match, Win (mit `new Audio()`)
* [ ] 🏆 **Highscore-Liste** – Top 5 Zeiten mit `localStorage`
* [ ] 👥 **2-Spieler-Modus** – Abwechselnd am selben Gerät
* [ ] 💡 **Tipp-Button** – Zeigt kurz 2 Karten (kostet 1 Fehler)
* [ ] 📊 **Statistik-Seite** – Beste Zeit, durchschnittliche Züge

---

## 🙏 Danksagungen

**Inspiration:** Klassisches Memory / Concentration (seit 1959)

**Design-Ideen:** Glassmorphism-Trend und moderne Web-Apps

**Emojis:** Unicode-Standard

---

## 👤 Autor

Erstellt mit ❤️ als modernes Beispiel für ein Browser-Memory-Spiel.

Wenn dir das Spiel gefällt, gib dem Projekt gerne einen ⭐ auf GitHub!
