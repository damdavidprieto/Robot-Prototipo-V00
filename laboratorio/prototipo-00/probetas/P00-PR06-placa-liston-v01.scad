// P00-PR06 V0.1 · estudio de enrase de placa sobre listón · mm · ANTECEDENTE sin ensayo físico.
// Referencia de trabajo M3: dimensiones orientativas, no ficha comercial.
// Sin receptor en el listón: definirlo cuando se seleccione el tornillo y material.
$fn=96;
vista_separada=true;
longitud=60;
seccion_y=20;
seccion_z=20;
espesor_placa=5;
diametro_paso=3.4;
diametro_avellanado=6.5;
profundidad_avellanado=1.55;
separacion=vista_separada?12:0;
assert(longitud>=35 && seccion_y>=10 && seccion_z>=10);
assert(diametro_avellanado>diametro_paso && profundidad_avellanado>0 && profundidad_avellanado<espesor_placa);

// Listón liso: el receptor para la fijación queda pendiente.
color("slategray") cube([longitud,seccion_y,seccion_z]);
// Placa apoyada sobre el listón; taladros y conos se orientan hacia su cara exterior.
color("seagreen") translate([0,0,seccion_z+separacion]) difference(){
  cube([longitud,seccion_y,espesor_placa]);
  for(x=[15,longitud-15]){
    translate([x,seccion_y/2,-0.1]) cylinder(h=espesor_placa+0.2,d=diametro_paso);
    translate([x,seccion_y/2,espesor_placa-profundidad_avellanado])
      cylinder(h=profundidad_avellanado+0.01,d1=diametro_paso,d2=diametro_avellanado);
  }
}
