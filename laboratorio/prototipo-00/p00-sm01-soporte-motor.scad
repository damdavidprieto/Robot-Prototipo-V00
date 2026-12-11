// P00-SM01 V0.1: soporte conceptual GM37, mm. Ninguna interfaz está validada.
// La ranura admite una correa comercial: no se modela ni selecciona fijación.
$fn=96;
base_x=60; base_y=60; base_z=5; silla_x=24; silla_y=52;
motor_d=37; juego_d=0.4; eje_z=25;
paso_x=40; paso_y=40; agujero=5.5;
ranura_l=4; ranura_an=8;
assert(base_x>=silla_x && base_y>=silla_y && base_z>0);
assert(eje_z-(motor_d+juego_d)/2>=base_z);
assert(paso_x+agujero<base_x && paso_y+agujero<base_y);
assert(ranura_an>0 && ranura_l>0 && 2+ranura_l<base_y/2);
difference(){
 union(){cube([base_x,base_y,base_z]);translate([(base_x-silla_x)/2,(base_y-silla_y)/2,base_z])cube([silla_x,silla_y,eje_z-base_z]);}
 translate([(base_x-silla_x)/2-1,base_y/2,eje_z])rotate([0,90,0])cylinder(h=silla_x+2,d=motor_d+juego_d);
 for(x=[(base_x-paso_x)/2,(base_x+paso_x)/2])for(y=[(base_y-paso_y)/2,(base_y+paso_y)/2])translate([x,y,-1])cylinder(h=base_z+2,d=agujero);
 for(x=[base_x/2-silla_x/4,base_x/2+silla_x/4]) for(y=[2,base_y-2-ranura_l]) translate([x-ranura_an/2,y,-1])cube([ranura_an,ranura_l,base_z+2]);
}

