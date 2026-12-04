from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.units import mm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.lib.pagesizes import A4

ROOT=Path(__file__).resolve().parent
pdfmetrics.registerFont(TTFont('DejaVu','C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuBold','C:/Windows/Fonts/arialbd.ttf'))
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='TituloES',fontName='DejaVuBold',fontSize=18,leading=22,textColor=colors.HexColor('#163447'),spaceAfter=8))
styles.add(ParagraphStyle(name='TextoES',fontName='DejaVu',fontSize=9.5,leading=14,spaceAfter=6))
styles.add(ParagraphStyle(name='SubES',fontName='DejaVuBold',fontSize=10.5,leading=14,textColor=colors.HexColor('#20536c'),spaceBefore=7,spaceAfter=4))
P=lambda t: Paragraph(t,styles['TextoES'])
S=lambda t: Paragraph(t,styles['SubES'])
items=[
('P00-PR01','Taladros de referencia','P00-PR01-ficha.pdf','Placa 70 × 25 × 5 mm con cinco agujeros pasantes de diámetros 2,5; 3; 3,5; 4 y 4,5 mm. Son medidas nominales del modelo, no diámetros elegidos para tornillos.',
'Comparar diámetro diseñado y medido, circularidad y ajuste geométrico de elementos conocidos. No usar estos agujeros como pilotos definitivos: la rosca requiere ficha, material, profundidad y prueba propios.',
['Abrir el SCAD y verificar dimensiones y posición de agujeros en el laminador. Marcar los diámetros externamente antes de separar o medir.','Tras imprimir, medir cada agujero en dos direcciones y en ambas caras; registrar instrumento, resolución y desviaciones.','Comprobar el paso de un elemento medido sin forzarlo. Repetir con probetas y orientaciones identificadas.'],
'No identifica capacidad de rosca, resistencia ni tolerancia universal. Definir los límites de aceptación antes del ensayo.'),
('P00-PR02','Ajuste de lengüeta y canal','P00-PR02-ficha.pdf','Dos piezas separadas. La lengüeta mide 8 × 25 × 3 mm sobre una base de 4 mm; el canal añade 0,3 mm al ancho nominal total. Los valores son hipótesis ajustables.',
'Comparar el ajuste deslizante de un par de geometrías impresas, no validar el machihembrado definitivo de P00-P.',
['En OpenSCAD cambiar holgura y crear pares identificados; cada par debe conservar el mismo material, orientación y configuración.','Medir ancho real de lengüeta y canal; introducir y retirar con la mano, sin herramienta ni fuerza excesiva. Registrar si entra, se atasca o tiene juego.','Repetir ciclos acordados previamente e inspeccionar desgaste, grietas y deformación. Registrar muestras, parámetros y observaciones.'],
'No incluye fijación ni tornillo. No acredita capacidad de carga; el canal abierto y la orientación pueden diferir de la unión definitiva.'),
('P00-PR03','Barra comparativa de impresión','P00-PR03-ficha.pdf','Barra rectangular nominal 100 × 15 × 5 mm. Geometría sencilla y parametrizable; no corresponde a una probeta normalizada.',
'Comparar, bajo un mismo montaje, deformación y daño de barras con distinta orientación o proceso. La relación con una estructura real requiere ensayos propios.',
['Definir antes del ensayo apoyos, separación, carga máxima, forma de medir, número de muestras y criterio de parada.','Medir dimensiones y masa. Colocar la barra entre apoyos estables, proteger la zona y aplicar cargas pequeñas de forma gradual con un dispositivo apropiado.','Registrar carga, flecha, tiempo, orientación y daño; descargar y medir deformación residual. No acercar manos ni cara a la zona bajo carga.'],
'No estimar resistencia certificada ni extrapolar a piezas con uniones. La ruptura puede ser súbita; suspender ante grietas o inestabilidad.')]
def footer(canvas,doc):
 canvas.setFont('DejaVu',8);canvas.setFillColor(colors.HexColor('#536b7b'));canvas.drawString(18*mm,12*mm,'Prototipo 00 | Estudio conceptual | 04/12/2026');canvas.drawRightString(192*mm,12*mm,str(doc.page))
for ident,title,name,geom,purpose,steps,limits in items:
 story=[Paragraph(ident+' · '+title,styles['TituloES']),P('<b>Versión 0.1 · Sin imprimir ni ensayar.</b> Dimensiones en mm; hipótesis iniciales, no valores validados.'),S('Qué se estudia'),P(purpose),S('Geometría de partida'),P(geom),S('Procedimiento propuesto')]
 for i,step in enumerate(steps,1): story.append(P(f'<b>{i}.</b> {step}'))
 story.extend([S('Límites'),P(limits),S('Registro de la prueba'),P('Fecha y responsable: ______________________________________________'),P('Material y lote: ____________________  Orientación: __________________'),P('Boquilla / capas / perímetros / relleno: _________________________________'),P('Instrumentos y resultados: __________________________________________'),P('________________________________________________________________'),P('Decisión, incidencias y siguiente prueba: ________________________________')])
 SimpleDocTemplate(str(ROOT/name),pagesize=A4,leftMargin=19*mm,rightMargin=19*mm,topMargin=15*mm,bottomMargin=18*mm).build(story,onFirstPage=footer,onLaterPages=footer)
