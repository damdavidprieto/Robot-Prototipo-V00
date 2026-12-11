// P00-SM01 V0.4: cuna y orejetas redondeadas integradas; mm.
// Dimensiones de estudio, no verificadas para fabricación.
$fn=96;
largo=24; ancho=52; alto=20; motor_d=37; juego_d=0.4;
orejeta_salida=12; orejeta_espesor=5; agujero_d=4; borde_min=2;
radio_esquina=4; solape=0.2;
assert(largo>0 && ancho>motor_d+juego_d && alto>(motor_d+juego_d)/2);
assert(orejeta_espesor>0 && orejeta_espesor<=alto && agujero_d>0);
assert(radio_esquina>0 && radio_esquina<=min(largo,orejeta_salida)/2);
assert(orejeta_salida>=agujero_d+2*borde_min && largo>=agujero_d+2*borde_min);
module orejeta(y) {
  // El solape garantiza una unión volumétrica con el cuerpo de la cuna.
  hull() for (x=[radio_esquina,largo-radio_esquina], dy=[radio_esquina,orejeta_salida-radio_esquina])
    translate([x,y+dy,0]) cylinder(r=radio_esquina,h=orejeta_espesor);
}
difference() {
  union() {
    difference() {
      cube([largo,ancho,alto]);
      translate([-0.02,ancho/2,alto]) rotate([0,90,0])
        cylinder(h=largo+0.04,d=motor_d+juego_d);
    }
    orejeta(-orejeta_salida+solape);
    orejeta(ancho-solape);
  }
  for (y=[-orejeta_salida/2+solape,ancho+orejeta_salida/2-solape])
    translate([largo/2,y,-0.02]) cylinder(h=orejeta_espesor+0.04,d=agujero_d);
}
