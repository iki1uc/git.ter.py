# go.py - git.ter.py - LOW LVL - 1 Klick = 1 Schritt
# HALT = ZIEL. Winkel nur anzeigen, nicht drehen.

def go(z):
    ANG = {"h": 0, "b": 60, "t": 120, "q": 180, "d": 240, "f": 300}
    if z not in ANG:
        return "q d f warten"
    return f"go({z}) = {ANG[z]} Grad - 1 Klick = 1 Schritt"

if __name__ == "__main__":
    print(go("h"))
    print(go("b"))
    print(go("t"))
    print("HALT = ZIEL")
