// Pasador de estudio P00-B01 · mm · verificar ajuste antes de fabricar.
diametro=3; longitud=26; $fn=48;
assert(diametro>0 && longitud>0);
rotate([0,90,0]) cylinder(d=diametro,h=longitud,center=true);
