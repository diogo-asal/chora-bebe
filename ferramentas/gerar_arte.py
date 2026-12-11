#!/usr/bin/env python3
"""Gera assets/js/arte.js a partir dos dados do construtor da cara (data3.json).

Uso: python3 ferramentas/gerar_arte.py <caminho/para/data3.json>

data3.json vem do construtor do logótipo (projeto Picante, rotulos/construtor-cara/fonte/v4).
Tem os traçados vetoriais dos desenhos originais: chama, letras, cabeça, peças da cara e malaguetas.
Só copiamos o que o site usa (sem as auréolas nem a foto da garrafa).
"""
import json, sys, pathlib

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'data3.json')
d = json.loads(src.read_text())
L = d['label']

out = {
    'M': 'matrix(0.125 0 0 -0.125 0 360)',
    'base': {k: d['base'][k] for k in ('head', 'tuft', 'chora', 'bebeA')},
    'label': {k: L[k] for k in ('ML', 'flame', 'chili_full', 'chili_empty', 'chili_c', 'TCH', 'TBE', 'VB')},
    'vb': d['vb'],
}
for cat in ('eyes', 'nose', 'mouth', 'extra', 'cheek'):
    out[cat] = {it[0]: it[3:] for it in d[cat]}

js = '/* Gerado por ferramentas/gerar_arte.py. Desenhos originais do Chora Bebé, vetorizados. Não editar à mão. */\n'
js += 'export const ARTE = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
dst = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'js' / 'arte-dados.js'
dst.write_text(js)
print(dst, len(js))
