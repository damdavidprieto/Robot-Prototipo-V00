// P00-SM01 V0.3: cuna V0.2 con orejetas de estudio; dimensiones en mm.
// Valores iniciales hipotéticos: comprobar motor, placa, tornillería y cargas.
$fn=96;
largo=24; ancho=52; alto=20; motor_d=37; juego_d=0.4;
orejeta_salida=12; orejeta_espesor=5; agujero_d=4; borde_min=2;
assert(largo>0 && ancho>motor_d+juego_d && alto>(motor_d+juego_d)/2);
assert(orejeta_espesor>0 && orejeta_espesor<=alto && agujero_d>0);
assert(orejeta_salida>=agujero_d+2*borde_min && largo>=agujero_d+2*borde_min);
difference() {
  union() {
    difference() {
      cube([largo,ancho,alto]);
      translate([-0.02,ancho/2,alto]) rotate([0,90,0])
        cylinder(h=largo+0.04,d=motor_d+juego_d);
    }
    translate([0,-orejeta_salida,0]) cube([largo,orejeta_salida,orejeta_espesor]);
    translate([0,ancho,0]) cube([largo,orejeta_salida,orejeta_espesor]);
  }
  for (y=[-orejeta_salida/2,ancho+orejeta_salida/2])
    translate([largo/2,y,-0.02]) cylinder(h=orejeta_espesor+0.04,d=agujero_d);
}
