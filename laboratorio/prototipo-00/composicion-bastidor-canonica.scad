// Caja C00 activa: placas exteriores y bastidor de listones enteros. mm.
separacion=0;
placa_separada=0; // 0 todas, 1..12 identifica una placa exterior
ver_tapa=true;
ver_paredes=true;
ver_suelo=true;
ver_bastidor=true;
$fn=48;
function desplazamiento(id)=placa_separada==0 || placa_separada==id ? separacion : 0;
module placa(id,xyz,tam,normal,visible) {
  if(visible) translate([xyz[0]+normal[0]*desplazamiento(id),xyz[1]+normal[1]*desplazamiento(id),xyz[2]+normal[2]*desplazamiento(id)]) cube(tam);
}
assert(separacion>=0 && separacion<=100);
// Suelo y tapa: cuatro piezas 150 × 125 × 5 mm por cara.
for(j=[0:1]) for(i=[0:1]) {
  id=1+j*2+i;
  placa(id,[i*150,j*125,0],[150,125,5],[0,0,-1],ver_suelo);
  idt=5+j*2+i;
  placa(idt,[i*150,j*125,95],[150,125,5],[0,0,1],ver_tapa);
}
// Caras exteriores de 300 × 90 × 5 mm y laterales de 240 × 90 × 5 mm.
placa(9,[0,0,5],[300,5,90],[0,-1,0],ver_paredes);
placa(10,[0,245,5],[300,5,90],[0,1,0],ver_paredes);
placa(11,[0,5,5],[5,240,90],[-1,0,0],ver_paredes);
placa(12,[295,5,5],[5,240,90],[1,0,0],ver_paredes);
// Cuatro montantes continuos 20 × 20 × 90 mm.
if(ver_bastidor) for(x=[5,275]) for(y=[5,225]) translate([x,y,5]) cube([20,20,90]);
// Ocho listones 20 × 20 mm: cuatro de 250 mm y cuatro de 200 mm.
if(ver_bastidor) for(z=[5,75]) {
  for(y=[5,225]) translate([25,y,z]) cube([250,20,20]);
  for(x=[5,275]) translate([x,25,z]) cube([20,200,20]);
}
