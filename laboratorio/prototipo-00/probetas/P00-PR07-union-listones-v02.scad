// P00-PR07 V0.2 · extremo listón/montante del esqueleto · mm · PROPUESTA sin ensayo físico
// El tornillo entraría desde la cara exterior del montante hacia un piloto ciego del listón.
// Reproduce el sentido y los huecos nominales de geometria-caja-bastidor.js; no selecciona tornillo ni material.
// BN 2041 Ø3 × 20 es solo candidato documental condicionado al alojamiento: no inferir rosca útil o agarre.
$fn=96;
vista="separadas";                 // [separadas,montada]
seccion=20;
largo_montante=40;
largo_liston=40;
altura_liston=10;
eje_z=altura_liston+6;           // desplazamiento nominal de los listones X del esqueleto
diametro_paso=3.4;
diametro_alojamiento=6;
profundidad_alojamiento=10;      // caja cilíndrica de estudio, no avellanado cónico
piloto=2.5;
profundidad_piloto=14;
separacion=vista=="separadas"?12:0;
epsilon=0.02;
// Referencia A1: 256 mm nominales menos 5 mm de reserva por lado; la diagonal es candidata.
zona_xy_referencia=256-2*5;

assert(vista=="separadas" || vista=="montada");
assert(seccion==20 && largo_montante>=seccion);
assert(altura_liston>=0 && altura_liston+seccion<=largo_montante);
assert(eje_z-altura_liston>=diametro_alojamiento/2+2);
assert(diametro_alojamiento>diametro_paso && diametro_paso>piloto && piloto>0);
assert(profundidad_alojamiento>0 && profundidad_alojamiento<seccion);
assert(profundidad_piloto>0 && profundidad_piloto<=largo_liston-4);
assert(((largo_montante<=zona_xy_referencia && seccion<=zona_xy_referencia) || (largo_montante+seccion)/sqrt(2)<=zona_xy_referencia) &&
       ((largo_liston<=zona_xy_referencia && seccion<=zona_xy_referencia) || (largo_liston+seccion)/sqrt(2)<=zona_xy_referencia));

// Montante continuo: paso axial y alojamiento de cabeza en la cara X mínima.
color("slategray") difference(){
  cube([seccion,seccion,largo_montante]);
  translate([-epsilon,seccion/2,eje_z]) rotate([0,90,0])
    cylinder(h=seccion+2*epsilon,d=diametro_paso);
  translate([-epsilon,seccion/2,eje_z]) rotate([0,90,0])
    cylinder(h=profundidad_alojamiento+epsilon,d=diametro_alojamiento);
}

// Listón a tope: piloto ciego desde el extremo que mira al montante.
color("steelblue") translate([seccion+separacion,0,altura_liston]) difference(){
  cube([largo_liston,seccion,seccion]);
  translate([-epsilon,seccion/2,eje_z-altura_liston]) rotate([0,90,0])
    cylinder(h=profundidad_piloto+epsilon,d=piloto);
}
