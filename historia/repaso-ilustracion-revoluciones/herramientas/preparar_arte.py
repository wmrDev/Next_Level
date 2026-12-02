"""Copia el arte propio de JuegoTactico a la guía-juego de Historia y reporta cuadros por tira."""
import os, shutil, json
from PIL import Image

JT = r"C:\Users\Walther\Desktop\Proyectos Claude\JuegoTactico\game\sprites"
OUT = r"C:\Users\Walther\Desktop\Proyectos Claude\guias-estudio\historia\repaso-ilustracion-revoluciones\arte"

PERSONAJES = {
    "zayler": ["idle", "victory", "cast", "jump", "walk_der",
               "idle_der", "attack_der", "hit_der", "death_der", "cast_der"],
    "kael": ["idle", "attack", "cast", "hit", "walk"],
    "renn": ["idle", "attack", "cast"],
    "karrgh": ["idle", "attack", "cast"],
    "merodeador_fenrik": ["idle", "attack", "hit", "death"],
    "ratero_kitsara": ["idle", "attack", "hit", "death"],
    "vastago_pyrakkan_elite": ["idle", "attack", "hit", "death"],
}
SALAS = ["mercader", "campamento_abandonado", "grieta_caos", "tesoro", "descanso", "tumba_campeon"]
FONDOS = ["fondo_titulo_supervivencia"]
ICONOS = [("cards", "vitalidad"), ("iconos_supervivencia", "orbes_del_alba"),
          ("cards", "tool_scroll_thunder"), ("iconos_supervivencia", "tajo_solar")]

for d in ("sprites", "salas", "iconos"):
    os.makedirs(os.path.join(OUT, d), exist_ok=True)

fr = {}
for who, anims in PERSONAJES.items():
    fr[who] = {}
    for a in anims:
        src = os.path.join(JT, who, "limpio", f"{who}_{a}.png")
        im = Image.open(src)
        fr[who][a] = [im.width // im.height, im.height]
        shutil.copy2(src, os.path.join(OUT, "sprites", f"{who}_{a}.png"))
for s in SALAS:
    shutil.copy2(os.path.join(JT, "rogue", "salas", f"{s}.jpg"), os.path.join(OUT, "salas", f"{s}.jpg"))
for f in FONDOS:
    im = Image.open(os.path.join(JT, "interfaz", f"{f}.png")).convert("RGB")
    im.thumbnail((1600, 1600)); im.save(os.path.join(OUT, f"{f}.jpg"), quality=82)
for folder, name in ICONOS:
    p = os.path.join(JT, folder, f"{name}.png")
    if not os.path.exists(p):
        p = os.path.join(JT, "cards" if folder != "cards" else "iconos_supervivencia", f"{name}.png")
    shutil.copy2(p, os.path.join(OUT, "iconos", f"{name}.png"))

total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print(json.dumps(fr))
print("total KB", total // 1024)
