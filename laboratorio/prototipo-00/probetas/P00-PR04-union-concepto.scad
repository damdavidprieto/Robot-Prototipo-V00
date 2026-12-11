// P00-PR04 V0.1 · unión de lengüeta, canal y tornillo, estudio geométrico · mm · ANTECEDENTE sin ensayo físico; no validado para fabricación.
// Los diámetros y el asiento son marcadores ilustrativos, no una selección de tornillo.
// "separadas": dos sólidos sobre la cama; "montada": comprobar el encaje en pantalla.
vista = "separadas"; // [separadas, montada]
largo = 50; ancho = 30; espesor = 6;
avance = 10; ancho_lengua = 16; alto_lengua = 3;
holgura_lateral_total = 0.4; holgura_vertical = 0.2;
diametro_paso = 3.5; diametro_piloto = 2.4;
diametro_asiento = 6; profundidad_asiento = 1.5;
profundidad_piloto = 2.2; separacion = 12;
$fn = 64;
epsilon = 0.02;

assert(vista == "separadas" || vista == "montada");
assert(largo > avance && avance > 0 && ancho_lengua > 0 && alto_lengua > 0);
assert(espesor > alto_lengua + holgura_vertical && ancho > ancho_lengua + holgura_lateral_total);
assert(holgura_lateral_total >= 0 && holgura_vertical >= 0 && separacion > 0);
assert(diametro_paso > 0 && diametro_piloto > 0 && diametro_asiento > diametro_paso);
assert(profundidad_asiento > 0 && profundidad_asiento < alto_lengua);
assert(profundidad_piloto > 0 && profundidad_piloto < espesor - alto_lengua - holgura_vertical);
assert(avance > diametro_asiento && ancho_lengua > diametro_asiento);

// Lengüeta en la mitad superior; tornillo perpendicular a la superficie.
module pieza_lengua() {
  difference() {
    union() {
      cube([largo, ancho, espesor]);
      translate([largo, (ancho-ancho_lengua)/2, espesor-alto_lengua])
        cube([avance, ancho_lengua, alto_lengua]);
    }
    translate([largo+avance/2, ancho/2, espesor-alto_lengua-epsilon])
      cylinder(h=alto_lengua+2*epsilon, d=diametro_paso);
    translate([largo+avance/2, ancho/2, espesor-profundidad_asiento])
      cylinder(h=profundidad_asiento+epsilon, d1=diametro_paso, d2=diametro_asiento);
  }
}

// Canal abierto por el borde. El fondo es la zona receptora del piloto ciego.
module pieza_receptora() {
  difference() {
    cube([largo, ancho, espesor]);
    translate([-epsilon, (ancho-ancho_lengua-holgura_lateral_total)/2,
               espesor-alto_lengua-holgura_vertical])
      cube([avance+epsilon, ancho_lengua+holgura_lateral_total,
            alto_lengua+holgura_vertical+epsilon]);
    translate([avance/2, ancho/2, espesor-alto_lengua-holgura_vertical-profundidad_piloto])
      cylinder(h=profundidad_piloto+epsilon, d=diametro_piloto);
  }
}

pieza_lengua();
if (vista == "montada")
  translate([largo, 0, 0]) pieza_receptora();
else
  translate([0, ancho+separacion, 0]) pieza_receptora();
