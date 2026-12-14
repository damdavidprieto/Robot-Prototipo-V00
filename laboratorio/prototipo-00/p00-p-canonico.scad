// P00-P: fuente geométrica OpenSCAD canónica. Unidades mm.
// Los valores se sustituyen por el servicio local al exportar desde el editor.
ancho = 120;
fondo = 80;
espesor = 5;
encajes = [0,0,0,0]; // inferior, derecho, superior, izquierdo: 0 ninguno, 1 lengüeta, 2 canal
holgura_encaje = 0.2;
refuerzo_interior = false;
fijacion_vertical_encajes = false;
taladros = []; // [x,y,d,tipo,paso,holguraRadial,diamAvellanado,profAvellanado], tipo 0 liso, 1 piloto, 2 roscado
resaltes = []; // [x,y,d,altura,piloto]
recortes = []; // polígonos [ [x,y], ... ] en el plano XY
recortes_bisagra = []; // polígonos auxiliares de asiento y paso de bisagra en el plano XY
bisagras_integradas = []; // [borde 0..3, rol 1 positivo/2 negativo, centro]

$fn = 48;
avance = 10;
ancho_encaje = 16;
max_separacion = 100;
fondo_refuerzo = 14;
saliente_refuerzo = 13;
epsilon = 0.02;
segmentos_rosca = 48;

function punto_borde(lado,u,v) =
  lado == 0 ? [u,-v] : lado == 1 ? [ancho+v,u] :
  lado == 2 ? [ancho-u,fondo+v] : [-v,fondo-u];
function largo_borde(lado) = lado == 0 || lado == 2 ? ancho : fondo;
function numero_encajes(lado) = max(1,ceil(largo_borde(lado)/max_separacion));
function centro_encaje(lado,i) = largo_borde(lado)*(i+0.5)/numero_encajes(lado);
function mitad_encaje(lado) = ancho_encaje/2 + (encajes[lado] == 2 ? holgura_encaje : 0);
function perfil_encaje(lado,i,profundidad) = let(m=centro_encaje(lado,i),r=mitad_encaje(lado))
  [punto_borde(lado,m-r,0),punto_borde(lado,m-r,profundidad),
   punto_borde(lado,m+r,profundidad),punto_borde(lado,m+r,0)];
function perfil_refuerzo(lado,i) = let(m=centro_encaje(lado,i),r=mitad_encaje(lado)+3)
  [punto_borde(lado,m-r,-fondo_refuerzo),punto_borde(lado,m+r,-fondo_refuerzo),
   punto_borde(lado,m+r,0),punto_borde(lado,m-r,0)];
function fase_rosca(f) = f <= 0.125 ? 0 : f <= 0.4375 ? (f-0.125)/0.3125 :
  f <= 0.5625 ? 1 : f <= 0.875 ? (0.875-f)/0.3125 : 0;
function radio_rosca(a,z,d,pitch,radial,profundidad) =
  let(fade=min(1,z/(pitch*1.25),(profundidad-z)/(pitch*1.25)),
      f=(z/pitch-a/(2*PI))-floor(z/pitch-a/(2*PI)),
      mayor=(d+2*radial)/2,menor=(d-1.082532*pitch)/2)
  mayor-(mayor-menor)*fase_rosca(f)*fade;
function filas_rosca(longitud,pitch) = max(8,ceil(longitud/pitch*8));
function z_rosca(i,filas,longitud) = i == 0 ? -epsilon : i == filas+2 ? longitud+epsilon : (i-1)*longitud/filas;
function cara_rosca(j,i,filas) = let(s=(i+1)%segmentos_rosca,a=j*segmentos_rosca+i,b=j*segmentos_rosca+s,
  c=(j+1)*segmentos_rosca+s,d=(j+1)*segmentos_rosca+i) [[a,b,c],[a,c,d]];
function caras_laterales_rosca(filas) = [for(j=[0:filas+1]) each [for(i=[0:segmentos_rosca-1]) each cara_rosca(j,i,filas)]];
function caras_tapas_rosca(filas) = let(base=(filas+3)*segmentos_rosca,tapa=base+1)
  [for(i=[0:segmentos_rosca-1]) each [[base,(i+1)%segmentos_rosca,i],
    [tapa,(filas+2)*segmentos_rosca+i,(filas+2)*segmentos_rosca+(i+1)%segmentos_rosca]]];

