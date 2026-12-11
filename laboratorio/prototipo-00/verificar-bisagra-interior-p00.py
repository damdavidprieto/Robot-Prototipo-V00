"""Verifica P00-B02 contra su API JS: encajes separados, taladros y barrido.

Requiere Node.js y la instalación temporal Manifold3D 3.5.5 indicada por el
laboratorio en %TEMP%/p00-manifold. Ejecutar desde cualquier directorio:
    python -B laboratorio/prototipo-00/verificar-bisagra-interior-p00.py

Es una verificación geométrica conceptual; no sustituye tolerancias FDM,
ensayo de tornillos ni comprobación física.
"""
from __future__ import annotations

import collections
import json
import math
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MODEL = ROOT / "laboratorio" / "prototipo-00" / "bisagra-interior-p00.js"
MANIFOLD_DIR = Path(tempfile.gettempdir()) / "p00-manifold"

if hasattr(os, "add_dll_directory"):
    os.add_dll_directory(str(MANIFOLD_DIR))
sys.path.insert(0, str(MANIFOLD_DIR))
import manifold3d as m  # noqa: E402


def load_api():
    js = """
const b=require('./laboratorio/prototipo-00/bisagra-interior-p00.js');
console.log(JSON.stringify({hojas:b.hojas,cubierta:b.cubierta,pasador:b.pasador,seguro:b.seguro,
  ejeDesmontable:b.ejeDesmontable,retencionDesmontable:b.retencionDesmontable,
  base:b.asiento('base',0),lateral:b.asiento('lateral',0),zocalo:b.zocalo,escenario:b.escenarioBarrido}));
"""
    out = subprocess.check_output(["node", "-e", js], cwd=ROOT, text=True)
    return json.loads(out)


def extruir(tramo):
    section = m.CrossSection([tramo["perfil"]])
    for hole in tramo["huecos"]:
        section = section - m.CrossSection([hole])
    part = m.Manifold.extrude(section, tramo["hasta"] - tramo["desde"])
    if tramo["plano"] == "nv":
        return part.transform(((0, 0, 1, tramo["desde"]), (1, 0, 0, 0), (0, 1, 0, 0)))
    if tramo["plano"] == "xn":
        return part.translate((0, 0, tramo["desde"]))
    if tramo["plano"] == "xv":
        return part.transform(((1, 0, 0, 0), (0, 0, -1, tramo["hasta"]), (0, 1, 0, 0)))
    raise ValueError(f"Plano desconocido: {tramo['plano']}")


def fusion(parts):
    return m.Manifold.batch_boolean(parts, m.OpType.Add)


def comprobar_cerrado(nombre, solid):
    assert solid.status() == m.Error.NoError, (nombre, solid.status())
    mesh = solid.to_mesh()
    edges = collections.Counter(
        tuple(sorted((int(a), int(b))))
        for tri in mesh.tri_verts
        for a, b in zip(tri, (tri[1], tri[2], tri[0]))
    )
    assert edges and set(edges.values()) == {2}, (nombre, collections.Counter(edges.values()))
    print(f"sólido cerrado: {nombre}; {len(mesh.tri_verts)} triángulos; {solid.volume():.3f} mm³")


def sin_solape(nombre, a, b, tol):
    volume = (a ^ b).volume()
    assert volume <= tol, f"SOLAPE {nombre}: {volume:.9g} mm³ > {tol}"
    return volume


def giro(mobile, degrees, pivot):
    n0, v0 = pivot["N"], pivot["V"]
    angle = math.radians(degrees)
    c, s = math.cos(angle), math.sin(angle)
    return mobile.translate((0, -n0, -v0)).transform(
        ((1, 0, 0, 0), (0, c, -s, 0), (0, s, c, 0))
    ).translate((0, n0, v0))


