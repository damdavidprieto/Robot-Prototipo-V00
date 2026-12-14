// P00-E escuadra parametrica; mm.
ancho=40;
ala_suelo=40;
ala_pared=40;
espesor=5;
separacion=20;
distancia_interior=20;
diametro_paso=5.5;
tipo_agujero="pasante";
$fn=64;
difference(){
  union(){
    cube([ancho,ala_suelo,espesor]);
    cube([ancho,espesor,ala_pared]);
  }
  for(x=[ancho/2-separacion/2,ancho/2+separacion/2]){
    translate([x,espesor+distancia_interior,-1])
      cylinder(h=espesor+2,d=diametro_paso);
    translate([x,-1,espesor+distancia_interior])
      rotate([-90,0,0]) cylinder(h=espesor+2,d=diametro_paso);
  }
}
