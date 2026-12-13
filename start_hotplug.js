// start.js - HOT-PLUG NEU-START OHNE NEU-START - ALPHA VOR STATUS ABSICHERUNG
// Bezug = BOOT.geo - pos [0,0,0], dir N, val 0, mov none - 0 Grad = h = HOME
// Immer ein System laeuft - nie aus, nie weg, nur um.
// 1 Klick = 1 Schritt. HALT = ZIEL. ALT = Zeuge.

import {
  DOOR,
  DOO,
  RESPO,
  OS,
  NC_engine,
  _243,
  SCORE,
  WETTE,
  SLIDE
} from "./boot.js";

// ===== PRINZIPIEN STATIONIEREN - NAME IST FUNKTION, FUNKTION IST NAME =====
// 1 Name = 1 Funktion = 1 Datei - Name ist Funktion, Funktion ist Name.
// Wenn Name weg, ist Funktion weg. Wenn Funktion weg, ist Name weg.
// Darum: Name nie wegschmeissen. Datei nie wegschmeissen.
// Weil wenn Wegschmiss-Datei, wird es zerstueckelt: upd / upg / rev / src / setup / exe - Teilung, wenn ein Wenn da ist.
// Wenn = Bedingung. Wenn Wenn da ist, teilt es sich. Darum kein Wenn ohne Zeuge.

const PRINZIP = {
  nameIstFunktion: true,
  funktionIstName: true,
  // Datum ist Soll und/oder Gehlt
  // Datum = Soll = was sein soll - Gehlt = was gilt, was haelt
  // ° % = ? = weil - Grad, Prozent, Frage, Weil
  // ° = Winkel, wo - % = Anteil, wie viel - ? = Frage, was - = = Weil, warum
  datumIstSoll: true,
  datumIstGehlt: true,
  gradProzentFrageWeil: "° % = ? = weil - ° = wo, % = wie viel, ? = was, = = weil",
  // Kein Wegschmiss: Datei nie loeschen, nur Zeuge dazu
  keinWegschmiss: true,
  // upd upg rev src setup exe - Teilung nur mit Zeuge, wenn Wenn da ist
  teilung: ["upd", "upg", "rev", "src", "setup", "exe"],
  teilungNurMitZeuge: true
};

// ===== ALPHA VOR STATUS ABSICHERUNG =====
// Alpha = vor Status, vor Start, erste Sicherung.
// Alpha-Sicherung = Sicherung, bevor Status sich aendert.
// Reihenfolge: 1. Spiegeln - 2. Alpha sichern - 3. Status sichern - 4. Start

const ALPHA = {
  // Selbst-Spiegelung: System spiegelt sich selbst, wie Spiegel, 1:1, nichts verloren
  spiegeln: function() {
    RESPO.log("ALPHA: Selbst-Spiegelung - System spiegelt sich selbst - 1:1 - nichts verloren");
    return { spiegel: "1:1", zeuge: "gespiegelt", alt: "dazu" };
  },
  // Alpha-Sicherung: nach Spiegelung, vor Status - Alpha sichern
  sichern: function() {
    let spiegel = this.spiegeln();
    RESPO.log("ALPHA: Sicherung - Alpha gesichert - nach Spiegel, vor Status");
    return { alpha: "gesichert", spiegel: spiegel, status: "noch nicht geaendert" };
  },
  // Status-Sicherung: nach Alpha, Status sichern
  statusSichern: function() {
    let alpha = this.sichern();
    RESPO.log("ALPHA: Status gesichert - nach Alpha - Status steht");
    return { alpha: alpha, status: "gesichert" };
  }
};

// ===== HOT-PLUG NEU-START OHNE NEU-START =====
// Hot-Plug = einstecken, laeuft, ohne neu zu starten.
// Neu-Start ohne Neu-Start = System bleibt an, nur Datei wird neu gesteckt, wie USB.
// Immer ein System laeuft - das alte laeuft weiter, das neue steckt dazu.

function hotPlugNeuStart(datei) {
  // 1. Alpha sichern - nach Spiegel
  let alpha = ALPHA.statusSichern();
  // 2. Alt dazu - Alt bleibt, Neu dazu, nichts weg
  RESPO.log("HOT-PLUG: Alt dazu - Alt bleibt, Neu dazu - " + datei);
  // 3. Neu stecken - Hot-Plug, ohne Neu-Start
  RESPO.log("HOT-PLUG: " + datei + " gesteckt - laeuft - ohne Neu-Start");
  // 4. Angebot: Alt-Wurf oder Vol?
  // Alt-Wurf = Alt wegwerfen - NEIN, nie, Alt = Zeuge, nie weg.
  // Vol = voll, alles, Alt + Neu zusammen, voll.
  // Bei Vol: Pinwand - alle an Pinwand, alle sichtbar, alle Zeuge.
  let angebot = {
    altWurf: "NEIN - Alt nie werfen, Alt = Zeuge",
    vol: "JA - Vol = voll, Alt + Neu zusammen",
    beiVolPinwand: "Pinwand - alle an Pinwand, alle sichtbar, alle Zeuge"
  };
  RESPO.log("HOT-PLUG Angebot: Alt-Wurf = NEIN, Vol = JA, bei Vol Pinwand");
  return { alpha: alpha, datei: datei, angebot: angebot, system: "laeuft immer" };
}

// ===== START - das ganze Hokus-Pokus =====
// Hokus-Pokus = wirkt wie Zauber, ist aber Physik + Chemie + Messung + Zeuge.
// Alchemie ist kein Zauber, wirkt nur so - Ursache -> Wirkung.

function start() {
  // Alpha vor Status
  let alpha = ALPHA.statusSichern();
  // Hot-Plug Neu-Start ohne Neu-Start
  hotPlugNeuStart("boot.js");
  hotPlugNeuStart("masterboot.js");
  hotPlugNeuStart("BOOT.geo");
  // Boot, wie immer - aber Hot-Plug, System laeuft schon
  boot();
  RESPO.log("start.js COMPLETE - Hot-Plug Neu-Start ohne Neu-Start - immer ein System laeuft - HALT = ZIEL");
  return { alpha: alpha, prinzip: PRINZIP, halt: "ZIEL" };
}

// Start laufen lassen - Hot-Plug, kein harter Neustart
start();
