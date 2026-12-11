// Envolvente del motor NFP según el visor histórico V00; no es un CAD del fabricante. mm.
encoder_d=32; encoder_l=8; motor_d=37; motor_l=57; reductora_d=37; reductora_l=24; eje_d=6; eje_l=12;
$fn=64;
assert(encoder_d>0 && encoder_l>0 && motor_d>0 && motor_l>0 && reductora_d>0 && reductora_l>0 && eje_d>0 && eje_l>0);
color("slategray") translate([0,0,0]) rotate([0,90,0]) cylinder(d=encoder_d,h=encoder_l);
color("lightgray") translate([encoder_l,0,0]) rotate([0,90,0]) cylinder(d=motor_d,h=motor_l);
color("steelblue") translate([encoder_l+motor_l,0,0]) rotate([0,90,0]) cylinder(d=reductora_d,h=reductora_l);
color("indianred") translate([encoder_l+motor_l+reductora_l,0,0]) rotate([0,90,0]) cylinder(d=eje_d,h=eje_l);
