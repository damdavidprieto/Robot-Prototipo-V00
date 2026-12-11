from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
import os, fitz

os.makedirs('output/pdf', exist_ok=True)
os.makedirs('tmp/pdfs', exist_ok=True)
pdfmetrics.registerFont(TTFont('Deja', 'C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('DejaB', 'C:/Windows/Fonts/arialbd.ttf'))
W,H=A4; out='output/pdf/probeta_union_fijacion.pdf'
c=canvas.Canvas(out,pagesize=A4)
ink=HexColor('#162b29'); green=HexColor('#366658'); light=HexColor('#e8f1ec'); orange=HexColor('#c6783a'); muted=HexColor('#52635e')
style=ParagraphStyle('body',fontName='Deja',fontSize=10.4,leading=15,textColor=ink)
small=ParagraphStyle('small',parent=style,fontSize=9,leading=13)
def text(x,y,s,w=500,st=style):
 p=Paragraph(s,st); _,h=p.wrap(w,1000); p.drawOn(c,x,y-h); return y-h
def heading(title,sub):
 c.setFillColor(ink); c.setFont('DejaB',21); c.drawString(42,H-56,title)
 c.setFillColor(muted); c.setFont('Deja',10); c.drawString(42,H-74,sub)
 c.setStrokeColor(HexColor('#bfd1c5')); c.line(42,H-86,W-42,H-86)
def footer(n):
 c.setFillColor(muted); c.setFont('Deja',8); c.drawString(42,27,'PROTOTIPO 00  /  CONCEPTO PARA ENSAYO'); c.drawRightString(W-42,27,str(n))
def box(x,y,w,h,fill=light):
 c.setFillColor(fill); c.setStrokeColor(HexColor('#b9cec0')); c.roundRect(x,y,w,h,8,fill=1,stroke=1)
def label(x,y,s): c.setFillColor(ink); c.setFont('DejaB',9); c.drawString(x,y,s)
def line(x1,y1,x2,y2): c.setStrokeColor(muted); c.setLineWidth(1); c.line(x1,y1,x2,y2)

heading('Probeta de unión y fijación','Qué es, cómo podría montarse y qué habría que comprobar')
text(42,H-103,'Una probeta es una muestra pequeña para aprender cómo se unen dos piezas impresas antes de diseñar una estructura completa. Permite comparar ajustes y desmontajes con poco material.')
box(42,350,511,265,HexColor('#f4f8f5'))
label(58,594,'VISTA EXPLOSIONADA  /  esquema conceptual, no a escala')
# Screw and two separated plates
c.setFillColor(HexColor('#747f7c')); c.roundRect(279,533,30,10,3,fill=1,stroke=0); c.rect(289,465,10,68,fill=1,stroke=0)
for yy in range(469,528,7): line(289,yy,299,yy+4)
c.setFillColor(HexColor('#a8c9b5')); c.roundRect(142,416,304,33,5,fill=1,stroke=0)
c.setFillColor(white); c.circle(294,432,8,fill=1,stroke=0)
c.setFillColor(HexColor('#61927b')); c.roundRect(142,365,304,33,5,fill=1,stroke=0)
c.setFillColor(HexColor('#31594a')); c.circle(294,381,5,fill=1,stroke=0)
line(309,540,385,555); label(390,553,'1  Tornillo')
line(444,433,467,444); label(470,441,'2')
line(444,380,467,390); label(470,387,'3')
text(42,333,'<b>1.</b> Tornillo comercial candidato. <b>2.</b> Pieza superior con agujero de paso y asiento para la cabeza. <b>3.</b> Pieza receptora con agujero piloto, donde el tornillo específico forma la rosca.',511)
box(42,177,511,83,HexColor('#fff5e8'))
text(55,247,'<b>Estado: propuesta para aprender, no plano de fabricación.</b> No se han seleccionado material, tornillo, dimensiones ni par de apriete. El dibujo no demuestra resistencia ni compatibilidad.',480,small)
text(42,150,'La interfaz puede incorporar una lengüeta o encaje entre las piezas. Su forma y tolerancias se decidirán después de ensayar las muestras.',511)
footer(1); c.showPage()

heading('Cómo trabajaría la unión','Sección simplificada de las dos piezas montadas')
box(42,414,511,285,HexColor('#f4f8f5'))
label(58,679,'CORTE LATERAL  /  esquema conceptual, no a escala')
# cross section with visible screw
c.setFillColor(HexColor('#a8c9b5')); c.rect(92,548,410,50,fill=1,stroke=0)
c.setFillColor(HexColor('#61927b')); c.rect(92,468,410,80,fill=1,stroke=0)
# cut holes and screw
c.setFillColor(white); c.rect(278,548,32,50,fill=1,stroke=0); c.rect(284,478,20,70,fill=1,stroke=0)
c.setFillColor(HexColor('#6f7976')); p=c.beginPath(); p.moveTo(270,598); p.lineTo(318,598); p.lineTo(307,584); p.lineTo(281,584); p.close(); c.drawPath(p,fill=1,stroke=0); c.rect(286,490,16,94,fill=1,stroke=0)
for yy in range(493,546,7): line(285,yy,303,yy+4)
line(315,589,386,635); label(390,635,'Cabeza y asiento')
line(312,564,402,612); label(406,612,'Agujero de paso')
line(305,520,404,510); label(408,507,'Piloto y rosca')
line(150,547,133,440); label(61,430,'Superficies en contacto')
text(42,397,'<b>Al apretar:</b> el tornillo pasa libremente por la primera pieza y se agarra en la segunda. La cabeza presiona la pieza superior. Ambas caras deben quedar apoyadas; el tornillo no debe tocar el fondo de un piloto ciego.',511)
text(42,321,'<b>Qué cambia entre muestras</b>',511)
text(42,299,'Preparar varias parejas identificadas con pilotos y asientos distintos, elegidos a partir de la ficha del tornillo concreto. Mantener iguales las demás variables para poder comparar. Medir las piezas impresas: el diámetro real puede diferir del diseñado.',511)
text(42,222,'<b>Alternativa para uso frecuente</b>',511)
text(42,200,'Si los desmontajes deterioran el plástico, estudiar un inserto roscado o una tuerca cautiva con tornillo métrico. Exigen su propia geometría y ensayos; no son equivalentes automáticos.',511)
footer(2); c.showPage()

heading('Plan de prueba sencillo','Comparar, registrar y decidir antes de diseñar la unión definitiva')
steps=[('01  Definir','Elegir material y proceso de impresión, geometría disponible y variante comercial del tornillo. Consultar su ficha para proponer el piloto y el asiento.'),('02  Preparar','Imprimir varias parejas identificadas. Registrar orientación, perímetros, relleno, lote y cotas diseñadas y medidas. Asegurar acceso a la herramienta.'),('03  Montar y medir','Comprobar alineación, contacto entre caras y enrase de cabeza. Registrar par de formación y asiento con herramienta adecuada; observar grietas, deformación y delaminación.'),('04  Repetir','Definir antes del ensayo el número de ciclos y el criterio de aceptación. Desmontar y montar en la rosca formada; anotar juego, deterioro y retención en cada ciclo.'),('05  Decidir','Comparar muestras y documentar fallos. Si ninguna cumple los criterios acordados, cambiar geometría, material o sistema de fijación y repetir.')]
y=H-105
for title,body in steps:
 box(42,y-91,511,78,HexColor('#f4f8f5')); text(55,y-22,'<b>'+title+'</b>',130,small); text(184,y-22,body,350,small); y-=98
text(42,234,'<b>Ficha mínima por muestra</b>',511)
text(42,212,'ID y fecha · material y ajustes · tornillo exacto · piloto y asiento diseñados / medidos · herramienta · par · ciclos · fotografías · resultado y observaciones.',511,small)
text(42,157,'<b>Fuentes de partida</b>',511)
text(42,137,'Inventario P00-P del proyecto; catálogo y ficha de familia Bossard ecosyn plast BN 82427. La familia comercial es una candidata, no una variante elegida. Los datos para piezas moldeadas no se trasladan sin ensayos a FDM.',511,small)
c.setFillColor(green); c.setFont('Deja',8); c.drawString(42,68,'bossard.com/global-en/eshop/direct-assembly-screws-for-plastics/ecosyn-plast/p/82427/')
footer(3); c.save()
doc=fitz.open(out)
for i,p in enumerate(doc): p.get_pixmap(matrix=fitz.Matrix(1.3,1.3),alpha=False).save(f'tmp/pdfs/probeta-{i+1}.png')
print(out, len(doc))