module extruir(perfil,z0,altura) {
  translate([0,0,z0]) linear_extrude(height=altura) polygon(perfil);
}
module perfil_solido(lado,i) {
  modo=encajes[lado]; ref=refuerzo_interior;
  mitad=ref && fijacion_vertical_encajes ? (espesor+saliente_refuerzo)/2 : espesor+saliente_refuerzo/2;
  altura=ref && fijacion_vertical_encajes ? (espesor+saliente_refuerzo)/2 : saliente_refuerzo/2;
  if(modo == 1) extruir(perfil_encaje(lado,i,avance),ref ? mitad : 0,
    ref ? altura : espesor);
  if(modo == 2) extruir(perfil_encaje(lado,i,-avance),ref ? mitad : 0,
    ref ? altura+epsilon : espesor+epsilon);
}
module zona_refuerzo(lado,i) {
  extruir(perfil_refuerzo(lado,i),0,espesor+saliente_refuerzo);
}
module fijacion_encaje(lado,i) {
  lengueta=encajes[lado]==1;
  centro=punto_borde(lado,centro_encaje(lado,i),lengueta ? avance/2 : -avance/2);
  mitad=(espesor+saliente_refuerzo)/2;
  desde=lengueta ? mitad-epsilon : 1;
  hasta=lengueta ? espesor+saliente_refuerzo+epsilon : mitad+epsilon;
  translate([centro[0],centro[1],desde]) cylinder(h=hasta-desde,d=lengueta ? 3.4 : 2.5);
}
module cortador_rosca(hole) {
  x=hole[0]; y=hole[1]; d=hole[2]; pitch=hole[4]; radial=hole[5];
  cs=hole[7]; longitud=espesor-cs; filas=filas_rosca(longitud,pitch);
  zs=[for(k=[0:filas+2]) z_rosca(k,filas,longitud)];
  points=concat([for(z0=zs) for(i=[0:segmentos_rosca-1])
    let(a=2*PI*i/segmentos_rosca,r=radio_rosca(a,max(0,min(longitud,z0)),d,pitch,radial,longitud))
      [x+r*cos(a),y+r*sin(a),cs+z0]],[[x,y,cs+zs[0]],[x,y,cs+zs[len(zs)-1]]]);
  faces=concat(caras_laterales_rosca(filas),caras_tapas_rosca(filas));
  polyhedron(points=points,faces=faces,convexity=10);
}
module perforacion(hole) {
  x=hole[0]; y=hole[1]; d=hole[2]; tipo=hole[3]; radial=hole[5];
  csd=hole[6]; cs=hole[7]; mayor=tipo == 2 ? d+2*radial : d;
  if(tipo == 2) {
    if(cs > 0) translate([x,y,0]) cylinder(h=cs,d1=csd,d2=mayor);
    cortador_rosca(hole);
  } else {
    translate([x,y,-epsilon]) cylinder(h=espesor+2*epsilon,d=mayor);
    if(cs > 0) translate([x,y,0]) cylinder(h=cs,d1=csd,d2=mayor);
  }
}
module nudillos_integrados(centro,rol) {
  tramos=rol==1 ? [[-10.75,-5.25],[5.25,10.75]] : [[-3.75,3.75]];
  difference() {
    union() {
      for(t=tramos) {
        medio=centro+(t[0]+t[1])/2;
        ancho=t[1]-t[0];
        translate([medio,-2.5,espesor/2]) rotate([0,90,0])
          cylinder(h=ancho,d=7,center=true);
        translate([centro+t[0],-0.25,0]) cube([ancho,0.9,espesor]);
      }
    }
    for(t=tramos) {
      medio=centro+(t[0]+t[1])/2;
      translate([medio,-2.5,espesor/2]) rotate([0,90,0])
        cylinder(h=t[1]-t[0]+0.04,d=3.2,center=true);
    }
  }
}
module bisagra_integrada(config) {
  lado=config[0]; centro=config[2]; rol=config[1];
  if(lado==0) nudillos_integrados(centro,rol);
  if(lado==1) translate([ancho,0,0]) rotate([0,0,90]) nudillos_integrados(centro,rol);
  if(lado==2) translate([ancho,fondo,0]) rotate([0,0,180]) nudillos_integrados(centro,rol);
  if(lado==3) translate([0,fondo,0]) rotate([0,0,270]) nudillos_integrados(centro,rol);
}

assert(ancho > 0 && fondo > 0 && espesor > 0 && ancho <= 3000 && fondo <= 3000 && espesor <= 3000);
assert(len(encajes)==4 && holgura_encaje>=0 && holgura_encaje<=1);
assert(max_separacion>=25 && max_separacion<=3000);
assert(len(taladros)<=128 && len(resaltes)<=128 && len(recortes)<=32 && len(bisagras_integradas)<=4);
for(b=bisagras_integradas)
  assert(b[0]>=0 && b[0]<=3 && b[1]>=1 && b[1]<=2 && b[2]>10.95 &&
    b[2]<(b[0]==0 || b[0]==2 ? ancho : fondo)-10.95, "Bisagra integrada fuera del borde.");
for(lado=[0:3]) if(encajes[lado]>0) {
  assert(ancho>=45 && fondo>=45 && (espesor>=5 || refuerzo_interior));
  intervalo=largo_borde(lado)/numero_encajes(lado);
  assert(numero_encajes(lado)==1 || intervalo>2*mitad_encaje(lado)+(refuerzo_interior ? 6 : 0),
    "La separación de encajes hace que se toquen.");
  siguiente=(lado+1)%4;
  if(encajes[lado]==2 && encajes[siguiente]==2)
    assert(intervalo/2-mitad_encaje(lado)>avance ||
      largo_borde(siguiente)/numero_encajes(siguiente)/2-mitad_encaje(siguiente)>avance,
      "Los canales se tocan en la esquina.");
}

difference() {
  union() {
    cube([ancho,fondo,espesor]);
    if(refuerzo_interior)
      for(lado=[0:3]) if(encajes[lado]>0)
        for(i=[0:numero_encajes(lado)-1]) zona_refuerzo(lado,i);
    for(lado=[0:3]) if(encajes[lado]==1)
      for(i=[0:numero_encajes(lado)-1]) perfil_solido(lado,i);
    for(b=resaltes) translate([b[0],b[1],espesor]) cylinder(d=b[2],h=b[3]);
    for(b=bisagras_integradas) bisagra_integrada(b);
  }
  for(lado=[0:3]) if(encajes[lado]==2)
    for(i=[0:numero_encajes(lado)-1]) perfil_solido(lado,i);
  if(refuerzo_interior && fijacion_vertical_encajes)
    for(lado=[0:3]) if(encajes[lado]>0)
      for(i=[0:numero_encajes(lado)-1]) fijacion_encaje(lado,i);
  for(h=taladros) perforacion(h);
  for(b=resaltes) translate([b[0],b[1],espesor-epsilon]) cylinder(d=b[4],h=b[3]+2*epsilon);
  for(r=concat(recortes,recortes_bisagra)) translate([0,0,-epsilon]) linear_extrude(height=espesor+saliente_refuerzo+2*epsilon) polygon(r);
}
