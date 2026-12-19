# Última foto de la galería: muro de testimonios calcado de la foto 8 de Glamory (cita grande arriba, estrellas + cantidad, y una grilla de
# fotos de gente con su café en columnas desfasadas). Fotos = las de las reseñas de la landing (img/res/f-*), sin las que vienen de videos de
# RYZE (f-energia1, f-energia4, f-sabor4). Una por ángulo: la cita es la reseña de ese ángulo. Uso: python placa_testimonios.py
from comun_glamory import *
from PIL import ImageFilter
# para los dos (13/11, Nacho: "que sea también un toque para hombres la marca"): 4 de 10 son hombres (Pinterest raw/hombre*)
# v10 (19/12): hombre13 (hombro cortado) → hombre12. v9 (19/12, Nacho): las mujeres = amigas reales con el pack (ojos abiertos, pack a la vista); los 4 hombres quedan
AM = '../../../../multicuenta/_links/pulso/landing-assets/img/amigas/pulso-img-res-amiga-'
FX = {'f03': .5, 'f05': .5, 'f12': .64, 'f14': .42, 'f15': .62, 'f22': .5}
FOTOS = ['am:f03', 'raw:hombre12', 'am:f12', 'am:f05', 'raw:hombre01', 'am:f15', 'am:f14', 'raw:hombre14', 'raw:hombre15', 'am:f22']
CITAS = {'panza': '«A la noche ya no termino hinchada.|El jean me cierra igual que a la mañana.»',
         'peso': '«Se me fue el picoteo y la panza bajó.|Volví a usar los jeans de antes.»',
         'energia': '«Ya no tengo ese arrastre de la tarde, mi nivel de energía subió y se mantiene.»',
         'calma': '«Sí ayuda mucho con el estrés y el foco. Ya no me enojo por pavadas.»'}
for clave, cita in CITAS.items():
    lienzo = fondo_crema(); c = capa(); d = ImageDraw.Draw(c)
    # cita en la serif de las otras placas (Baskerville), comillas de libro y renglones parejos (13/11: "quedó raro el texto")
    texto = '“' + cita.strip('«»') + '”'
    f = bask(48); pal = texto.split()
    if '|' in texto: lineas = texto.split('|')
    def ancho(t): return d.textlength(t, font=f) / SS
    mejor = None
    for n in (() if '|' in texto else (2, 3)):                                   # el corte que deja los renglones más parejos y entra en 940
        import itertools
        for cortes in itertools.combinations(range(1, len(pal)), n - 1):
            partes = [' '.join(pal[i:j]) for i, j in zip((0,) + cortes, cortes + (len(pal),))]
            w = [ancho(p) for p in partes]
            if max(w) > 940: continue
            nota = max(w) - min(w)
            if mejor is None or (n, nota) < (mejor[0], mejor[1]): mejor = (n, nota, partes)
        if mejor: break
    if '|' not in texto: lineas = mejor[2]
    y = 104
    for ln in lineas: d.text(P(L / 2, y), ln, font=f, fill=ESP + (255,), anchor='ms'); y += 60
    y += 6
    d.text(P(L / 2, y - 6), 'RESEÑA DE EJEMPLO · VOZ REAL DE CLIENTAS', font=av('Demi Bold', 19), fill=COB + (255,), anchor='mm'); y += 6
    lienzo.alpha_composite(c.resize((L, L), Image.LANCZOS))
    # grilla de 5 columnas desfasadas, 2 fotos por columna, cortada abajo por el borde
    W, H, G = 192, 340, 12; x0 = (L - (5 * W + 4 * G)) / 2; top = y + 46
    for col in range(5):
        dy = 0 if col % 2 else 46
        for fila in range(2):
            n = FOTOS[col * 2 + fila]
            if n.startswith('am:'):
                src = Image.open(AM + n[3:] + '.jpg').convert('RGB'); im = recorte(src, W, H, FX[n[3:]], .5, en_y=.5).convert('RGBA')
            else:
                src = raw(n[4:]); im = recorte(src, W, H, .5, .35, en_y=.4).convert('RGBA')
            m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, W - 1, H - 1), 16, fill=255); im.putalpha(m)
            px, py = round(x0 + col * (W + G)), round(top + dy + fila * (H + G))
            sb = Image.new('L', (L, L), 0); ImageDraw.Draw(sb).rounded_rectangle((px, py + 5, px + W, py + H + 5), 16, fill=60)
            sb = sb.filter(ImageFilter.GaussianBlur(8)); s_ = Image.new('RGBA', (L, L), ESP + (0,)); s_.putalpha(sb); lienzo.alpha_composite(s_)
            lienzo.alpha_composite(im, (px, py))
    guardar(lienzo, f'salida/testimonios-{clave}-v10.jpg')
