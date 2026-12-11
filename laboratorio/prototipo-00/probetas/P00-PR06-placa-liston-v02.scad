// P00-PR06 V0.2 · placa desmontable sobre listón, serie de pilotos · mm · PROPUESTA sin ensayo físico
// Sustituye en estudio a V0.1 (se conserva). Añade receptores ciegos en el listón.
// Pilotos (hipótesis de exploración): contrastar con la ficha del tornillo elegido; no es un dato de fabricante.
// Tornillo, longitud y material sin seleccionar: la profundidad del piloto es un parámetro, no una longitud de rosca validada.
$fn=96;
vista="separadas"; // [separadas,montada]
longitud=90;
seccion_y=20;
seccion_z=20;
espesor_placa=5;
posiciones=[15,45,75];
pilotos=[2.3,2.5,2.7];          // un diámetro por posición; marcar cada estación al imprimir
profundidad_piloto=12;
diametro_paso=3.4;
diametro_avellanado=6.5;         // cono de 90° como V0.1; contrastar con la cabeza real
profundidad_avellanado=(diametro_avellanado-diametro_paso)/2;
separacion=vista=="separadas"?12:0;
epsilon=0.02;
assert(vista=="separadas" || vista=="montada");
assert(len(posiciones)==len(pilotos));
assert(profundidad_piloto>0 && profundidad_piloto<=seccion_z-4);   // deja al menos 4 mm de fondo
assert(diametro_avellanado>diametro_paso && profundidad_avellanado<espesor_placa);
assert(posiciones[0]-diametro_avellanado/2>=2 && posiciones[len(posiciones)-1]+diametro_avellanado/2<=longitud-2);
assert(seccion_y>=diametro_avellanado+4);
for(i=[0:len(pilotos)-1]){
  assert(pilotos[i]>0 && pilotos[i]<diametro_paso);
  if(i>0) assert(posiciones[i]-posiciones[i-1]>=diametro_avellanado+2);
}

// Listón con receptores ciegos desde la cara superior (la que apoya la placa).
color("slategray") difference(){
  cube([longitud,seccion_y,seccion_z]);
  for(i=[0:len(pilotos)-1])
    translate([posiciones[i],seccion_y/2,seccion_z-profundidad_piloto])
      cylinder(h=profundidad_piloto+epsilon,d=pilotos[i]);
}
// Placa: pasos y avellanado hacia su cara exterior (superior).
color("seagreen") translate([0,0,seccion_z+separacion]) difference(){
  cube([longitud,seccion_y,espesor_placa]);
  for(x=posiciones){
    translate([x,seccion_y/2,-epsilon]) cylinder(h=espesor_placa+2*epsilon,d=diametro_paso);
    translate([x,seccion_y/2,espesor_placa-profundidad_avellanado])
      cylinder(h=profundidad_avellanado+epsilon,d1=diametro_paso,d2=diametro_avellanado);
  }
}
