// ereignis.js - AUF WACHEN - nicht nur mit BUUH - NATURGEWALTEN + PHYSIK nutzen
// Bei mir fliesen datein nicht whirlwinden donnern blitzen zum ereignis - jetzt tun sie es, mit Physik.
// Bezug = BOOT.geo - pos [0,0,0], dir N, val 0, mov none - 0 Grad = h = HOME
// 1 Klick = 1 Schritt. HALT = ZIEL. ALT = Zeuge.
// Physik: v = Weg / Zeit - F = m * a - E = m * v^2 / 2 - p = m * v

const EREIGNIS = {

  // PHYSIK-WERTE - jede Datei hat Masse, Geschwindigkeit, Kraft
  physik: function(datei, masse, weg, zeit) {
    masse = masse || 1; weg = weg || 1; zeit = zeit || 1;
    let v = weg / zeit; // Geschwindigkeit
    let a = v / zeit; // Beschleunigung
    let F = masse * a; // Kraft F = m * a
    let E = (masse * v * v) / 2; // Energie
    let p = masse * v; // Impuls
    return { datei, masse, weg, zeit, v, a, F, E, p };
  },

  // 1 - FLIESSEN: Wasser-Physik - Datei fliesst wie Wasser, v = Weg / Zeit
  fliessen: function(datei, masse, weg, zeit) {
    let ph = this.physik(datei, masse, weg, zeit);
    RESPO.log("FLIESSEN: " + datei + " fliesst - v=" + ph.v + " - F=" + ph.F + " - E=" + ph.E);
    return { datei, zustand: "fliesst", schritt: 1, physik: ph, natur: "WASSER - fliesst, traegt, kuehlt" };
  },

  // 2 - WHIRLWIND: Wirbel-Physik - Drehung um Bezug, Drehmoment M = F * r, Winkelgeschwindigkeit
  whirlwind: function(datei, masse, weg, zeit) {
    let ph = this.physik(datei, masse, weg, zeit);
    let r = weg; // Radius = Weg um Bezug
    let M = ph.F * r; // Drehmoment
    let omega = ph.v / r; // Winkelgeschwindigkeit
    RESPO.log("WHIRLWIND: " + datei + " wirbelt - M=" + M + " - omega=" + omega);
    return { datei, zustand: "wirbelt", dreh: "um Bezug - 0 Grad = h", schritt: 2, physik: ph, drehmoment: M, omega: omega, natur: "WIRBELWIND - dreht, saugt an, traegt hoch" };
  },

  // 3 - DONNER: Schall-Physik - Donner ist Druckwelle, Schall v = 343 m/s, Druck = Kraft / Flaeche
  donnern: function(datei, masse, weg, zeit) {
    let ph = this.physik(datei, masse, weg, zeit);
    let schall_v = 343; // m/s, Schall in Luft
    let druck = ph.F / 1; // Druck = F / A, A=1 als Bezug
    RESPO.log("DONNER: " + datei + " donnert - Schall v=" + schall_v + " - Druck=" + druck);
    return { datei, zustand: "donnert", laut: "DA", schritt: 3, physik: ph, schall_v, druck, natur: "DONNER - Druckwelle, alle hoeren es, Erde bebt" };
  },

  // 4 - BLITZ: Elektro-Physik - Blitz ist Entladung, U = Spannung, I = Strom, P = U * I
  blitzen: function(datei, masse, weg, zeit) {
    let ph = this.physik(datei, masse, weg, zeit);
    let U = 100000000; // 100 Mio Volt, Blitz-Spannung, Bezugswert
    let I = 30000; // 30.000 Ampere, Blitz-Strom, Bezugswert
    let P = U * I; // Leistung
    RESPO.log("BLITZ: " + datei + " blitzt - U=" + U + " - I=" + I + " - P=" + P);
    return { datei, zustand: "blitzt", licht: "DA", schritt: 4, physik: ph, U, I, P, natur: "BLITZ - Entladung, hell, schnell, trifft genau 1 Punkt" };
  },

  // 5 - EREIGNIS: Datei ist da, Energie steht, HALT = ZIEL
  ereignis: function(datei, masse, weg, zeit) {
    let ph = this.physik(datei, masse, weg, zeit);
    RESPO.log("EREIGNIS: " + datei + " ist da - E=" + ph.E + " - HALT = ZIEL");
    return { datei, zustand: "ereignis", halt: "ZIEL", schritt: 5, physik: ph, natur: "EREIGNIS - alles angekommen, steht, Zeuge schreibt" };
  },

  // AUF WACHEN - nicht nur BUUH - Naturgewalten wecken, nicht erschrecken
  aufwachen: function(datei) {
    // BUUH = nur Schreck, kurz. Naturgewalt = echt, bleibt, traegt.
    // Reihenfolge: FLIESSEN (sanft) -> WHIRLWIND (weckt) -> DONNER (hoert man) -> BLITZ (sieht man) -> EREIGNIS (steht)
    return this.zumEreignis(datei, 1, 1, 1);
  },

  zumEreignis: function(datei, masse, weg, zeit) {
    let a = this.fliessen(datei, masse, weg, zeit);
    let b = this.whirlwind(datei, masse, weg, zeit);
    let c = this.donnern(datei, masse, weg, zeit);
    let d = this.blitzen(datei, masse, weg, zeit);
    let e = this.ereignis(datei, masse, weg, zeit);
    return [a, b, c, d, e];
  },

  alleZumEreignis: function(liste) {
    return liste.map((datei, i) => {
      setTimeout(() => this.zumEreignis(datei, 1, 1, 1), i * 300);
      return datei + " -> EREIGNIS";
    });
  }
};

// So benutzt man es:
// EREIGNIS.aufwachen("BOOT.geo") - nicht BUUH, sondern Naturgewalt
// EREIGNIS.zumEreignis("id.html", 1, 1, 1)
// EREIGNIS.alleZumEreignis(["BOOT.geo","id.html","masterboot.js","go.py","boot.py"])
document.addEventListener("keydown", (e) => {
  let k = e.key.toLowerCase();
  if (k === "f") EREIGNIS.fliessen("datei", 1, 1, 1);
  if (k === "w") EREIGNIS.whirlwind("datei", 1, 1, 1);
  if (k === "d") EREIGNIS.donnern("datei", 1, 1, 1);
  if (k === "b") EREIGNIS.blitzen("datei", 1, 1, 1);
  if (k === "e") EREIGNIS.ereignis("datei", 1, 1, 1);
});
