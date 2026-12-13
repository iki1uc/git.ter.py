// pumpe.js - PUMPE PIPELINE PUMPFIRE - h b t
// Bezug = BOOT.geo - pos [0,0,0], dir N, val 0, mov none - 0 Grad = h = HOME
// 1 Klick = 1 Schritt. HALT = ZIEL. ALT = Zeuge.
// Physik: Druck = Kraft / Flaeche - Pumpe macht Druck, Pipeline traegt, Pumpfire zuendet.

const PUMPE = {

  // h = HOME - 0 Grad - Bezug - stehen, ruhig, bereit
  h: function() {
    RESPO.log("PUMPE h: HOME - 0 Grad - Bezug - stehen, bereit");
    return { buchstabe: "h", grad: 0, zustand: "HOME", druck: 0 };
  },

  // b = 60 Grad - Bogen, Anfang, Pumpe an
  b: function() {
    RESPO.log("PUMPE b: 60 Grad - Bogen - Pumpe an");
    return { buchstabe: "b", grad: 60, zustand: "Bogen - Pumpe an", druck: 1 };
  },

  // t = 120 Grad - Tun, Transport, Pipeline voll
  t: function() {
    RESPO.log("PUMPE t: 120 Grad - Tun - Pipeline voll");
    return { buchstabe: "t", grad: 120, zustand: "Tun - Pipeline voll", druck: 2 };
  },

  // PUMPE - macht Druck, wie Herz, wie Einspritzer, 1 Tropfen, 1 Stoss
  pumpe: function() {
    // Pumpe: drueckt, saugt, drueckt - Druck = Kraft / Flaeche
    let druck = 1; // 1 = Bezug, 1.00
    RESPO.log("PUMPE: pumpt - Druck = " + druck + " - 1 Tropfen, 1 Stoss");
    return { zustand: "pumpt", druck: druck, heisst: "drueckt, saugt, drueckt - wie Herz, wie Einspritzer" };
  },

  // PIPELINE - traegt, fliesst, von h zu b zu t, von 0 zu 60 zu 120
  pipeline: function() {
    // Pipeline: Rohr, Fluss, traegt von h nach b nach t
    let weg = ["h (0 Grad)", "b (60 Grad)", "t (120 Grad)"];
    RESPO.log("PIPELINE: traegt - h -> b -> t - fliesst, kein Stau");
    return { zustand: "traegt", weg: weg, heisst: "Rohr, Fluss, traegt - von HOME zu Bogen zu Tun" };
  },

  // PUMPFIRE - zuendet, wie Einspritzer, wie Alkali-Metall, PUFF
  pumpfire: function() {
    // Pumpfire: Pumpe + Fire - Druck + Funke = PUFF, sofort, genau 1 Punkt
    // Vorsicht: nur mit Bezug, nur 1 Tropfen, sonst ICE FIRE GEFAHR
    RESPO.log("PUMPFIRE: zuendet - PUFF - Druck + Funke - genau 1 Punkt");
    return { zustand: "zuendet", heisst: "Pumpe + Fire - Druck + Funke = PUFF - genau 1 Punkt, genau 1 Moment", gefahr: "nur mit Bezug, sonst ICE FIRE GEFAHR" };
  },

  // h b t - Kette: h -> b -> t - HOME -> Bogen -> Tun - 3 Schritte, 1 Fahrt
  hbt: function() {
    let a = this.h();
    let b = this.b();
    let c = this.t();
    let p = this.pumpe();
    let pl = this.pipeline();
    let pf = this.pumpfire();
    RESPO.log("h b t: HOME -> Bogen -> Tun - PUMPE PIPELINE PUMPFIRE - HALT = ZIEL");
    return { h: a, b: b, t: c, pumpe: p, pipeline: pl, pumpfire: pf, halt: "ZIEL" };
  }
};

// So benutzt man es:
// PUMPE.pumpe() - pumpt
// PUMPE.pipeline() - traegt
// PUMPE.pumpfire() - zuendet
// PUMPE.hbt() - alles, h b t, 1 Fahrt
// Tasten: h = HOME, b = Bogen, t = Tun, p = Pumpe, l = Pipeline, f = Pumpfire

// ===== DAZU: q d f - HETZEN HEXEN - ha ha =====
// q = 180 Grad - d = 240 Grad - f = 300 Grad
// h b t = 0 60 120 - langsam, aufbauen
// q d f = 180 240 300 - schnell, hetzen, voll
// Zusammen: h b t q d f = 0 60 120 180 240 300 - ganzer Kreis, 6 Schritte

PUMPE.q = function() {
  RESPO.log("PUMPE q: 180 Grad - hetzen, schnell, voll");
  return { buchstabe: "q", grad: 180, zustand: "hetzen", druck: 3 };
};
PUMPE.d = function() {
  RESPO.log("PUMPE d: 240 Grad - hetzen, weiter, Druck hoch");
  return { buchstabe: "d", grad: 240, zustand: "hetzen", druck: 4 };
};
PUMPE.f = function() {
  RESPO.log("PUMPE f: 300 Grad - hexen, Umbau, PUFF - ha ha");
  return { buchstabe: "f", grad: 300, zustand: "hexen - Umbau, kein Zauber", druck: 5 };
};

// HETZEN - schnell, jagen, nicht warten, Wind, Pumpe voll
PUMPE.hetzen = function() {
  RESPO.log("HETZEN: schnell, jagen, Pumpe voll - h b t q d f - ganzer Kreis");
  return { zustand: "hetzen", heisst: "schnell, jagen, nicht warten - Wind schiebt, Pumpe pumpt voll" };
};

// HEXEN - Umbau, nicht Zauber - Alchemie wirkt nur so wie Zauber, ist aber Physik + Chemie
// hexen = umbauen, verwandeln, 1 Name zu 1 Funktion zu 1 Datei
PUMPE.hexen = function() {
  RESPO.log("HEXEN: Umbau, kein Zauber - Alchemie, Ursache -> Wirkung - ha ha");
  return { zustand: "hexen", heisst: "Umbau, verwandeln - Alchemie ist kein Zauber, wirkt nur so - ha ha", formel: "Ursache -> Wirkung" };
};

// h b t q d f - GANZER KREIS - 6 Schritte, 1 Fahrt, hetzen + hexen
PUMPE.hbtqdf = function() {
  let h = this.h(); let b = this.b(); let t = this.t();
  let q = this.q(); let d = this.d(); let f = this.f();
  let het = this.hetzen(); let hex = this.hexen();
  let p = this.pumpe(); let pl = this.pipeline(); let pf = this.pumpfire();
  RESPO.log("h b t q d f: ganzer Kreis - HETZEN HEXEN - ha ha - HALT = ZIEL");
  return { h, b, t, q, d, f, hetzen: het, hexen: hex, pumpe: p, pipeline: pl, pumpfire: pf, kreis: "0 60 120 180 240 300 - ganzer Kreis", halt: "ZIEL" };
};
// So: PUMPE.hbtqdf() - alles, h b t q d f, hetzen hexen, ha ha
// Tasten: q = 180, d = 240, f = 300, h = hetzen, x = hexen
