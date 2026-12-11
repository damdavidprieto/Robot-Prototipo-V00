// P00-PR02 V0.1 · lengüeta y canal de ajuste deslizante · mm · ANTECEDENTE sin ensayo físico. Holgura diametral de exploración.
$fn=48;
holgura=0.3; ancho_macho=8; largo=25; alto=3; base=4; separacion=12;
assert(holgura>=0 && holgura<2 && alto>0 && base>0);
// Dos piezas separadas para impresión: etiqueta externa en laminador.
union(){cube([largo,16,base]);translate([0,(16-ancho_macho)/2,base])cube([largo,ancho_macho,alto]);}
translate([0,16+separacion,0]) difference(){cube([largo,16,base+alto]);translate([-1,(16-ancho_macho-holgura)/2,base]) cube([largo+2,ancho_macho+holgura,alto+0.2]);}
