// P00-SM01 V0.7: cuna y orejetas redondeadas integradas; mm.
// Dimensiones de estudio, no verificadas para fabricación.
$fn=96;
largo=24; ancho=52; alto=20; motor_d=37; juego_d=0.4;
orejeta_salida=12; orejeta_espesor=5; agujero_d=4; borde_min=2;
radio_esquina=4; solape=0.2;
// Pasos de abrazadera: tornillo M3 y tuerca hexagonal, dimensiones de estudio.
cierre_d=3.2; cierre_y=1.5; tuerca_entre_caras=5.5; tuerca_profundidad=3;
assert(largo>0 && ancho>motor_d+juego_d && alto>(motor_d+juego_d)/2);
assert(orejeta_espesor>0 && orejeta_espesor<=alto && agujero_d>0);
assert(radio_esquina>0 && radio_esquina<=min(largo,orejeta_salida)/2);
assert(orejeta_salida>=agujero_d+2*borde_min && largo>=agujero_d+2*borde_min);
module orejeta(exterior_izquierda=true) {
  // Borde de unión recto y extremos exteriores redondeados.
  borde=exterior_izquierda ? solape : ancho-solape;
  centro_exterior=exterior_izquierda ? -orejeta_salida+solape+radio_esquina : ancho+orejeta_salida-solape-radio_esquina;
  hull() {
    translate([0,borde-(exterior_izquierda ? 0 : 0.01),0]) cube([largo,0.01,orejeta_espesor]);
    for (x=[radio_esquina,largo-radio_esquina])
      translate([x,centro_exterior,0]) cylinder(r=radio_esquina,h=orejeta_espesor);
  }
}
difference() {
  union() {
    difference() {
      cube([largo,ancho,alto]);
      translate([-0.02,ancho/2,alto]) rotate([0,90,0])
        cylinder(h=largo+0.04,d=motor_d+juego_d);
    }
    // Refuerzos para los agujeros de cierre desplazados hacia fuera.
    translate([(largo-12)/2,-3.5,0]) cube([12,3.7,alto]);
    translate([(largo-12)/2,ancho-0.2,0]) cube([12,3.7,alto]);
    orejeta(true);
    orejeta(false);
  }
  for (y=[cierre_y,ancho-cierre_y]) {
    translate([largo/2,y,-0.02]) cylinder(h=alto+0.04,d=cierre_d);
    // Hexágono para tuerca: la cuna debe estar desmontada de la placa para acceder.
    translate([largo/2,y,-0.02]) cylinder(h=tuerca_profundidad+0.02,d=tuerca_entre_caras/cos(30),$fn=6);
  }
  for (y=[-orejeta_salida/2+solape,ancho+orejeta_salida/2-solape])
    translate([largo/2,y,-0.02]) cylinder(h=orejeta_espesor+0.04,d=agujero_d);
}
