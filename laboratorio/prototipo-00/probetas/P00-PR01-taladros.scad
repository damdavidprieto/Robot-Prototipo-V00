// P00-PR01 V0.1 · agujeros de referencia · mm · PROPUESTA sin ensayo físico. Estudio dimensional, no piloto seleccionado.
$fn=80;
ancho=70; fondo=25; espesor=5;
diametros=[2.5,3,3.5,4,4.5];
assert(ancho>=60 && fondo>=20 && espesor>0);
difference(){cube([ancho,fondo,espesor]); for(i=[0:len(diametros)-1]) translate([10+i*12,fondo/2,-1]) cylinder(h=espesor+2,d=diametros[i]);}
