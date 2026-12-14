// Estudio de dos placas con bisagra integrada para pasador separado, en mm.
// Selecciona "horquilla", "nudillo" o "montaje" antes de exportar.
// No es compatible con las hojas P00-B01/B02. Probar pasador y material.
pieza = "montaje"; // [montaje, horquilla, nudillo]
ancho = 120;
fondo = 80;
espesor = 5;
centro = 60;
angulo = 0; // 0: placas extendidas; 90: una placa perpendicular
comprobar_colision = false;

$fn = 96;
diametro_paso = 3.2; // Pasador nominal de 3 mm; probar ajuste impreso.
avance = 8;
eje_y = -avance/2;
radio_nudillo = 3.5;
eje_z = radio_nudillo;
holgura = 0.2;
segmentos_fijos = [[-10.75,-5.25],[5.25,10.75]];
segmentos_moviles = [[-3.75,3.75]];

assert(pieza == "montaje" || pieza == "horquilla" || pieza == "nudillo", "Pieza no válida.");
assert(ancho > 22 && fondo > 0 && espesor == 5, "El estudio requiere una placa de 5 mm de espesor y más de 22 mm de ancho.");
assert(centro > 10.95 && centro < ancho-10.95, "El centro deja la bisagra o su reserva fuera de la placa.");
assert(angulo >= 0 && angulo <= 90, "El ángulo debe estar entre 0 y 90 grados.");

module cilindro_axial(s,radio) {
  translate([centro+s[0],eje_y,eje_z])
    rotate([0,90,0]) cylinder(h=s[1]-s[0],r=radio);
}
module placa_con_bisagra(segmentos,opuestos) {
  difference() {
    union() {
      cube([ancho,fondo,espesor]);
      for (s=segmentos) {
        cilindro_axial(s,radio_nudillo);
        translate([centro+s[0],eje_y,2])
          cube([s[1]-s[0],-eje_y+0.2,3]);
      }
    }
    for (s=segmentos)
      cilindro_axial([s[0]-0.02,s[1]+0.02],diametro_paso/2);
    for (s=opuestos)
      cilindro_axial([s[0]-holgura,s[1]+holgura],4.8);
  }
}

module placa_movil() {
    translate([0,eje_y,eje_z]) rotate([angulo,0,0]) translate([0,-eje_y,-eje_z])
      translate([2*centro,-avance,0]) rotate([0,0,180])
        placa_con_bisagra(segmentos_moviles,segmentos_fijos);
}
if (comprobar_colision)
  intersection() { placa_con_bisagra(segmentos_fijos,segmentos_moviles); placa_movil(); }
else if (pieza == "horquilla") placa_con_bisagra(segmentos_fijos,segmentos_moviles);
else if (pieza == "nudillo") placa_con_bisagra(segmentos_moviles,segmentos_fijos);
else {
  color("lightblue") placa_con_bisagra(segmentos_fijos,segmentos_moviles);
  color("orange") placa_movil();
}
