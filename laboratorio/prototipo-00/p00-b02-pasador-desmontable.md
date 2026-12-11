# P00-B02 · pasador desmontable conceptual

## Propuesta

Pasador de una pieza con cabeza integral en X negativo y una arandela abierta tipo C desmontable en el extremo X positivo. La cabeza y la arandela retienen el eje axialmente; no definen el ángulo máximo de apertura ni de cierre. Los topes de giro deben resolverse en las hojas o en la caja.

## Cotas nominales de estudio (mm)

| Elemento | Cota | Motivo |
|---|---:|---|
| Agujero de nudillo | Ø3,2 | API B02 actual |
| Vástago | Ø2,8 | 0,2 mm de holgura radial nominal |
| Cabeza integral | Ø4,8 × 0,70 | Retiene por el extremo X negativo; cabe dentro de la ventana X ±5 |
| Garganta | Ø2,0 × 0,65 | Aloja la arandela abierta |
| Punta | Ø2,8 × 0,05 | Hombro de retención al lado X positivo |
| Seguro abierto | Ø4,8 exterior, Ø2,1 interior × 0,60 de espesor | Luz radial de 0,05 mm sobre el fondo de garganta; abertura de 100° |
| Posición axial de cabeza | X −4,95…−4,25 | Cara exterior del nudillo fijo en X −4,25 |
| Posición axial de seguro | X +4,30…+4,90 | 0,05 mm de holgura respecto al nudillo fijo y dentro de la ventana X ±5 |

Centro del eje: N=9, V=16. La geometría está expuesta como `pasador`, `seguro`, `ejeDesmontable`, `retencionDesmontable` y como roles SCAD `pasador` y `seguro` en `bisagra-interior-p00.js`.

## Montaje y desmontaje

1. Alinear las hojas y sus nudillos.
2. Introducir el pasador por X negativo hasta que la cabeza apoye en el extremo del nudillo fijo.
3. Abrir el seguro elástico y encajarlo radialmente en la garganta desde X positivo.
4. Para desmontar, retirar el seguro con herramienta fina y extraer el pasador.

La pieza tipo C debe flexionar para pasar sobre el vástago Ø2,8 y recuperar su forma dentro de la garganta Ø2. Su apertura permite retirarla sin sacar el eje en sentido axial. No incluye ni sustituye los topes de giro.

## Comprobación digital y límites

`python -B laboratorio/prototipo-00/verificar-bisagra-interior-p00.py` valida sólidos cerrados, holgura del eje dentro de agujeros, espacio de cabeza y seguro con hojas/placa, condiciones dimensionales de retención y barrido de 0–90° en pasos de 0,1°. El verificador pasó con intersección máxima 0 mm³.

El modelo comprueba volúmenes rígidos y el espacio nominal. No simula la deformación necesaria para montar el seguro, la fuerza de retención, fatiga, tolerancia real de impresión, orientación/capas, material ni desgaste. Ø2,8/Ø3,2 y Ø2,1/Ø2,0 son cotas iniciales que requieren cupón dimensional y prueba física. PETG o nailon podrían tolerar mejor la flexión que PLA, pero no se ha probado material. No fabricar aún como pieza funcional.

## Integración

El eje toma el sistema de coordenadas y los agujeros de la API B02. El barrido digital de la bisagra queda libre con el zócalo actual, pero eso no confirma la integración de la caja: siguen pendientes las discrepancias documentadas de datums, desplazamiento de 8 mm y correspondencia completa entre API, panel, SCAD y visualizador. El despiece del visor queda a cargo del ajuste local de sus archivos.
