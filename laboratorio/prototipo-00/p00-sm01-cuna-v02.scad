// P00-SM01 V0.2: únicamente la cuna conceptual; mm. Sin fijación definida.
$fn=96;
largo=24; ancho=52; alto=20; motor_d=37; juego_d=0.4;
assert(largo>0 && ancho>motor_d+juego_d && alto>(motor_d+juego_d)/2);
difference() {
  cube([largo,ancho,alto]);
  translate([-0.02,ancho/2,alto]) rotate([0,90,0])
    cylinder(h=largo+0.04,d=motor_d+juego_d);
}
