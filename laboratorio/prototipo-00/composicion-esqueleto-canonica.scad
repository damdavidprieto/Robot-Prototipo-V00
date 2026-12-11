// C00-ESQ: cuatro montantes, ocho listones y dieciséis fijaciones candidatas. mm.
separacion=0;
pieza_separada=0; // 0 todas; 1..4 montantes; 5..12 listones
extraer_tornillos=0;
ver_tornillos=true;
$fn=32;
function signo(i)=i==0 || i==1 ? -1 : 1;
function id_montante(ix,iy)=1+ix*2+iy;
function id_liston(nivel,eje,lado)=5+nivel*4+eje*2+lado;
function desplaza(id,dx,dy,dz)=pieza_separada==0 || pieza_separada==id ? [dx,dy,dz] : [0,0,0];
assert(separacion>=0 && separacion<=80 && extraer_tornillos>=0 && extraer_tornillos<=40);
// Montantes en las cuatro esquinas.
for(ix=[0:1]) for(iy=[0:1]) {
  id=id_montante(ix,iy); x=ix==0?5:275; y=iy==0?5:225;
  d=desplaza(id,ix==0?-2*separacion:2*separacion,iy==0?-2*separacion:2*separacion,0);
  translate([x+d[0],y+d[1],5]) cube([20,20,90]);
}
// Listones x y y: longitudes completas de la fuente geométrica actual.
for(nivel=[0:1]) { z=nivel==0?5:75;
  for(lado=[0:1]) {
    id=id_liston(nivel,0,lado); y=lado==0?5:225; dy=lado==0?-separacion:separacion;
    d=desplaza(id,0,dy,0); translate([25+d[0],y+d[1],z]) cube([250,20,20]);
    id=id_liston(nivel,1,lado); x=lado==0?5:275; dx=lado==0?-separacion:separacion;
    d=desplaza(id,dx,0,0); translate([x+d[0],25+d[1],z]) cube([20,200,20]);
  }
}
// Pernos esquemáticos alineados con los dieciséis pasos de los montantes.
if(ver_tornillos) for(ix=[0:1]) for(iy=[0:1]) for(nivel=[0:1]) for(cara=[0:1]) {
  id=id_montante(ix,iy); x=ix==0?5:275; y=iy==0?5:225; z=nivel==0?11:89;
  if(cara==0) {
    dir=ix==0?-1:1; px=x+(dir<0?0:20); py=y+10;
    d=desplaza(id,ix==0?-2*separacion:2*separacion,iy==0?-2*separacion:2*separacion,0);
    translate([px+d[0]+dir*extraer_tornillos,py+d[1],z]) rotate([0,90,0]) cylinder(h=12,d=3.0);
    translate([px+d[0]+dir*extraer_tornillos,py+d[1],z]) rotate([0,90,0]) cylinder(h=2,d=5.5);
  } else {
    dir=iy==0?-1:1; px=x+10; py=y+(dir<0?0:20);
    d=desplaza(id,ix==0?-2*separacion:2*separacion,iy==0?-2*separacion:2*separacion,0);
    translate([px+d[0],py+d[1]+dir*extraer_tornillos,z]) rotate([-90,0,0]) cylinder(h=12,d=3.0);
    translate([px+d[0],py+d[1]+dir*extraer_tornillos,z]) rotate([-90,0,0]) cylinder(h=2,d=5.5);
  }
}
