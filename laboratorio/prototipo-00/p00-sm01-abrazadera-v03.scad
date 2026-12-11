// P00-SM01 abrazadera V0.3 para cuna V0.7, mm. Estudio sin validar.
$fn=96;
largo=24; ancho=52; asiento_d=37.4; espesor_arco=4;
pie_alto=4; extension_pie=4; cierre_y=1.5; cierre_d=3.4;
r=asiento_d/2; centro_y=ancho/2;
assert(largo>cierre_d && cierre_y+extension_pie>cierre_d/2 && centro_y>r);
assert(espesor_arco>0 && pie_alto>0 && extension_pie>=0);
assert(cierre_y+extension_pie-cierre_d/2>0 && centro_y-r-cierre_y-cierre_d/2>0);
difference() {
  union() {
    // Semianillo superior, abierto por la cara inferior, y pies integrados.
    intersection() {
      difference() {
        translate([0,centro_y,0]) rotate([0,90,0]) cylinder(h=largo,r=r+espesor_arco);
        translate([-0.02,centro_y,0]) rotate([0,90,0]) cylinder(h=largo+0.04,r=r);
      }
      translate([0,0,0]) cube([largo,ancho,r+espesor_arco]);
    }
    translate([0,-extension_pie,0]) cube([largo,centro_y-r+extension_pie,pie_alto]);
    translate([0,centro_y+r,0]) cube([largo,centro_y-r+extension_pie,pie_alto]);
  }
  for (y=[cierre_y,ancho-cierre_y])
    translate([largo/2,y,-0.02]) cylinder(h=r+espesor_arco+0.04,d=cierre_d);
}
