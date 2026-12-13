1. VORNE: EREIGNIS
   fliessen → whirlwind → donnern → blitzen → ereignis
   mit Physik: v = Weg/Zeit, F = m*a, E = m*v²/2, p = m*v
   whirlwind: M = F*r, donnern: Schall 343 m/s, blitzen: U*I

2. HINTEN: masterboot
   WASD a w s d + lang + volumen + masse + auf / ab
   load(BOOT.geo) → apply(geo) → start()
   NET required, sonst throw

3. GANZ HINTEN: die 3 Aufrufe — erst nach dem Laden
   EREIGNIS.aufwachen("BOOT.geo")
   EREIGNIS.zumEreignis("id.html", 1, 1, 1)
   EREIGNIS.alleZumEreignis(["BOOT.geo","id.html","masterboot.js","go.py","boot.py"])
