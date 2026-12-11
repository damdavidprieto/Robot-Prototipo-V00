// Listón P00: fuente geométrica OpenSCAD canónica. Unidades mm.
// Cada cortador es [x,y,z,eje,d,profundidad,diamAsiento,profAsiento]. Eje 0=X, 1=Y, 2=Z.
largo=120;
ancho=20;
alto=20;
cortadores=[];
$fn=48;
epsilon=0.02;

function direccion(c) = len(c)>8 ? c[8] : 1;
function rotacion(c) = c[3]==0 ? [0,direccion(c)*90,0] :
  c[3]==1 ? [-direccion(c)*90,0,0] : direccion(c)<0 ? [180,0,0] : [0,0,0];
function avance_eje(c,distancia) = c[3]==0 ? [direccion(c)*distancia,0,0] :
  c[3]==1 ? [0,direccion(c)*distancia,0] : [0,0,direccion(c)*distancia];
module cilindro_eje(c,h,d1,d2=d1) {
  translate([c[0],c[1],c[2]]) rotate(rotacion(c)) cylinder(h=h,d1=d1,d2=d2);
}
module vaciado(c) {
  d=c[4]; prof=c[5]; asiento=c[6]; prof_asiento=c[7];
  if(asiento>0 && prof_asiento>0) {
    cilindro_eje(c,prof_asiento+epsilon,asiento,d);
    translate(avance_eje(c,prof_asiento-epsilon)) cilindro_eje([c[0],c[1],c[2],c[3],d,prof,0,0,direccion(c)],prof-prof_asiento+2*epsilon,d);
  } else cilindro_eje(c,prof+2*epsilon,d);
}
assert(largo>0 && ancho>0 && alto>0 && largo<=3000 && ancho<=3000 && alto<=3000);
assert(len(cortadores)<=128);
difference() {
  cube([largo,ancho,alto]);
  for(c=cortadores) vaciado(c);
}
