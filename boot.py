# boot.py - BOOT.geo als Code - neu, rein
# BOOT.geo aus Repo: https://github.com/iki1uc/git.ter.py/blob/main/BOOT.geo

geo = {"zone": "BOOT", "pos": [0, 0, 0], "dir": "N", "val": 0, "mov": "none"}
ZONEN = ["N", "O", "S", "W", "C"]  # Norden Osten Sueden Westen Zentrum

def move(z):
    if z not in ZONEN:
        return "q d f warten"
    geo["dir"] = z
    geo["mov"] = "move(" + z + ")"
    return geo

# masterboot uebernimmt: geo.zone, geo.pos, geo.dir, geo.mov, geo.val
# Regeln: jede Bewegung legal. Jede Zone neutral. Keine Drift. Keine Fremdlogik. Nur OS-Werte.
# Mind optional: geo.dir = OS.mind.kompass(OU), geo.val = OS.mind.stats(OU), geo.mov = OS.mind.verhalten(OU)

if __name__ == "__main__":
    print(geo)
    print(move("N"))
    print("HALT = ZIEL")
