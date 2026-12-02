"""Copia el arte propio de JuegoTactico a shared/gaming/arte (común a todas las guías-juego)
y reporta cuántos cuadros tiene cada tira (para la tabla FR de shared/gaming/motor.js).

Solo arte propio (PixelLab y escenarios generados por el usuario): el repositorio es público
y varios paquetes de terceros del juego prohíben redistribuir. Ver DOCUMENTACION_PROYECTO.md §6.9.
Uso: python shared/gaming/herramientas/preparar_arte.py [--solo-iconos]
  --solo-iconos  copia solo los íconos de las guías (ico_*), sin tocar sprites ni salas.
"""
import os, sys, shutil, json
from PIL import Image

JT = r"C:\Users\Walther\Desktop\Proyectos Claude\JuegoTactico\game\sprites"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "arte")

# Íconos de estudio e interfaz (lote 1 de CATALOGO_PIXELLAB.md, ficha en fichas/lote-01-iconos.md).
# Fuente: NN_ico_<nombre>.png; si existe una versión corregida a mano en corregidos/, se usa esa.
ICONOS_GUIAS = r"C:\Users\Walther\Desktop\Proyectos Claude\JuegoTactico\arte_fuente\pixellab\iconos_guias"


def copiar_iconos_guias():
    os.makedirs(os.path.join(OUT, "iconos"), exist_ok=True)
    n = 0
    for f in sorted(os.listdir(ICONOS_GUIAS)):
        if not (f[:2].isdigit() and "_ico_" in f and f.endswith(".png")):
            continue
        fixed = os.path.join(ICONOS_GUIAS, "corregidos", f)
        src = fixed if os.path.exists(fixed) else os.path.join(ICONOS_GUIAS, f)
        shutil.copy2(src, os.path.join(OUT, "iconos", f[3:]))   # sin el número de casilla
        n += 1
    print("íconos de las guías copiados:", n)


if "--solo-iconos" in sys.argv:
    copiar_iconos_guias()
    sys.exit()

PERSONAJES = {
    "zayler": ["idle", "victory", "cast", "jump", "walk_der",
               "idle_der", "attack_der", "hit_der", "death_der", "cast_der"],
    "kael": ["idle", "attack", "cast", "hit", "walk"],
    "renn": ["idle", "attack", "cast"],
    "karrgh": ["idle", "attack", "cast"],
    "merodeador_fenrik": ["idle", "attack", "hit", "death"],
    "ratero_kitsara": ["idle", "attack", "hit", "death"],
    "arquero_kitsara": ["idle", "attack", "hit", "death"],
    "vastago_pyrakkan": ["idle", "attack", "hit", "death"],
    "vastago_pyrakkan_elite": ["idle", "attack", "hit", "death"],
}
SALAS = [f[:-4] for f in os.listdir(os.path.join(JT, "rogue", "salas")) if f.endswith(".jpg")]
FONDOS = ["fondo_titulo_supervivencia", "fondo_titulo_roguelite"]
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
copiar_iconos_guias()

total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print(json.dumps(fr))
print("total KB", total // 1024)
