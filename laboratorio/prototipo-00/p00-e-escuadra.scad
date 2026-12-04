// P00-E V0: escuadra experimental; dimensiones en milímetros.
// Unión de dos placas a 90 grados. No es una pieza validada para carga.
ancho = 40;
ala_suelo = 40;
ala_pared = 40;
espesor = 5;
diametro_paso = 5.5;
separacion = 20;
distancia_cara_interior = 20;
$fn = 64;

assert(ancho > 0 && ala_suelo > espesor && ala_pared > espesor && espesor > 0);
assert(diametro_paso > 0 && separacion > diametro_paso);
assert((ancho - separacion) / 2 > diametro_paso / 2, "Taladro fuera del ancho");
assert(espesor + distancia_cara_interior + diametro_paso / 2 < min(ala_suelo, ala_pared), "Taladro fuera del ala");
assert(distancia_cara_interior > diametro_paso / 2, "Taladro invade la esquina interior");

difference() {
    union() {
        cube([ancho, ala_suelo, espesor]);
        cube([ancho, espesor, ala_pared]);
    }
    for (x = [ancho / 2 - separacion / 2, ancho / 2 + separacion / 2]) {
        // Ala horizontal: taladros de paso en Z.
        translate([x, espesor + distancia_cara_interior, -1])
            cylinder(h = espesor + 2, d = diametro_paso);
        // Ala vertical: taladros de paso en Y.
        translate([x, -1, espesor + distancia_cara_interior])
            rotate([-90, 0, 0]) cylinder(h = espesor + 2, d = diametro_paso);
    }
}
