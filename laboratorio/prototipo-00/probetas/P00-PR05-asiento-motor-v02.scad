// P00-PR05 V0.2 · serie de juegos del asiento de reductora · mm · PROPUESTA sin ensayo físico
// Tres secciones idénticas a V0.1 (se conserva) que solo varían el juego diametral del asiento.
// Diámetro nominal 37 mm: valor histórico del visor V00, no medido en el ejemplar; medir el motor antes de ensayar.
// Marcar cada sección al imprimir. No incluye correas, ranuras ni carga de servicio.
$fn=96;
largo=12; ancho=48; alto=25; diametro_nominal=37; piso_min=4;
juegos=[0.2,0.4,0.6];
hueco=10;
assert(len(juegos)>=2);
for(j=juegos) assert(j>0 && ancho>diametro_nominal+j && alto-(diametro_nominal+j)/2>=piso_min);

for(i=[0:len(juegos)-1]) translate([0,i*(ancho+hueco),0])
  difference(){
    cube([largo,ancho,alto]);
    translate([-1,ancho/2,alto]) rotate([0,90,0]) cylinder(h=largo+2,d=diametro_nominal+juegos[i]);
  }
