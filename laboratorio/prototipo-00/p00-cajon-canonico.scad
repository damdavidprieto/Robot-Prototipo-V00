// P00-CAJON canonico. mm. Taladros pasantes conceptuales.
ancho=240;
fondo=180;
alto=70;
grosor=4;
pestaña=20;
taladros=[];
$fn=48;
difference(){
  union(){
    cube([ancho,fondo,grosor]);
    translate([0,0,grosor]) cube([grosor,fondo,alto-grosor]);
    translate([ancho-grosor,0,grosor]) cube([grosor,fondo,alto-grosor]);
    translate([0,fondo-grosor,grosor]) cube([ancho,grosor,alto-grosor]);
    translate([0,0,grosor]) cube([ancho,grosor,alto-grosor]);
    if(pestaña>0){
      translate([-pestaña,fondo-grosor,alto-grosor-8]) cube([pestaña,grosor,grosor+8]);
      translate([ancho,fondo-grosor,alto-grosor-8]) cube([pestaña,grosor,grosor+8]);
    }
  }
  for(h=taladros) translate([h[0],h[1],-1]) cylinder(h=alto+2,d=h[2]);
}
