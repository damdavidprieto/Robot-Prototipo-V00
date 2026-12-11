// P00-PR07 V0.1 · unión permanente de dos listones, cabeza oculta · mm · PROPUESTA sin ensayo físico
// Un montante vertical apoya a tope sobre un listón horizontal. El tornillo entra por la cara EXTERIOR
// del horizontal (que después cubre una placa) y termina en un piloto ciego en el extremo del montante.
// Las caras interiores quedan lisas: el paso queda tapado por el extremo del montante.
// Tornillo, longitud, material y diámetro del piloto sin seleccionar (el valor es una hipótesis de exploración).
// Repetir la muestra cambiando `piloto` para comparar; no inferir agarre ni resistencia de la geometría.
$fn=96;
vista="separadas"; // [separadas,montada]
seccion=20;
largo_horizontal=60;
largo_montante=40;
posicion_x=10;                   // eje del tornillo en el horizontal y en el montante
diametro_paso=3.4;
diametro_avellanado=6.5;         // cono de 90°, contrastar con la cabeza real
profundidad_avellanado=(diametro_avellanado-diametro_paso)/2;
piloto=2.5;
profundidad_piloto=14;
separacion=vista=="separadas"?12:0;
epsilon=0.02;
assert(vista=="separadas" || vista=="montada");
assert(posicion_x>=seccion/2 && posicion_x<=largo_horizontal-seccion/2);   // el montante cabe sobre el horizontal
assert(seccion>=diametro_avellanado+4);
assert(piloto>0 && piloto<diametro_paso);
assert(profundidad_piloto>0 && profundidad_piloto<=largo_montante-4);
assert(profundidad_avellanado<seccion/2);

// Listón horizontal; cara exterior en Z=0 con el avellanado.
color("slategray") difference(){
  cube([largo_horizontal,seccion,seccion]);
  translate([posicion_x,seccion/2,-epsilon]) cylinder(h=seccion+2*epsilon,d=diametro_paso);
  translate([posicion_x,seccion/2,-epsilon])
    cylinder(h=profundidad_avellanado+epsilon,d1=diametro_avellanado,d2=diametro_paso);
}
// Montante: piloto ciego en su extremo inferior.
color("steelblue") translate([posicion_x-seccion/2,0,seccion+separacion]) difference(){
  cube([seccion,seccion,largo_montante]);
  translate([seccion/2,seccion/2,-epsilon]) cylinder(h=profundidad_piloto+epsilon,d=piloto);
}
