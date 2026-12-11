// P00-PR08 V0.1 · empalme longitudinal L-E1 de listón · mm · PROPUESTA sin ensayo físico
// Cupón del esqueleto de la caja: lengüeta/alojamiento 10 × 10 × 12 mm en sección 20 × 20.
// Los huecos son hipótesis geométricas, no selección de tornillo, piloto ni material.
// PR07 estudia otra unión (a tope listón/montante); no usarla como validación de este empalme.
$fn=96;
vista="separadas";                 // [separadas,montada]
cara_exterior="min";              // [min,max] · invertir para el otro lado de la caja
largo_macho=40;
largo_hembra=40;
seccion=20;
solape=12;
lengueta=10;
holgura_nominal=0.4;
centro_solape=6;
diametro_paso=3.4;
diametro_cabeza=6.5;
profundidad_asiento=(diametro_cabeza-diametro_paso)/2; // cono 90° de estudio
piloto=2.5;
profundidad_piloto=6;
separacion=vista=="separadas"?16:0;
epsilon=0.02;
pared=(seccion-lengueta-holgura_nominal)/2;
desde_min=cara_exterior=="min";
// Referencia A1: 256 mm nominales menos 5 mm de reserva por lado; la diagonal es candidata.
zona_xy_referencia=256-2*5;

assert(vista=="separadas" || vista=="montada");
assert(cara_exterior=="min" || cara_exterior=="max");
assert(((largo_macho+solape<=zona_xy_referencia && seccion<=zona_xy_referencia) ||
        (largo_macho+solape+seccion)/sqrt(2)<=zona_xy_referencia) &&
       ((largo_hembra<=zona_xy_referencia && seccion<=zona_xy_referencia) ||
        (largo_hembra+seccion)/sqrt(2)<=zona_xy_referencia));
assert(lengueta>0 && solape>0 && pared>0);
assert(centro_solape>diametro_cabeza/2 && centro_solape+diametro_cabeza/2<solape);
assert(diametro_paso>piloto && piloto>0);
assert(profundidad_asiento>0 && profundidad_asiento<pared);
assert(profundidad_piloto>0 && profundidad_piloto<lengueta);

// Macho: piloto ciego transversal abierto en la cara de la lengüeta.
color("steelblue") difference(){
  union(){
    cube([largo_macho,seccion,seccion]);
    translate([largo_macho,(seccion-lengueta)/2,(seccion-lengueta)/2])
      cube([solape,lengueta,lengueta]);
  }
  if(desde_min)
    translate([largo_macho+centro_solape,(seccion-lengueta)/2-epsilon,seccion/2])
      rotate([-90,0,0]) cylinder(h=profundidad_piloto+epsilon,d=piloto);
  else
    translate([largo_macho+centro_solape,(seccion+lengueta)/2+epsilon,seccion/2])
      rotate([90,0,0]) cylinder(h=profundidad_piloto+epsilon,d=piloto);
}

// Hembra: alojamiento longitudinal, paso a través de su pared y asiento en la cara exterior.
color("slategray") translate([largo_macho+separacion,0,0]) difference(){
  cube([largo_hembra,seccion,seccion]);
  translate([-epsilon,pared,pared])
    cube([solape+epsilon,lengueta+holgura_nominal,lengueta+holgura_nominal]);
  if(desde_min){
    translate([centro_solape,-epsilon,seccion/2]) rotate([-90,0,0])
      cylinder(h=pared+2*epsilon,d=diametro_paso);
    translate([centro_solape,-epsilon,seccion/2]) rotate([-90,0,0])
      cylinder(h=profundidad_asiento+epsilon,d1=diametro_cabeza,d2=diametro_paso);
  }else{
    translate([centro_solape,seccion+epsilon,seccion/2]) rotate([90,0,0])
      cylinder(h=pared+2*epsilon,d=diametro_paso);
    translate([centro_solape,seccion+epsilon,seccion/2]) rotate([90,0,0])
      cylinder(h=profundidad_asiento+epsilon,d1=diametro_cabeza,d2=diametro_paso);
  }
}
