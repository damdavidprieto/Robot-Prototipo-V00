// P00-PR04 V0.2 · dos fragmentos de 50 × 30 × 5, cierre por la cara interior · mm · ANTECEDENTE sin ensayo físico.
// La lengüeta apoya nominalmente en el canal; holgura lateral por ensayar.
$fn=96; largo=50; ancho=30; espesor=5; avance=10; lengua=16;
holgura_lateral=0.4; paso=3.4; piloto=2.4; fondo=1; separacion=12;
vista="separadas"; // [separadas,montada]
assert(vista=="separadas" || vista=="montada");
assert(espesor>=5 && avance>paso && ancho>lengua+holgura_lateral && fondo>0 && fondo<espesor/2);
module macho(){difference(){union(){cube([largo,ancho,espesor]);translate([largo,(ancho-lengua)/2,espesor/2])cube([avance,lengua,espesor/2]);}translate([largo+avance/2,ancho/2,espesor/2-.02])cylinder(h=espesor/2+.04,d=paso);}}
module hembra(){difference(){cube([largo,ancho,espesor]);translate([-.02,(ancho-lengua-holgura_lateral)/2,espesor/2])cube([avance+.02,lengua+holgura_lateral,espesor/2+.02]);translate([avance/2,ancho/2,fondo])cylinder(h=espesor/2-fondo+.02,d=piloto);}}
macho(); if(vista=="montada")translate([largo,0,0])hembra();else translate([0,ancho+separacion,0])hembra();
