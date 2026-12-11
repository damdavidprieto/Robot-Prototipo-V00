// Traducción paramétrica de referencia del robot modular V00 para OpenSCAD.
// Reproduce los volúmenes principales y la pose de los controles; no es un CAD de cada componente comercial.
base=400; rueda_d=250; rueda_ancho=50; banda=2; chasis_y=97; plataforma_y=273;
angulo1=90; apertura=0; codo=0; separacion=0; retranqueo=30; giro_columna=0; extraer_cassette=0; separar_traccion=0; paneles=true;
$fn=48; eje=rueda_d/2+banda;
module perfil2020(largo){cube([20,largo,20],center=true);}
module cilindro_eje(d,l,x,y,z){translate([x,y,z]) rotate([90,0,0]) cylinder(d=d,h=l,center=true);}
module rueda(z){
  difference(){translate([115,127,z]) rotate([90,0,0]) cylinder(d=rueda_d,h=rueda_ancho,center=true);
    translate([115,127,z]) rotate([90,0,0]) cylinder(d=100,h=rueda_ancho+1,center=true);}
  difference(){translate([115,127,z]) rotate([90,0,0]) cylinder(d=rueda_d+2*banda,h=rueda_ancho,center=true);
    translate([115,127,z]) rotate([90,0,0]) cylinder(d=rueda_d,h=rueda_ancho+1,center=true);}
}
module base_robot(){
  color("slategray") difference(){translate([-base/2,chasis_y,-base/2]) cube([base,4,base]);
    translate([-38,chasis_y-1,-38]) cylinder(d=76,h=6);}
  if(paneles) color("lightgray") translate([-base/2,platforma_y,-base/2]) cube([base,6,base]);
  for(x=[-190,190]) for(z=[-190,190]) color("dimgray") translate([x,chasis_y+15,z]) cube([20,20,platforma_y-chasis_y-15]);
  color("teal") translate([-91,chasis_y+8,-87+extraer_cassette/2]) cube([182,80,174]);
  if(paneles) for(s=[-1,1]) color("silver") translate([-197,chasis_y+4,s*197]) cube([394,platforma_y-chasis_y-4,3]);
  for(s=[-1,1]) rueda(s*266+s*separar_traccion/2);
}
module brazo(s){
  yaw=giro_columna;
  translate([s*(retranqueo+separacion/2),platforma_y+12,0]) rotate([0,apertura*s,yaw]){
    translate([0,32,0]) rotate([0,apertura*s,angulo1*s]){
      color("steelblue") translate([0,75,0]) perfil2020(150);
      color("orange") translate([0,8,0]) cube([44,36,44],center=true);
      translate([0,150,0]) rotate([0,0,-codo*s]){
        color("slategray") translate([0,50,0]) perfil2020(100);
        color("mediumpurple") translate([0,95,0]) cube([34,30,30],center=true);
        color("turquoise") for(k=[-1,1]) translate([k*8,116,0]) cube([2,38,10],center=true);
      }
    }
  }
}
assert(base>0 && rueda_d>0 && rueda_ancho>0 && retranqueo>=20 && retranqueo<=45);
assert(angulo1>=-45 && angulo1<=90 && apertura>=-20 && apertura<=45 && codo>=0 && codo<=90);
assert(giro_columna>=-90 && giro_columna<=90 && separacion>=0 && separacion<=100);
union(){ base_robot(); brazo(-1); brazo(1); }
