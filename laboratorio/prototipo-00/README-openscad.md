# OpenSCAD en el Taller 3D

## Qué genera

Los archivos `.scad` de esta carpeta y `probetas/` definen la geometría exportada. Los controles de cada ficha se leen al pulsar **Exportar STL con OpenSCAD**. El servicio local valida el identificador y los valores permitidos, ejecuta `openscad.exe` sin shell y escribe las salidas en `output/openscad-stl/<id-de-trabajo>/`.

La previsualización actual usa Three.js y puede diferir en detalles de malla. No se usa Three.js para producir los STL. En composiciones, las marcas de vista y cámara no cambian la geometría; la separación, visibilidad de piezas y parámetros que sí afectan al modelo se envían a OpenSCAD.

## Iniciar la exportación local

1. Confirma que OpenSCAD está instalado. Se verificó OpenSCAD 2021.01 desde el ZIP oficial de OpenSCAD; el servicio busca `openscad.exe` en la instalación habitual o en `%LOCALAPPDATA%\OpenSCAD-2021.01\openscad-2021.01\openscad.exe`.
2. Abre PowerShell en `laboratorio/prototipo-00` y ejecuta:

   ```powershell
   node .\openscad-local-server.cjs
   ```

   El servicio escucha exclusivamente en `127.0.0.1:43127`. Si OpenSCAD está en otra ubicación, define `OPENSCAD_PATH` antes de iniciarlo. El servicio no acepta comandos, rutas ni código SCAD enviados por la página.
3. Abre `taller-3d.html`, elige una ficha y pulsa **Exportar STL con OpenSCAD**. Cada componente de una bisagra se ofrece como un STL separado. El resto de conjuntos se guarda como una malla STL por modelo.
4. Los enlaces descargan los STL desde la carpeta de salida indicada. También puedes abrir el `.scad` asociado en OpenSCAD para revisar y editar sus parámetros.
5. Importa los STL en Bambu Studio, selecciona la Bambu Lab A1, orienta y lamina. La referencia de diseño XY de 246 × 246 mm no sustituye la comprobación de orientación, adhesión, brim, boquilla ni perfil. Los montajes mayores que la cama requieren separar o rediseñar sus piezas.

Bambu Studio se verificó instalado en `C:\Program Files\Bambu Studio\bambu-studio.exe`, versión 02.09.02.65. No se inicia automáticamente ni se usa para generar geometría.

## Fuentes principales

- `p00-p-canonico.scad`: placa, encajes con separación máxima configurable (100 mm por defecto), refuerzo interior de 13 mm, roscas, avellanados, resaltes y recortes.
- `liston-taller-canonico.scad`: listones personalizados y presets con sus taladros.
- `composicion-*-canonica.scad`: bastidor, esqueleto, placas horizontales y lateral; parámetros de montaje y visibilidad desde sus fichas.
- `p00-e-escuadra.scad`, `p00-b01-*`, `p00-b02-*`, `p00-sm01-*` y `motor-nfp-canonico.scad`: piezas de consulta y conjuntos del soporte de motor.
- `probetas/*.scad`: PR01–PR08. Para PR05–PR08 se seleccionan las versiones que aparecen en la navegación activa; las anteriores se conservan.
- `robot-modular-v00-canonico.scad`: traducción paramétrica de referencia del montaje V00. Conserva los controles de pose principales y documenta sus supuestos; no equivale a CAD de las piezas comerciales.

## Límites

Las cotas y los STL son geometría nominal. No validan resistencia, tolerancias, roscas reales, adhesión ni fabricación. La navegación del robot V00 conserva su visor Three.js externo como vista aproximada; el STL sale del SCAD de referencia que se mantiene dentro de este taller. `composicion-caja.html` sigue archivada y no forma parte del catálogo actual porque la navegación usa `composicion-bastidor.html`.

En **Preparar placa para bisagra**, cada borde permite elegir una bisagra integrada positiva (dos nudillos) o negativa (un nudillo central). Se unen dos placas complementarias con centros alineados y un pasador independiente Ø3 mm. El eje y los nudillos Ø3,2 mm ya se incluyen en el SCAD y en el visor; el pasador aún no se genera. Exporta estas placas con **Exportar STL con OpenSCAD** para que OpenSCAD fusione los nudillos con el cuerpo. El STL/3MF rápido del editor se bloquea para esta opción y no ofrece una malla solapada como si fuera imprimible. Esta geometría es experimental, no es compatible en el mismo borde con las hojas desmontables P00-B01/B02 y necesita prueba de ajuste, orientación, soportes y resistencia en Bambu Studio antes de fabricar.