def main():
    api = load_api()
    scenario = api["escenario"]
    tol = scenario["toleranciaVolumenMm3"]
    fixed_leaf = fusion([extruir(t) for t in api["hojas"]["fija"]])
    mobile_leaf = fusion([extruir(t) for t in api["hojas"]["movil"]])
    cover = fusion([extruir(t) for t in api["cubierta"]])
    axle = fusion([extruir(t) for t in api["pasador"]])
    keeper = fusion([extruir(t) for t in api["seguro"]])

    fp = scenario["placaFija"]
    fixed_plate = m.Manifold.cube((80, 45, 5)).translate((-40, 0, 0))
    for stud in api["base"]["resaltes"]:
        outer = m.Manifold.cylinder(stud["altura"], stud["d"] / 2).translate(
            (stud["x"], stud["y"], fp["V"][1]))
        pilot = m.Manifold.cylinder(stud["altura"], stud["piloto"] / 2).translate(
            (stud["x"], stud["y"], fp["V"][1]))
        fixed_plate = fixed_plate + (outer - pilot)

    mp = scenario["placaMovil"]
    mobile_plate = m.Manifold.cube((80, 5, 33)).translate((-40, mp["N"][0], mp["V"][0]))
    recorte = api["lateral"]["recorte"]
    # El contorno de API parte de y=0 local; se desplaza a V=12 y se corta todo el espesor N.
    cut = m.Manifold.extrude(m.CrossSection([recorte]), 7).transform(
        ((1, 0, 0, 0), (0, 0, -1, 14), (0, 1, 0, mp["V"][0]))
    )
    mobile_plate = mobile_plate - cut
    for hole in api["lateral"]["taladros"]:
        drill = m.Manifold.cylinder(5, hole["diametro"] / 2).rotate((-90, 0, 0)).translate(
            (hole["x"], mp["N"][0], mp["V"][0] + hole["y"])
        )
        mobile_plate = mobile_plate - drill
    stud = api["lateral"]["resaltes"][0]
    mobile_outer = m.Manifold.cylinder(stud["altura"], stud["d"] / 2).rotate((-90, 0, 0)).translate(
        (stud["x"], mp["N"][0] - stud["altura"], mp["V"][0] + stud["y"])
    )
    mobile_pilot = m.Manifold.cylinder(stud["altura"], stud["piloto"] / 2).rotate((-90, 0, 0)).translate(
        (stud["x"], mp["N"][0] - stud["altura"], mp["V"][0] + stud["y"])
    )
    mobile_plate = mobile_plate + (mobile_outer - mobile_pilot)

    zp = scenario["zocaloFijo"]
    plinth = m.Manifold.cube((80, zp["N"][1] - zp["N"][0], zp["V"][1] - zp["V"][0])).translate(
        (-40, zp["N"][0], zp["V"][0]))

    for name, solid in (("placa fija con resaltes", fixed_plate), ("hoja fija", fixed_leaf),
                        ("placa móvil con resalte, recorte y taladros", mobile_plate), ("hoja móvil", mobile_leaf),
                        ("cubierta desmontable", cover), ("pasador con cabeza integral", axle),
                        ("seguro axial abierto", keeper),
                        ("zócalo", plinth)):
        comprobar_cerrado(name, solid)

    # Verificación de asientos y piezas independientes a cierre: contactos permitidos, volumen común no.
    checks = [
        ("resaltes base dentro de alojamientos de hoja fija", fixed_plate, fixed_leaf),
        ("resalte lateral dentro de alojamiento Ø5,8", mobile_plate, mobile_leaf),
        ("zócalo contra placa fija", fixed_plate, plinth),
        ("zócalo contra hoja fija", fixed_leaf, plinth),
        ("placa móvil contra placa fija", mobile_plate, fixed_plate),
        ("placa móvil contra hoja fija", mobile_plate, fixed_leaf),
        ("hoja móvil contra placa fija", mobile_leaf, fixed_plate),
        ("hoja móvil contra hoja fija", mobile_leaf, fixed_leaf),
        ("hoja móvil contra zócalo", mobile_leaf, plinth),
        ("placa móvil contra zócalo", mobile_plate, plinth),
        ("cubierta contra placa móvil", cover, mobile_plate),
        ("cubierta contra hoja móvil", cover, mobile_leaf),
        ("cubierta contra hoja fija", cover, fixed_leaf),
        ("cubierta contra placa fija", cover, fixed_plate),
        ("cubierta contra zócalo", cover, plinth),
    ]
    for name, a, b in checks:
        sin_solape(name, a, b, tol)
    print(f"montaje cerrado: {len(checks)} pares sin penetración; tolerancia {tol:g} mm³")

    # El paso Ø3 nominal queda libre en los nudillos y en los agujeros de tornillo de ambas hojas.
    pin = m.Manifold.cylinder(9, 1.5).rotate((0, 90, 0)).translate((-4.5, 9, 16))
    sin_solape("paso de pasador Ø3", pin, fixed_leaf, tol)
    sin_solape("paso de pasador Ø3 móvil", pin, mobile_leaf, tol)
    print("paso de pasador Ø3: libre en hojas fija y móvil")
    # El eje Ø2,8 deja 0,2 mm radiales en el taladro Ø3,2; el seguro
    # queda dentro de la garganta y fuera del extremo de los nudillos.
    for name, leaf in (("hoja fija", fixed_leaf), ("hoja móvil", mobile_leaf)):
        sin_solape(f"pasador montado contra {name}", axle, leaf, tol)
        sin_solape(f"seguro montado contra {name}", keeper, leaf, tol)
    sin_solape("seguro separado del fondo de garganta", keeper, axle, tol)
    axle_spec, keeper_spec = api["ejeDesmontable"], api["retencionDesmontable"]
    assert axle_spec["diametro"] < 3.2 and axle_spec["diametroCabeza"] > 3.2
    assert axle_spec["diametroGarganta"] < axle_spec["diametro"]
    assert keeper_spec["diametroInterior"] > axle_spec["diametroGarganta"]
    assert keeper_spec["diametroInterior"] < axle_spec["diametro"]
    assert keeper_spec["diametroExterior"] > axle_spec["diametro"]
    assert keeper_spec["x"][0] >= axle_spec["xGarganta"][0]
    assert keeper_spec["x"][1] <= axle_spec["xGarganta"][1]
    assert keeper_spec["espesor"] <= axle_spec["anchoGarganta"]
    print("montaje del eje: holgura Ø2,8/Ø3,2; cabeza y seguro retienen axialmente; seguro desmontable")
    for x in scenario["asientoFijo"]["centrosX"]:
        screw = m.Manifold.cylinder(6, 1.5).translate((x, 8, 5))
        sin_solape(f"paso tornillo fijo Ø3 en X={x}", screw, fixed_leaf, tol)
    screw_mobile = m.Manifold.cylinder(4.5, 1.5).rotate((-90, 0, 0)).translate((0, 3.5, 24))
    sin_solape("paso tornillo móvil Ø3", screw_mobile, mobile_leaf, tol)
    for hole in api["lateral"]["taladros"]:
        screw_cover = m.Manifold.cylinder(6.1, 1.5).rotate((-90, 0, 0)).translate(
            (hole["x"], 8, 12 + hole["y"])
        )
        sin_solape(f"paso tornillo cubierta Ø3 en X={hole['x']}", screw_cover, mobile_plate, tol)
        sin_solape(f"paso tornillo cubierta Ø3 en X={hole['x']} tapa", screw_cover, cover, tol)
    print("pasos de fijación Ø3: libres; entrada en pilotos Ø3 prevista, herrajes no modelados")

    # Recorrido completo muestreado; se comprueban por separado panel móvil y hoja móvil.
    moving = (mobile_plate, mobile_leaf, cover)
    stationary = (fixed_plate, fixed_leaf, plinth, axle, keeper)
    steps = round(90 / scenario["pasoAngularGrados"])
    max_volume = 0.0
    for i in range(steps + 1):
        deg = i * scenario["pasoAngularGrados"]
        for j, part in enumerate(moving):
            placed = giro(part, deg, scenario["giro"]["pivote"])
            for k, fixed in enumerate(stationary):
                vol = sin_solape(f"barrido pieza{j} fija{k} a {deg:.1f}°", placed, fixed, tol)
                max_volume = max(max_volume, vol)
    print(f"barrido: {steps + 1} posiciones, 0..90° cada {scenario['pasoAngularGrados']}°; "
          f"intersección máxima {max_volume:.9g} mm³")

    # Los dos apoyos fijos coinciden con el origen real de la API; confirma holguras de asiento.
    assert [r["x"] for r in api["base"]["resaltes"]] == scenario["asientoFijo"]["centrosX"]
    assert api["base"]["resaltes"][0]["d"] < scenario["asientoFijo"]["diametroAlojamiento"]
    assert stud["d"] < scenario["asientoMovil"]["diametroAlojamiento"]
    print("alineación API/escenario: centros fijos, alojamientos y resalte móvil coherentes")


if __name__ == "__main__":
    main()
