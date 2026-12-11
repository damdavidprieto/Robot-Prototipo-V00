// C00-LAT: placa lateral continua y tornillería ilustrativa. mm.
ancho=240; espesor=5; alto=90; lado="izquierda";
separacion=0; ver_tornillos=true;
paso=3.4; diametro_asiento=5.5; profundidad_asiento=(diametro_asiento-paso)/2;
$fn=48; epsilon=0.02;
assert(ancho>0 && espesor>0 && alto>0 && separacion>=0 && separacion<=100);
assert(lado=="izquierda" || lado=="derecha");
module lateral(){
  difference(){ cube([ancho,espesor,alto]);
    for(x=[30,90,150,210]) for(z=[10,80]){
      translate([x,-epsilon,z]) rotate([-90,0,0]) cylinder(h=espesor+2*epsilon,d=paso);
      translate([x,-epsilon,z]) rotate([-90,0,0]) cylinder(h=profundidad_asiento+epsilon,d1=diametro_asiento,d2=paso);
    }
  }
}
translate([lado=="derecha"?separacion:0,0,0]) lateral();
if(ver_tornillos) for(x=[30,90,150,210]) for(z=[10,80])
  translate([x,espesor+6,z]) rotate([90,0,0]) cylinder(h=12,d=3,$fn=24);
