/* Chora Bebé · o site. Monta o início (logótipo animado e os três botões) e as três páginas:
   «Qual é a tua?» (garrafa 3D), «Da semente à garrafa» (fotos) e «Choraste?».
   Feito a partir do protótipo da versão A (o mesmo código, sem a moldura do telemóvel nem o painel ao lado). */
import { $, montarSprite, montarFolha } from './comum.js';
import * as VA from './va.js';

montarSprite();
montarFolha($('#palco'));
VA.montar($('#versao-a'));
VA.mostrar();
