// P00-PR05 V0.1 · muestra del asiento cilíndrico · mm · PROPUESTA sin ensayo físico; no es soporte de servicio.
$fn=96;
largo=12; ancho=48; alto=25; diametro=37; juego=0.4; piso_min=4;
assert(largo>0 && ancho>diametro+juego && alto-(diametro+juego)/2>=piso_min);
difference(){cube([largo,ancho,alto]);translate([-1,ancho/2,alto])rotate([0,90,0])cylinder(h=largo+2,d=diametro+juego);}
