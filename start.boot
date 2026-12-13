BOOT.VERSION 1.0          → (0,0,2) NEU oben
BOOT.TYPE minimal-loader  → (1,0,2) NEU
BOOT.ENTRY 0x7C00         → (0,0,0) ALT unten — Bezug, HOME
INIT.CPU real-mode        → (1,0,0) ALT
INIT.STACK 0x9000         → (3,0,0) ALT
DOOR.MODE single-entry    → (0,1,1) PALAIS Mitte
DOO.READ.SECTOR INT13     → (3,1,1) PALAIS
RESPO.LOG BOOT START      → (0,2,1) PALAIS
OS.KERNEL /boot/kernel.bin → (0,3,2) NEU oben
OS.ENTRY 0x1000           → (1,3,2) NEU
WETTE.CHECKSUM CRC16      → (3,4,2) NEU
SLIDE.RELOCATE to 0x1000  → (6,4,2) NEU
AXIOM.STATE BOOT.COMPLETE → (1,5,2) NEU — HALT = ZIEL
