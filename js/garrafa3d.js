/* A garrafa em 3D dentro da chama, com os rótulos finais (frente) e o QR (atrás, junto ao fundo).
   Arrasta para a rodar em qualquer sentido (fica sempre ao centro e volta a pôr-se de pé), toca para dar uma volta.
   As perguntas à volta seguem a garrafa. Lá dentro o líquido fica sempre em baixo, as malaguetas boiam e chocam,
   e quem chocalhar a sério faz espuma. No telemóvel, abaná-lo também abana a garrafa (acelerómetro). */
import { $, ICONE, garrafaSVG, faiscas, vibra, reduzido } from './comum.js';
import CHAMA from './chama-garrafa-svg.js';

/* medidas em mm (a de 50 ml é a medida a sério; a de 100 ml é estimada) */
const BOT = {
  50: { R: 17.5, Hs: 63, Sh: 9, nR: 8.6, rR: 10, rH: 7, kR: 9.7, kH: 13, rot: 35.5, qr: 18 },
  100: { R: 22.5, Hs: 80, Sh: 11, nR: 8.6, rR: 10, rH: 7, kR: 9.7, kH: 13, rot: 44.7, qr: 20 }
};
const altura = (b) => b.Hs + b.Sh + b.rH + b.kH;
/* cor do líquido, cor de dentro e opacidade (o azeite é mais transparente, para se verem as malaguetas) */
const LIQ = { bagaco: ['#f0b24a', '#a8600c', .7], rum: ['#c8642a', '#5a2008', .76], 'azeite-leve': ['#e2cc5a', '#7a7414', .5], 'azeite-forte': ['#dc9a3a', '#74400a', .54] };
const FOV = 24, ELEV = 7 * Math.PI / 180;

export const PINOS = [
  { id: 'dura', t: 'Validade',   // 23/12 (pedido dele): era «Até quando?»
    lado: 1, y: (b) => b.Hs + b.Sh + b.rH + b.kH * .55, r: (b) => b.kR },
  { id: 'usa', t: 'Como se usa', lado: -1, y: (b) => b.Hs * .62, r: (b) => b.R },
  { id: 'leva', t: 'O que leva', lado: 1, y: (b) => b.Hs * .3, r: (b) => b.R }
];

const molaFora = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const suave = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

export function criarGarrafa(caixa, { m: inicial, aoPino }) {
  let m = inicial, T3 = null, M = null, visivel = false, comecou = false;
  caixa.classList.add('g3', 'a-acender');
  caixa.innerHTML = `
    <div class="g3-fogo" aria-hidden="true">${CHAMA}</div>
    <div class="g3-plano" aria-hidden="true">${garrafaSVG(m)}</div>
    <div class="g3-cena"></div>
    <svg class="g3-linhas" aria-hidden="true">${PINOS.map(() => '<path stroke="#221f1f" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle r="4.5" fill="#f8f4ea" stroke="#221f1f" stroke-width="2.5"/>').join('')}</svg>
    ${PINOS.map((p) => `<button class="pino" type="button" data-pino="${p.id}">${p.t}</button>`).join('')}
    <p class="g3-carrega">a aquecer a garrafa</p>
    <div class="g3-dicas">
      <p class="g3-dica" hidden>${ICONE.rodar}<span>arrasta para rodar</span></p>
      <p class="g3-abanar" hidden>${ICONE.abanar}<span>abana o telemóvel</span></p>
    </div>`;
  const el = (s) => $(s, caixa);
  const linhas = [...el('.g3-linhas').children], botoes = PINOS.map((p) => el(`[data-pino="${p.id}"]`));
  /* a chama do logótipo (rosa e laranja). «Fogo vivo» como no logótipo: ao trocar de garrafa ou ao abanar o telemóvel,
     o fogo cresce e sai o amarelo de trás do laranja. Com «menos movimento» fica parada. */
  const chama = el('.g3-fogo svg');
  if (reduzido) chama.pauseAnimations();
  let vivoEm = 0;
  const fogoVivo = () => {
    if (reduzido || performance.now() - vivoEm < 1600) return;
    vivoEm = performance.now();
    chama.classList.remove('vivo'); void chama.getBoundingClientRect(); chama.classList.add('vivo');
  };
  chama.addEventListener('animationend', (e) => { if (e.target.classList.contains('cg-vivo0')) chama.classList.remove('vivo'); });
  botoes.forEach((b) => b.addEventListener('click', () => { b.classList.add('visto'); aoPino?.(b.dataset.pino); }));
  PINOS.forEach((p, i) => { botoes[i].style.setProperty('--tx', p.lado < 0 ? '-100%' : '0'); botoes[i].style.setProperty('--rp', `${p.lado * 2}deg`); });

  /* um ponto de pergunta no ecrã: bolinha na borda da garrafa, risco e balão */
  function poePino(i, dx, dy) {
    const p = PINOS[i], gap = Math.min(22, M.w * .04), lw = botoes[i].offsetWidth;
    let ax = dx + p.lado * gap;
    // 23/12: o balão nunca sai do ecrã (em ecrãs estreitos encosta-se à borda da garrafa)
    if (lw) ax = p.lado < 0 ? Math.max(ax, 6 + lw) : Math.min(ax, M.w - 6 - lw);
    botoes[i].style.left = `${ax.toFixed(1)}px`; botoes[i].style.top = `${dy.toFixed(1)}px`;
    linhas[i * 2].setAttribute('d', `M${(dx + p.lado * 2).toFixed(1)} ${dy.toFixed(1)}H${ax.toFixed(1)}`);
    linhas[i * 2 + 1].setAttribute('cx', dx.toFixed(1)); linhas[i * 2 + 1].setAttribute('cy', dy.toFixed(1));
  }

  /* ---------- medidas: a de 100 ml cabe; a de 50 ml fica mais pequena, como na vida real ---------- */
  function medidas() {
    const w = caixa.clientWidth, h = caixa.clientHeight;
    if (w < 20 || h < 20) return null;
    const b = BOT[100], Ht = altura(b), lado = Math.min(150, w * .335);
    // 23/12 (11:38, pedido dele): as garrafas maiores. Os balões do corpo ficam ao lado com 6 px de margem
    // (antes reservava-se mais espaço do que eles ocupam) e a garrafa acaba por cima das dicas de rodar e abanar.
    const gap = Math.min(22, w * .04), balao = Math.max(botoes[1]?.offsetWidth || 0, botoes[2]?.offsetWidth || 0) || 98;
    const DICAS = 78, CIMA = 22;
    const porAltura = Math.min((h * .86) / Ht, (h - DICAS - CIMA) / Ht);
    const porLargura = Math.max((w - 2 * lado) / (2 * b.R), (w / 2 - 6 - gap - balao + 12) / b.R);   // em ecrãs estreitos o balão pode tapar 12 px da borda
    const esc = Math.max(.6, Math.min(porAltura, porLargura));
    // 23/12 (11:50, pedido dele): a garrafa e o fogo sobem uns pixels (havia mais espaço livre em cima do que em baixo),
    // sem a tampa passar a 10 px do topo da caixa
    const base = Math.min(h / 2 + (Ht * esc) / 2 + 4, h - DICAS + 4), subir = Math.max(0, Math.min(18, base - Ht * esc - 10));
    return { w, h, esc, cx: w / 2, base: base - subir };
  }
  function posicionar() {
    const n = medidas();
    if (!n) return;
    M = n;
    const b = BOT[m.ml];
    const plano = el('.g3-plano'), fundo = m.ml === 50 ? 192 : 238, vbH = m.ml === 50 ? 200 : 244;
    const u = (altura(b) * M.esc) / (fundo - 4);
    Object.assign(plano.style, { width: `${100 * u}px`, height: `${vbH * u}px`, top: `${M.base - fundo * u}px` });
    const Ht = altura(BOT[100]), alt = Math.min(1.32 * Ht * M.esc, (M.base + 14) / 1.14), f = alt / 406;
    Object.assign(el('.g3-fogo').style, { width: `${400 * f}px`, left: `${M.cx - 200.5 * f}px`, top: `${M.base + 14 - 468 * f}px` });
    if (T3) { enquadrar(); pinosNoEcra(); return; }
    PINOS.forEach((p, i) => poePino(i, M.cx + p.lado * p.r(b) * M.esc, M.base - p.y(b) * M.esc));
  }

  /* ---------- 3D ---------- */
  async function iniciar3D() {
    let THREE, RoomEnvironment;
    try {
      THREE = await import('three');
      ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js'));
    } catch (e) { semTres(); return; }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { semTres(); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.localClippingEnabled = true;
    const tela = renderer.domElement;
    el('.g3-cena').append(tela);
    tela.style.touchAction = 'none';
    tela.setAttribute('role', 'img');
    tela.setAttribute('aria-label', 'A garrafa em 3D: arrasta para a rodar, toca para dar uma volta');
    const scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
    const luz = new THREE.DirectionalLight(0xffe2b8, 1.3); luz.position.set(-70, 150, 130); scene.add(luz);
    const contra = new THREE.DirectionalLight(0xff8a50, .9); contra.position.set(60, 40, -120); scene.add(contra); // o fogo atrás
    const cam = new THREE.PerspectiveCamera(FOV, 1, 5, 4000);

    const fres = (p) => `pow(1.0-abs(dot(normalize(vNormal),normalize(vViewPosition))),${p})`;
    const vidroM = new THREE.MeshPhysicalMaterial({ color: 0x1d1f1a, roughness: .02, transparent: true, opacity: .1, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.4, depthWrite: false });
    vidroM.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `float fr=${fres('2.5')};gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.06,.065,.055),smoothstep(.15,.9,fr));gl_FragColor.a=mix(.05,.72,fr);\n#include <dithering_fragment>`); };
    vidroM.customProgramCacheKey = () => 'g3-vidro';
    const dentroM = new THREE.MeshPhysicalMaterial({ color: 0x1d1f1a, roughness: .05, transparent: true, opacity: .1, envMapIntensity: .6, depthWrite: false, side: THREE.BackSide });
    dentroM.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `float fr=${fres('3.0')};gl_FragColor.a=mix(.02,.35,fr);\n#include <dithering_fragment>`); };
    dentroM.customProgramCacheKey = () => 'g3-dentro';
    const brilhoM = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: .03, clearcoat: .6, clearcoatRoughness: .02, envMapIntensity: 1, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    brilhoM.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `float fr=${fres('2.0')};gl_FragColor.rgb*=1.0-smoothstep(.05,.55,fr);\n#include <dithering_fragment>`); };
    brilhoM.customProgramCacheKey = () => 'g3-brilho';
    const plano = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
    // espuma: os mm de cima do líquido ficam claros e com bolhinhas (uEspuma de 0 a 1, uAlt em mm)
    const espumaU = { uEspuma: { value: 0 }, uAlt: { value: 0 }, uTurvo: { value: 0 }, uCorEspuma: { value: new THREE.Vector3(1, .97, .9) } };
    const comEspuma = (s, antes = '') => {
      Object.assign(s.uniforms, espumaU);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vObj; uniform float uEspuma; uniform float uAlt; uniform float uTurvo; uniform vec3 uCorEspuma;
float bolhinhas(vec3 p){ vec3 i=floor(p-.5), f=p-i; float d=9.;
  for(int a=0;a<2;a++) for(int b=0;b<2;b++) for(int c=0;c<2;c++){ vec3 g=vec3(float(a),float(b),float(c)), h=i+g;
    vec3 o=fract(sin(vec3(dot(h,vec3(127.1,311.7,74.7)),dot(h,vec3(269.5,183.3,246.1)),dot(h,vec3(113.5,271.9,124.6))))*43758.5453);
    vec3 r=g+o-f; d=min(d,dot(r,r)); }
  return sqrt(d); }`).replace('#include <dithering_fragment>', `${antes}
gl_FragColor.rgb = mix(gl_FragColor.rgb, uCorEspuma, uTurvo * .22); gl_FragColor.a = mix(gl_FragColor.a, .93, uTurvo * .22);
#if NUM_CLIPPING_PLANES > 0
if (uEspuma > .003) {
  float prof = clippingPlanes[0].w - dot(vClipPosition, clippingPlanes[0].xyz);
  if (prof < uAlt * 1.6) {
    float bo = bolhinhas(vObj / 1.25);
    float fo = (1. - smoothstep(uAlt * .45, uAlt, prof + (bo - .5) * uAlt * .9)) * smoothstep(0., .08, uEspuma);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, uCorEspuma * (.8 + .2 * (1. - smoothstep(.15, .7, bo))), fo * .9);
    gl_FragColor.a = mix(gl_FragColor.a, .95, fo);
  }
}
#endif
#include <dithering_fragment>`);
    };
    const liqM = new THREE.MeshPhysicalMaterial({ roughness: .12, clearcoat: .8, clearcoatRoughness: .1, transparent: true, opacity: .7, emissiveIntensity: .3, depthWrite: false, clippingPlanes: [plano] });
    // o lado de dentro do líquido: é o que se vê como superfície quando o plano o corta
    const liqDentroM = new THREE.MeshPhysicalMaterial({ roughness: .1, clearcoat: .6, transparent: true, opacity: .8, emissiveIntensity: .45, depthWrite: false, side: THREE.BackSide, clippingPlanes: [plano] });
    liqM.onBeforeCompile = (s) => comEspuma(s, `float fr=${fres('1.4')};gl_FragColor.rgb*=mix(1.1,.45,smoothstep(.0,.95,fr));gl_FragColor.a=mix(gl_FragColor.a,.9,smoothstep(.25,.95,fr));`);
    liqM.customProgramCacheKey = () => 'g3-liq-espuma';
    liqDentroM.onBeforeCompile = (s) => comEspuma(s);
    liqDentroM.customProgramCacheKey = () => 'g3-liqd-espuma';
    const tampaM = new THREE.MeshPhysicalMaterial({ color: 0x111111, roughness: .42, clearcoat: .35, clearcoatRoughness: .35 });
    const piriM = new THREE.MeshPhysicalMaterial({ color: 0xd3161e, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 });
    const piriSecaM = new THREE.MeshPhysicalMaterial({ color: 0xc42a18, roughness: .5, clearcoat: .5, clearcoatRoughness: .3, emissive: 0x3a0804, emissiveIntensity: .6 });
    const peM = new THREE.MeshPhysicalMaterial({ color: 0x4c8a26, roughness: .45, clearcoat: .4, side: THREE.DoubleSide });
    const peSecoM = new THREE.MeshStandardMaterial({ color: 0x6d6a2a, roughness: .7, side: THREE.DoubleSide });
    // 23/12 (pedido dele): no azeite forte as malaguetas foram tostadas no forno: castanho-avermelhado, em dois tons, e o pé escuro
    const piriTostM = new THREE.MeshPhysicalMaterial({ color: 0x5a220c, roughness: .66, clearcoat: .12, clearcoatRoughness: .5 });
    const piriTost2M = new THREE.MeshPhysicalMaterial({ color: 0x3e1806, roughness: .7, clearcoat: .1, clearcoatRoughness: .5 });
    const peTostM = new THREE.MeshStandardMaterial({ color: 0x2a1c0c, roughness: .8, side: THREE.DoubleSide });
    const louroM = new THREE.MeshStandardMaterial({ color: 0x7c8a34, roughness: .65, side: THREE.DoubleSide });
    const papel = (side) => {
      const mt = new THREE.MeshStandardMaterial({ transparent: true, alphaTest: .5, roughness: side ? .9 : .5, envMapIntensity: .9, side: side || THREE.FrontSide, color: side ? 0xefebe4 : 0xffffff });
      if (side) {
        mt.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n diffuseColor.a *= texture2D( map, vMapUv ).a;\n#endif'); };
        mt.customProgramCacheKey = () => 'g3-verso';
      }
      return mt;
    };
    const mat = { vidroM, dentroM, brilhoM, liqM, liqDentroM, tampaM, piriM, piriSecaM, piriTostM, piriTost2M, peM, peSecoM, peTostM, louroM, rot: papel(), rotV: papel(THREE.BackSide), qr: papel(), qrV: papel(THREE.BackSide) };
    const sc = document.createElement('canvas'); sc.width = sc.height = 128;
    const sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(40,20,16,.55)'); gr.addColorStop(.45, 'rgba(40,20,16,.25)'); gr.addColorStop(1, 'rgba(40,20,16,0)');
    sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
    mat.sombraM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false });

    const loader = new THREE.TextureLoader(), texturas = {};
    const textura = (nome) => (texturas[nome] ||= new Promise((ok, falha) => loader.load(`img/rotulo-${nome}.webp`, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); ok(t);
    }, undefined, falha)));
    try { await Promise.all([textura(m.img), textura('qr')]); } catch (e) { /* segue sem rótulo */ }
    MOLHOS_IMG.forEach((n) => textura(n).catch(() => {}));

    // suporte (desliza na troca) > pivô no meio da garrafa (roda em qualquer sentido) > garrafa (balança e dá voltas)
    const suporte = new THREE.Group(), pivo = new THREE.Group(), garrafa = new THREE.Group();
    pivo.add(garrafa); suporte.add(pivo); scene.add(suporte);
    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat.sombraM);
    sombra.rotation.x = -Math.PI / 2; sombra.position.y = .05;
    suporte.add(sombra);
    // bolhas: pontinhos redondos, no espaço do suporte
    const bg = new THREE.BufferGeometry(), bpos = new Float32Array(NB * 3), btam = new Float32Array(NB);
    bg.setAttribute('position', new THREE.BufferAttribute(bpos, 3).setUsage(THREE.DynamicDrawUsage));
    bg.setAttribute('tam', new THREE.BufferAttribute(btam, 1).setUsage(THREE.DynamicDrawUsage));
    const bolhasM = new THREE.ShaderMaterial({
      uniforms: { esc: { value: 1 }, cor: { value: new THREE.Vector3(1, .97, .9) } },
      vertexShader: 'attribute float tam;uniform float esc;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=tam>0.?projectionMatrix*mv:vec4(2.,2.,2.,1.);gl_PointSize=tam*esc/-mv.z;}',
      fragmentShader: 'uniform vec3 cor;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;float aro=smoothstep(.5,.92,d),luz=1.-smoothstep(.0,.38,length(c-vec2(-.16,-.17))*2.);gl_FragColor=vec4(cor,(.22+.5*aro+.6*luz)*(1.-smoothstep(.9,1.,d)));}',
      transparent: true, depthWrite: false
    });
    const pontos = new THREE.Points(bg, bolhasM);
    pontos.frustumCulled = false; pontos.renderOrder = 2.5;
    suporte.add(pontos);
    T3 = {
      THREE, renderer, scene, cam, garrafa, pivo, suporte, sombra, mat, textura, pop: 0, mexeu: 0, base: 0, plano, pimentos: [],
      liq: { onda: { x: 0, z: 0, vx: 0, vz: 0, wx: 0, wz: 0 } },
      fis: {
        Ms: new THREE.Matrix4(), Mi: new THREE.Matrix4(), MiA: new THREE.Matrix4(), Mc: new THREE.Matrix4(), M2: new THREE.Matrix4(), Mk: new THREE.Matrix4(), Mki: new THREE.Matrix4(),
        q: new THREE.Quaternion(), qA: new THREE.Quaternion(), qT: new THREE.Quaternion(), qI: new THREE.Quaternion(),
        w: new THREE.Vector3(), wA: new THREE.Vector3(), V: new THREE.Vector3(), pn: [0, -1, 0, 0],
        agit: 0, espuma: 0, monte: 0, ag: 0, turvo: 0, tem: false, visc: VISC.aguardente, U: espumaU, tab: new Float32Array(2), chao: 0, teto: 0
      },
      bolhas: { geo: bg, mat: bolhasM, pos: bpos, tam: btam, vida: new Float32Array(NB), sobe: new Float32Array(NB), base: new Float32Array(NB), prox: 0, resto: 0, vivas: 0 },
      ray: new THREE.Raycaster(), ptr: new THREE.Vector2(), vel: { x: 0, y: 0 }, I: new THREE.Quaternion(),
      qa: new THREE.Quaternion(), X: new THREE.Vector3(1, 0, 0), Y: new THREE.Vector3(0, 1, 0),
      v: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]
    };
    await construir();
    posicionar();

    // arrastar roda a garrafa à volta do meio dela; tocar dá uma volta
    let arr = null;
    tela.addEventListener('pointerdown', (e) => {
      try { tela.setPointerCapture(e.pointerId); } catch (er) { /* sem captura */ }
      arr = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), longe: false };
      T3.agarrado = true; T3.vel.x = T3.vel.y = 0;
    });
    tela.addEventListener('pointermove', (e) => {
      if (!arr || T3.troca) return;
      if (!arr.longe && Math.hypot(e.clientX - arr.x0, e.clientY - arr.y0) > 8) {
        arr.longe = true; el('.g3-dica').classList.add('foi'); T3.volta = null;
      }
      const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
      arr.x = e.clientX; arr.y = e.clientY;
      if (!arr.longe) return;
      rodar(dx, dy);
      T3.vel.x = T3.vel.x * .4 + dx * .6; T3.vel.y = T3.vel.y * .4 + dy * .6;
      T3.mexeu = performance.now();
    });
    const larga = (e) => {
      if (!arr) return;
      const toque = !arr.longe && performance.now() - arr.t < 450;
      arr = null; T3.agarrado = false; T3.mexeu = performance.now();
      if (reduzido) T3.vel.x = T3.vel.y = 0;
      if (!toque || T3.troca || e.type === 'pointercancel') return;
      const r = tela.getBoundingClientRect();
      T3.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      T3.ray.setFromCamera(T3.ptr, cam);
      if (T3.ray.intersectObject(garrafa, true).length) darVolta(e.clientX, e.clientY);
    };
    tela.addEventListener('pointerup', larga);
    tela.addEventListener('pointercancel', larga);
    new ResizeObserver(() => posicionar()).observe(caixa);
    el('.g3-plano').classList.add('some');
    caixa.classList.remove('a-acender'); caixa.classList.add('pronto');
    el('.g3-carrega').hidden = true;
    el('.g3-dica').hidden = false;
    ligarAbanar();
    if (visivel) ligar(true);
    // preparado em segundo plano: compila já os desenhos da placa gráfica, para a primeira imagem não engasgar
    else if (renderer.extensions.has('KHR_parallel_shader_compile')) renderer.compileAsync(scene, cam).catch(() => {});
  }
  /* abanar o telemóvel: o acelerómetro empurra a garrafa (uma mola) e agita o que está lá dentro.
     A dica «abana o telemóvel» aparece por baixo de «arrasta para rodar» e vai-se quando se sente o primeiro abanão.
     No iPhone é preciso licença: se ao fim de 1,5 s não chegou nada, a dica passa a botão que a pede. */
  function ligarAbanar() {
    if (reduzido || !('DeviceMotionEvent' in window)) return;
    const A = T3.abano = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, ax: 0, ay: 0, az: 0, g: null, t: 0, sentiu: false };
    const dica = el('.g3-abanar'), txt = dica.querySelector('span');
    const vaiSe = (ms) => setTimeout(() => dica.classList.add('foi'), ms);
    const ouvir = (e) => {
      let x, y, z;
      const a = e.acceleration;
      if (a && a.x != null) { x = a.x; y = a.y; z = a.z || 0; } else {
        const g = e.accelerationIncludingGravity;
        if (!g || g.x == null) return;
        // sem a aceleração limpa: tira a gravidade com um filtro lento
        if (!A.g) A.g = { x: g.x, y: g.y, z: g.z || 0 };
        A.g.x += (g.x - A.g.x) * .08; A.g.y += (g.y - A.g.y) * .08; A.g.z += ((g.z || 0) - A.g.z) * .08;
        x = g.x - A.g.x; y = g.y - A.g.y; z = (g.z || 0) - A.g.z;
      }
      // com o telemóvel deitado, os eixos do aparelho rodam em relação ao ecrã
      const th = (((screen.orientation && screen.orientation.angle) ?? window.orientation) || 0) * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
      A.ax = x * c - y * sn; A.ay = x * sn + y * c; A.az = z; A.t = performance.now();
      if (!A.sentiu && Math.hypot(x, y, z) > 2.5) { A.sentiu = true; dica.classList.add('foi'); }
      if (Math.hypot(x, y, z) > 9) fogoVivo();   // um abanão a sério: o fogo cresce
    };
    addEventListener('devicemotion', ouvir);
    dica.hidden = false;
    if (typeof DeviceMotionEvent.requestPermission !== 'function') return;
    const pedir = async () => {
      if (!dica.classList.contains('pede')) return;
      dica.classList.remove('pede'); dica.removeAttribute('role'); dica.removeAttribute('tabindex');
      try {
        if (await DeviceMotionEvent.requestPermission() === 'granted') {
          vibra(10);
          // com licença e mesmo assim calado: esta página não chega ao acelerómetro (por exemplo dentro de outra página)
          setTimeout(() => { if (!A.t) { txt.textContent = 'aqui não dá para abanar'; vaiSe(3500); } }, 1500);
        } else { txt.textContent = 'sem licença para abanar'; vaiSe(3500); }
      } catch (er) { dica.classList.add('foi'); }
    };
    setTimeout(() => {
      if (A.t) return;
      dica.classList.add('pede'); dica.setAttribute('role', 'button'); dica.tabIndex = 0;
    }, 1500);
    dica.addEventListener('click', pedir);
    dica.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pedir(); } });
  }
  function semTres() { caixa.classList.remove('a-acender'); el('.g3-carrega').textContent = 'Sem 3D neste aparelho: fica a garrafa desenhada.'; }
  function rodar(dx, dy) {
    const { qa, X, Y, pivo } = T3, k = .0105;
    qa.setFromAxisAngle(Y, dx * k); pivo.quaternion.premultiply(qa);
    qa.setFromAxisAngle(X, dy * k); pivo.quaternion.premultiply(qa);
  }

  function perfil(b) {
    const { THREE } = T3, p = [], v = (x, y) => p.push(new THREE.Vector2(x, y));
    v(0, 0);
    const rr = 2.4;
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * Math.PI / 2; v(b.R - rr + Math.cos(a) * rr, rr + Math.sin(a) * rr); }
    v(b.R, b.Hs);
    const top = b.Hs + b.Sh - 1.6, P0 = [b.R, b.Hs], P1 = [b.R, b.Hs + (top - b.Hs) * .5], P2 = [b.nR + (b.R - b.nR) * .12, b.Hs + (top - b.Hs) * .8], P3 = [b.nR, top];
    for (let i = 1; i <= 28; i++) {
      const t = i / 28, u = 1 - t;
      v(u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0], u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1]);
    }
    v(b.nR, b.Hs + b.Sh + 4); v(b.nR - 1.4, b.Hs + b.Sh + 4);
    return p;
  }
  function raioEm(pts, y) {
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], c = pts[i]; if ((a.y - y) * (c.y - y) <= 0 && a.y !== c.y) return a.x + (c.x - a.x) * (y - a.y) / (c.y - a.y); }
    return 0;
  }

  /* Varre uma curva com um raio que muda pelo caminho e fecha as duas pontas em redondo. */
  function varrer(curva, raio, { N = 26, A = 18, ini = 1, fim = 1, rugas = null } = {}) {
    const { THREE } = T3, fr = curva.computeFrenetFrames(N, false), Q = new THREE.Vector3(), aneis = [];
    const r0 = raio(0), r1 = raio(1), T0 = curva.getTangentAt(0), T1 = curva.getTangentAt(1);
    for (let k = 6; k >= 1; k--) { const f = (k / 6) * Math.PI / 2; aneis.push([curva.getPointAt(0).addScaledVector(T0, -r0 * ini * Math.sin(f)), r0 * Math.cos(f), 0, 0]); }
    for (let i = 0; i <= N; i++) aneis.push([curva.getPointAt(i / N), raio(i / N), i, i / N]);
    for (let k = 1; k <= 6; k++) { const f = (k / 6) * Math.PI / 2; aneis.push([curva.getPointAt(1).addScaledVector(T1, r1 * fim * Math.sin(f)), r1 * Math.cos(f), N, 1]); }
    const pos = [], idx = [];
    aneis.forEach(([c, r, i, t]) => {
      const n = fr.normals[i], bi = fr.binormals[i];
      for (let j = 0; j <= A; j++) {
        const th = (j / A) * Math.PI * 2, rr = r * (rugas ? rugas(th, t) : 1);
        Q.copy(c).addScaledVector(n, Math.cos(th) * rr).addScaledVector(bi, Math.sin(th) * rr);
        pos.push(Q.x, Q.y, Q.z);
      }
    });
    for (let k = 0; k < aneis.length - 1; k++) for (let j = 0; j < A; j++) { const a = k * (A + 1) + j, b = a + A + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    // a costura (primeira e última coluna) fica com a mesma normal, para não se ver um risco
    const nm = g.attributes.normal;
    for (let k = 0; k < aneis.length; k++) {
      const a = k * (A + 1), b = a + A;
      Q.set(nm.getX(a) + nm.getX(b), nm.getY(a) + nm.getY(b), nm.getZ(a) + nm.getZ(b)).normalize();
      nm.setXYZ(a, Q.x, Q.y, Q.z); nm.setXYZ(b, Q.x, Q.y, Q.z);
    }
    return g;
  }

  /* Uma malagueta redondinha, no estilo da malagueta 3D da mascote: corpo gordinho de ponta redonda,
     um capuz verde de cinco bicos a abraçar o ombro e o pé grosso, enrolado como o tufo do bebé.
     A origem é o ombro; o corpo desce em -y. Leva também as «bolas» que a física usa para ela chocar. */
  const PEP = [[0, .84], [.16, 1], [.5, .96], [.8, .74], [1, .5]];
  const perfilR = (t) => {
    for (let i = 1; i < PEP.length; i++) if (t <= PEP[i][0]) {
      const [t0, r0] = PEP[i - 1], [t1, r1] = PEP[i], s = (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2;
      return r0 + (r1 - r0) * s;
    }
    return PEP[PEP.length - 1][1];
  };
  /* 23/12 (pedido dele): as secas dos azeites são malaguetas velhas, engelhadas: achatadas, com vincos ao comprido e de través.
     Igual nos dois azeites; no forte só muda a cor (tostadas). Junto ao pé os vincos desaparecem, para o capuz assentar. */
  const engelhada = (torce) => (th, t) => {
    const k = Math.min(1, t / .16);
    return 1 + k * (-.14 * Math.cos(2 * th + torce) + .085 * Math.sin(5 * th + t * 9 + torce) * (1 - t * .4) + .04 * Math.sin(7 * th - t * 15));
  };
  function malagueta(len, { seca = false, tostada = 0, gordura = 1, curva = .3, torce = 0 } = {}) {
    const { THREE, mat } = T3, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const esp = new THREE.CatmullRomCurve3(Array.from({ length: 6 }, (_, i) => {
      const t = i / 5;
      return V3(Math.sin(t * t * 1.5) * len * curva * .6, -t * len, Math.sin(t * 2.2 + torce) * len * .03);
    }));
    const R = len * .2 * gordura, rb = (t) => R * perfilR(t), r0 = rb(0);
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(varrer(esp, rb, { N: 30, A: seca ? 32 : 22, ini: .6, rugas: seca ? engelhada(torce) : null }), tostada ? (tostada === 1 ? mat.piriTostM : mat.piriTost2M) : seca ? mat.piriSecaM : mat.piriM));
    const verde = tostada ? mat.peTostM : seca ? mat.peSecoM : mat.peM;
    // capuz: segue a forma do ombro, um nadinha por fora, e desce em cinco bicos
    const cp = [], ci = [], A2 = 40, J = 7;
    for (let j = 0; j <= A2; j++) {
      const th = (j / A2) * Math.PI * 2, bico = Math.pow(.5 + .5 * Math.cos(5 * th + torce), 1.5), fim = Math.PI * (.4 + .36 * bico);
      for (let u = 0; u <= J; u++) {
        const f = (u / J) * fim, k = 1.015 + .11 * (1 - Math.pow(u / J, 3));
        let rr, y;
        if (f <= Math.PI / 2) { rr = r0 * Math.sin(f); y = r0 * .6 * Math.cos(f) * k; } else { y = -(f - Math.PI / 2) * r0; rr = rb(Math.min(1, -y / len)); }
        cp.push(Math.cos(th) * rr * k, y + r0 * .3 * Math.exp(-Math.pow(f / .5, 2)), Math.sin(th) * rr * k);
      }
    }
    for (let j = 0; j < A2; j++) for (let u = 0; u < J; u++) { const a = j * (J + 1) + u, b = a + J + 1; ci.push(a, b, a + 1, a + 1, b, b + 1); }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3)); cg.setIndex(ci); cg.computeVertexNormals();
    grp.add(new THREE.Mesh(cg, verde));
    // pé: nasce grosso no meio do capuz, afina e enrola
    const az = torce, ca = Math.cos(az), sa = Math.sin(az);
    const pe = new THREE.CatmullRomCurve3([[0, .3], [.05, .88], [.4, 1.32], [.9, 1.34], [1.15, .98], [1.06, .68]].map(([x, y]) => V3(x * r0 * ca, y * r0, x * r0 * sa)));
    grp.add(new THREE.Mesh(varrer(pe, (t) => r0 * (.36 - .13 * t), { N: 18, A: 12, ini: .3 }), verde));
    // bolas para chocar: cinco ao longo do corpo e duas no pé
    const bolas = [.08, .32, .56, .78, .97].map((t) => [esp.getPointAt(t), rb(t) * 1.05]);
    bolas.push([V3(.14 * r0 * ca, .95 * r0, .14 * r0 * sa), r0 * .6], [V3(.86 * r0 * ca, 1.02 * r0, .86 * r0 * sa), r0 * .58]);
    grp.userData.bolas = bolas;
    return grp;
  }
  function louro(len) {
    const { THREE } = T3, s = new THREE.Shape(), V3 = (x, y) => new THREE.Vector3(x, y, 0);
    s.moveTo(0, 0); s.quadraticCurveTo(len * .3, len * .5, 0, len); s.quadraticCurveTo(-len * .3, len * .5, 0, 0);
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(new THREE.ShapeGeometry(s, 12), T3.mat.louroM));
    grp.userData.bolas = [[V3(0, len * .12), 1.3], [V3(0, len * .37), 1.6], [V3(0, len * .63), 1.6], [V3(0, len * .88), 1.3], [V3(len * .1, len * .5), 1.4], [V3(-len * .1, len * .5), 1.4]];
    return grp;
  }
  function autocolante(tex, larg, b, y, ang, mt, mtV) {
    const { THREE } = T3;
    const alt = larg * (tex.image.height / tex.image.width), Rl = b.R + .16, th = larg / Rl;
    const geo = new THREE.CylinderGeometry(Rl, Rl, alt, 72, 1, true, ang - th / 2, th);
    mt.map = tex; mtV.map = tex; mt.needsUpdate = true; mtV.needsUpdate = true;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, mt), new THREE.Mesh(geo, mtV));
    g.position.y = y === 'fundo' ? 3.6 + alt / 2 : y;
    return g;
  }
  async function construir() {
    const { THREE, garrafa, pivo, mat } = T3, b = BOT[m.ml], eu = m;
    const [tr, tq] = await Promise.all([T3.textura(m.img).catch(() => null), T3.textura('qr').catch(() => null)]);
    if (eu !== m) return;
    garrafa.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    garrafa.clear();
    const Hc = altura(b) / 2;
    pivo.position.y = Hc; garrafa.position.y = -Hc; T3.Hc = Hc;
    T3.sombra.scale.set(b.R * 3, b.R * 3, 1);
    const pts = perfil(b), gg = new THREE.LatheGeometry(pts, 96);
    const vidro = new THREE.Mesh(gg, mat.vidroM); vidro.renderOrder = 3;
    const dentro = new THREE.Mesh(gg, mat.dentroM); dentro.renderOrder = 1; dentro.scale.set(.94, 1, .94);
    const brilho = new THREE.Mesh(gg, mat.brilhoM); brilho.renderOrder = 4;
    const fundo = new THREE.Mesh(new THREE.CylinderGeometry(b.R - 1.2, b.R - 1.2, 2.2, 64), mat.dentroM);
    fundo.position.y = 1.2; fundo.renderOrder = 1;
    // o líquido é o volume todo de dentro, cortado por um plano horizontal no mundo: fica sempre em baixo, com ar em cima
    const topoI = b.Hs + b.Sh + 3.5, nivel = b.Hs + b.Sh * .05, lp = [new THREE.Vector2(0, 2.4)];
    const rDentro = (y) => Math.max(raioEm(pts, Math.min(Math.max(y, 2.6), b.Hs + b.Sh + 3.9)) - 1.3, .5);
    for (let i = 0; i <= 40; i++) { const y = 2.4 + (topoI - 2.4) * i / 40; lp.push(new THREE.Vector2(rDentro(y), y)); }
    lp.push(new THREE.Vector2(0, topoI));
    const lg = new THREE.LatheGeometry(lp, 72);
    const liq = new THREE.Mesh(lg, mat.liqM); liq.renderOrder = 2;
    const liqDentro = new THREE.Mesh(lg, mat.liqDentroM); liqDentro.renderOrder = 2;
    const [c1, c2, op] = LIQ[m.id];
    mat.liqM.color.set(c1); mat.liqM.emissive.set(c2); mat.liqM.opacity = op;
    mat.liqDentroM.color.set(c1); mat.liqDentroM.emissive.set(c2);
    // amostras do volume de dentro, para saber a que altura fica o líquido seja qual for a posição
    let semA = 11; const rndA = () => ((semA = (semA * 16807) % 2147483647) / 2147483647);
    const am = [];
    while (am.length < 2400) { const x = (rndA() * 2 - 1) * b.R, z = (rndA() * 2 - 1) * b.R, y = 2.4 + rndA() * (topoI - 2.4); if (Math.hypot(x, z) <= rDentro(y)) am.push(x, y, z); }
    let abaixo = 0; for (let j = 1; j < am.length; j += 3) if (am[j] < nivel) abaixo++;
    Object.assign(T3.liq, { amostras: new Float32Array(am), ys: new Float32Array(am.length / 3), ord: new Float32Array(am.length / 3), frac: abaixo / (am.length / 3) });
    const c0 = b.Hs + b.Sh;
    const anel = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [b.rR - .3, 0], [b.rR, .5], [b.rR, b.rH - .6], [b.rR - .6, b.rH], [0, b.rH]].map((a) => new THREE.Vector2(a[0], a[1])), 64), mat.tampaM);
    anel.position.y = c0;
    const topo = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [b.kR, 0], [b.kR, b.kH - 1], [b.kR - .5, b.kH - .2], [b.kR - 1.3, b.kH], [0, b.kH]].map((a) => new THREE.Vector2(a[0], a[1])), 64), mat.tampaM);
    topo.position.y = c0 + b.rH;
    const n = 56, estrias = new THREE.InstancedMesh(new THREE.BoxGeometry(.9, b.kH - 1.6, .7), mat.tampaM, n), o = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; o.position.set(Math.sin(a) * (b.kR + .05), c0 + b.rH + (b.kH - 1.6) / 2, Math.cos(a) * (b.kR + .05)); o.rotation.y = a; o.updateMatrix(); estrias.setMatrixAt(i, o.matrix); }
    garrafa.add(fundo, dentro, liqDentro, liq, vidro, brilho, anel, topo, estrias);
    // rótulo à frente; QR atrás, com a parte de baixo alinhada com a do rótulo
    const meio = 2.4 + (b.Hs - 2.4) * .5, altR = tr ? b.rot * (tr.image.height / tr.image.width) : 50;
    if (tr) garrafa.add(autocolante(tr, b.rot, b, meio, 0, mat.rot, mat.rotV));
    if (tq) garrafa.add(autocolante(tq, b.qr, b, meio - altR / 2 + b.qr * (tq.image.height / tq.image.width) / 2, Math.PI, mat.qr, mat.qrV));
    // física: o perfil de dentro em tabela (de meio em meio mm), o feitio deste líquido, tudo sossegado
    const F = T3.fis, B = T3.bolhas;
    F.tab = Float32Array.from({ length: Math.ceil(topoI * 2) + 2 }, (_, i) => rDentro(i / 2));
    F.chao = 2.8; F.teto = topoI - .3; F.visc = VISC[m.dentro] || VISC.aguardente;
    F.agit = F.espuma = F.monte = F.ag = F.turvo = 0;
    Object.assign(T3.liq.onda, { x: 0, z: 0, vx: 0, vz: 0, wx: 0, wz: 0 });
    B.vida.fill(0); B.tam.fill(0); B.vivas = 0; B.geo.attributes.tam.needsUpdate = true;
    // a espuma é o líquido muito aclarado
    const hx = parseInt(c1.slice(1), 16), clara = (v, k) => v + ((hx >> k & 255) / 255 - v) * .22;
    F.U.uCorEspuma.value.set(clara(1, 16), clara(.98, 8), clara(.93, 0));
    B.mat.uniforms.cor.value.copy(F.U.uCorEspuma.value);
    pivo.quaternion.identity();
    garrafa.updateMatrix(); pivo.updateMatrix();
    F.Ms.multiplyMatrices(pivo.matrix, garrafa.matrix); F.Mi.copy(F.Ms).invert(); F.q.multiplyQuaternions(pivo.quaternion, garrafa.quaternion);
    // malaguetas: a maior parte boia (fica junto ao ar), uma ou outra vai ao fundo; e cada uma boia à sua maneira
    T3.pimentos = [];
    let sem = m.dentro === 'forte' ? 7 : m.dentro === 'leve' ? 3 : 5;
    const rnd = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);
    const poe = (g, y0, y1, raio) => {
      const a = rnd() * 6.283, r = raio * Math.sqrt(rnd());
      g.position.set(Math.cos(a) * r, y0 + rnd() * (y1 - y0), Math.sin(a) * r); g.rotation.set(rnd() * 6.283, rnd() * 6.283, rnd() * 6.283);
    };
    // cinco bolas do corpo (do ombro ao bico) e duas no pé: deitada, de pé para cima ou de bico para cima
    const feitio = (k, afunda) => {
      const Bo = afunda ? -(15 + rnd() * 9) : 24 + rnd() * 18, j = k % 3, pe = j === 1 ? 1.5 : j === 2 ? .5 : 1;
      return [...(j === 0 ? [1, 1, 1, 1, 1] : j === 1 ? [1.5, 1.25, 1, .75, .45] : [.5, .8, 1, 1.2, 1.45]).map((f) => Bo * f), Bo * pe, Bo * pe];
    };
    if (m.dentro === 'aguardente') {
      const p = malagueta(26, { curva: .3, torce: .6 });
      poe(p, nivel - 20, nivel - 14, b.R * .25);
      corpo(p, feitio(1, false));
    } else {
      const k = m.dentro === 'forte' ? 13 : 8;
      for (let i = 0; i < k; i++) {
        const p = malagueta(15 + (i % 3) * 2, { seca: true, tostada: m.dentro === 'forte' ? 1 + (i % 2) : 0, gordura: 1.05, curva: .2 + (i % 4) * .07, torce: i * 1.3 }), afunda = i % 4 === 3;
        poe(p, afunda ? 7 : nivel - 26, afunda ? 16 : nivel - 6, b.R * .55);
        corpo(p, feitio(i, afunda));
      }
      if (m.dentro === 'leve') { const f = louro(28); poe(f, 6, 12, b.R * .4); corpo(f, -12); }
    }
    // já assentes quando aparecem: corre a física uns segundos antes de mostrar
    simular(0, 0);
    F.Mk.copy(F.Ms); F.Mki.copy(F.Mi);
    for (let i = 0; i < 300; i++) passo(1 / 60, i / 60);
    T3.pimentos.forEach((p) => p.v.fill(0));
    escrever();
    F.tem = false;
  }
  /* ---------- física: o líquido fica em baixo e faz espuma; as malaguetas são corpos que chocam ----------
     Tudo no espaço do suporte (a garrafa roda aí dentro; para cima é sempre o y).
     Cada malagueta é um punhado de bolas presas umas às outras (corpo rígido por «shape matching»):
     as bolas não atravessam o vidro nem as bolas das outras, e a malagueta roda e anda com elas. */
  const NB = 150;
  /* kd: quanto o líquido trava as malaguetas; sobe/some: bolhas e espuma; mola/amort: a superfície a voltar ao nível;
     arrasta: quanto a superfície se inclina ao rodar; atraso: segundos que demora a reagir; pica: ondinhas ao chocalhar;
     turb: remoinhos que mexem as malaguetas.
     23/12 (pedido dele): o azeite é viscoso. A superfície reage com atraso, volta devagar e quase sem balançar,
     e as malaguetas vão mais travadas. A aguardente e o rum ficam como estavam (ele gosta). */
  const VISC = {
    aguardente: { kd: 3.2, sobe: 1, some: 1, mola: 90, amort: 3.4, arrasta: .5, atraso: 0, pica: 1, turb: 1 },
    leve: { kd: 7, sobe: .35, some: 2, mola: 26, amort: 8.5, arrasta: .16, atraso: .22, pica: .35, turb: .4 },
    forte: { kd: 7, sobe: .35, some: 2, mola: 26, amort: 8.5, arrasta: .16, atraso: .22, pica: .35, turb: .4 }
  };
  const raioTab = (F, y) => { const i = Math.round(y * 2); return F.tab[i < 0 ? 0 : i >= F.tab.length ? F.tab.length - 1 : i]; };

  function corpo(grp, boia) {
    const { THREE, garrafa } = T3, F = T3.fis, b = grp.userData.bolas, n = b.length;
    const p = {
      grp, n, r: new Float32Array(n), q0: new Float32Array(n * 3), x: new Float32Array(n * 3), xa: new Float32Array(n * 3),
      v: new Float32Array(n * 3), vf: new Float32Array(n * 3), boia: Float32Array.from(b, (_, i) => (typeof boia === 'number' ? boia : boia[i])),
      c0: new THREE.Vector3(), c: [0, 0, 0], rot: [0, 0, 0, 1], R: 0, fase: T3.pimentos.length * 2.4
    };
    b.forEach(([pt, r], i) => { p.r[i] = r; p.c0.addScaledVector(pt, 1 / n); });
    garrafa.add(grp); grp.updateMatrix();
    const M = F.M2.multiplyMatrices(F.Ms, grp.matrix), V = F.V;
    b.forEach(([pt], i) => {
      p.q0[i * 3] = pt.x - p.c0.x; p.q0[i * 3 + 1] = pt.y - p.c0.y; p.q0[i * 3 + 2] = pt.z - p.c0.z;
      p.R = Math.max(p.R, Math.hypot(p.q0[i * 3], p.q0[i * 3 + 1], p.q0[i * 3 + 2]) + p.r[i]);
      V.copy(pt).applyMatrix4(M); p.x[i * 3] = V.x; p.x[i * 3 + 1] = V.y; p.x[i * 3 + 2] = V.z;
    });
    F.qT.copy(F.q).multiply(grp.quaternion).toArray(p.rot);
    ajustar(p);
    T3.pimentos.push(p);
    return p;
  }

  /* o corpo volta à sua forma: acha a rotação que melhor encaixa a forma de repouso nas bolas (Müller, 2016) */
  function ajustar(p) {
    const { x, q0, n, rot } = p;
    let cx = 0, cy = 0, cz = 0;
    for (let j = 0; j < n * 3; j += 3) { cx += x[j]; cy += x[j + 1]; cz += x[j + 2]; }
    cx /= n; cy /= n; cz /= n;
    let a00 = 0, a01 = 0, a02 = 0, a10 = 0, a11 = 0, a12 = 0, a20 = 0, a21 = 0, a22 = 0;
    for (let j = 0; j < n * 3; j += 3) {
      const dx = x[j] - cx, dy = x[j + 1] - cy, dz = x[j + 2] - cz, ux = q0[j], uy = q0[j + 1], uz = q0[j + 2];
      a00 += dx * ux; a01 += dx * uy; a02 += dx * uz; a10 += dy * ux; a11 += dy * uy; a12 += dy * uz; a20 += dz * ux; a21 += dz * uy; a22 += dz * uz;
    }
    let qx = rot[0], qy = rot[1], qz = rot[2], qw = rot[3];
    let r00, r01, r02, r10, r11, r12, r20, r21, r22;
    const matriz = () => {
      r00 = 1 - 2 * (qy * qy + qz * qz); r01 = 2 * (qx * qy - qz * qw); r02 = 2 * (qx * qz + qy * qw);
      r10 = 2 * (qx * qy + qz * qw); r11 = 1 - 2 * (qx * qx + qz * qz); r12 = 2 * (qy * qz - qx * qw);
      r20 = 2 * (qx * qz - qy * qw); r21 = 2 * (qy * qz + qx * qw); r22 = 1 - 2 * (qx * qx + qy * qy);
    };
    for (let it = 0; it < 6; it++) {
      matriz();
      const den = Math.abs(r00 * a00 + r10 * a10 + r20 * a20 + r01 * a01 + r11 * a11 + r21 * a21 + r02 * a02 + r12 * a12 + r22 * a22) + 1e-9;
      const ox = ((r10 * a20 - r20 * a10) + (r11 * a21 - r21 * a11) + (r12 * a22 - r22 * a12)) / den;
      const oy = ((r20 * a00 - r00 * a20) + (r21 * a01 - r01 * a21) + (r22 * a02 - r02 * a22)) / den;
      const oz = ((r00 * a10 - r10 * a00) + (r01 * a11 - r11 * a01) + (r02 * a12 - r12 * a02)) / den;
      const w = Math.hypot(ox, oy, oz);
      if (w < 1e-7) break;
      const s = Math.sin(w / 2) / w, cw = Math.cos(w / 2), bx = ox * s, by = oy * s, bz = oz * s;
      const nx = cw * qx + bx * qw + by * qz - bz * qy, ny = cw * qy - bx * qz + by * qw + bz * qx, nz = cw * qz + bx * qy - by * qx + bz * qw, nw = cw * qw - bx * qx - by * qy - bz * qz;
      const l = Math.hypot(nx, ny, nz, nw) || 1;
      qx = nx / l; qy = ny / l; qz = nz / l; qw = nw / l;
    }
    matriz();
    rot[0] = qx; rot[1] = qy; rot[2] = qz; rot[3] = qw;
    for (let j = 0; j < n * 3; j += 3) {
      const ux = q0[j], uy = q0[j + 1], uz = q0[j + 2];
      x[j] = cx + r00 * ux + r01 * uy + r02 * uz; x[j + 1] = cy + r10 * ux + r11 * uy + r12 * uz; x[j + 2] = cz + r20 * ux + r21 * uy + r22 * uz;
    }
    p.c[0] = cx; p.c[1] = cy; p.c[2] = cz;
  }

  /* as bolas ficam dentro do vidro (a conta faz-se no espaço da garrafa, onde ela é um perfil a rodar) */
  function conter(p) {
    const F = T3.fis, e = F.Mk.elements, ei = F.Mki.elements, { x, r, n } = p;
    for (let i = 0, j = 0; i < n; i++, j += 3) {
      const X = x[j], Y = x[j + 1], Z = x[j + 2], ri = r[i];
      let lx = ei[0] * X + ei[4] * Y + ei[8] * Z + ei[12], ly = ei[1] * X + ei[5] * Y + ei[9] * Z + ei[13], lz = ei[2] * X + ei[6] * Y + ei[10] * Z + ei[14], mudou = false;
      if (ly < F.chao + ri) { ly = F.chao + ri; mudou = true; } else if (ly > F.teto - ri) { ly = F.teto - ri; mudou = true; }
      const lim = Math.max(.3, Math.min(raioTab(F, ly - .7 * ri), raioTab(F, ly), raioTab(F, ly + .7 * ri)) - .8 - ri), d = Math.hypot(lx, lz);
      if (d > lim) { const k = lim / d; lx *= k; lz *= k; mudou = true; }
      if (mudou) { x[j] = e[0] * lx + e[4] * ly + e[8] * lz + e[12]; x[j + 1] = e[1] * lx + e[5] * ly + e[9] * lz + e[13]; x[j + 2] = e[2] * lx + e[6] * ly + e[10] * lz + e[14]; }
    }
  }

  /* um passo curto: forças do líquido, depois choques e forma */
  function passo(h, t) {
    const F = T3.fis, ps = T3.pimentos, ag = F.ag, nx = F.pn[0], ny = F.pn[1], nz = F.pn[2], pc = F.pn[3];
    const kL = 1 - Math.exp(-h * F.visc.kd), kA = 1 - Math.exp(-h * .4), G = 1400, vmax = 230, turb = (ag * ag * 1300 + 1.2) * h * F.visc.turb, leva2 = ag * ag * 800 * h * F.visc.turb;
    for (const p of ps) {
      const { x, xa, v, vf, r, boia, n } = p;
      for (let i = 0, j = 0; i < n; i++, j += 3) {
        const prof = nx * x[j] + ny * x[j + 1] + nz * x[j + 2] + pc;          // mm para dentro do líquido
        const d = Math.min(1, Math.max(0, (prof + r[i]) / (2 * r[i]))), k = kL * d + kA * (1 - d), leva = .4 * d;
        // o líquido trava-a e leva-a um pouco consigo; boia ou afunda; fora do líquido cai
        v[j] += (vf[j] * leva - v[j]) * k; v[j + 1] += (vf[j + 1] * leva - v[j + 1]) * k; v[j + 2] += (vf[j + 2] * leva - v[j + 2]) * k;
        v[j + 1] += (boia[i] * d - G * (1 - d)) * h;
        // remoinhos: quase nada em sossego, muitos ao chocalhar (cada bola leva o seu, para a malagueta rodar)
        const f = turb * d, o = p.fase + i * 1.9;
        v[j] += f * Math.sin(t * 9.1 + o); v[j + 1] += f * Math.sin(t * 7.3 + o * 1.7 + 1); v[j + 2] += f * Math.cos(t * 8.2 + o * 2.3);
        if (leva2) { const g = leva2 * d, u = p.fase * 1.3; v[j] += g * Math.sin(t * 2.9 + u); v[j + 1] += g * Math.sin(t * 2.3 + u * 1.9 + 2); v[j + 2] += g * Math.cos(t * 3.4 + u * .7); }
        const vv = Math.hypot(v[j], v[j + 1], v[j + 2]);
        if (vv > vmax) { const s = vmax / vv; v[j] *= s; v[j + 1] *= s; v[j + 2] *= s; }
        xa[j] = x[j]; xa[j + 1] = x[j + 1]; xa[j + 2] = x[j + 2];
        x[j] += v[j] * h; x[j + 1] += v[j + 1] * h; x[j + 2] += v[j + 2] * h;
      }
    }
    for (let it = 0, its = ag > .15 ? 7 : 4; it < its; it++) {
      for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) {
        const A = ps[a], B = ps[b], lim = A.R + B.R + 5;
        if (Math.hypot(A.c[0] - B.c[0], A.c[1] - B.c[1], A.c[2] - B.c[2]) > lim) continue;
        for (let i = 0, ia = 0; i < A.n; i++, ia += 3) for (let j = 0, jb = 0; j < B.n; j++, jb += 3) {
          const ex = A.x[ia] - B.x[jb], ey = A.x[ia + 1] - B.x[jb + 1], ez = A.x[ia + 2] - B.x[jb + 2], min = A.r[i] + B.r[j], d2 = ex * ex + ey * ey + ez * ez;
          if (d2 >= min * min || d2 < 1e-8) continue;
          const d = Math.sqrt(d2), s = (min - d) / d * .5;
          A.x[ia] += ex * s; A.x[ia + 1] += ey * s; A.x[ia + 2] += ez * s; B.x[jb] -= ex * s; B.x[jb + 1] -= ey * s; B.x[jb + 2] -= ez * s;
        }
      }
      for (const p of ps) { conter(p); ajustar(p); }
    }
    for (const p of ps) {
      const { x, xa, v, n } = p;
      for (let j = 0; j < n * 3; j += 3) {
        v[j] = (x[j] - xa[j]) / h; v[j + 1] = (x[j + 1] - xa[j + 1]) / h; v[j + 2] = (x[j + 2] - xa[j + 2]) / h;
        const vv = Math.hypot(v[j], v[j + 1], v[j + 2]);
        if (vv > 320) { const s = 320 / vv; v[j] *= s; v[j + 1] *= s; v[j + 2] *= s; }
      }
    }
  }

  /* põe cada malagueta (o desenho) onde as bolas dela estão */
  function escrever() {
    const F = T3.fis, qI = F.qI.copy(F.q).invert();
    for (const p of T3.pimentos) {
      F.qT.fromArray(p.rot);
      F.V.copy(p.c0).applyQuaternion(F.qT);
      p.grp.position.set(p.c[0] - F.V.x, p.c[1] - F.V.y, p.c[2] - F.V.z).applyMatrix4(F.Mi);
      p.grp.quaternion.copy(qI).multiply(F.qT);
    }
  }

  /* bolhas: nascem ao chocalhar, sobem, ficam a boiar como espuma e vão rebentando */
  function borbulhar(dt) {
    const F = T3.fis, B = T3.bolhas, { pos, tam, vida, sobe, base } = B, ag = F.ag, a = T3.liq.amostras;
    const e = F.Ms.elements, ei = F.Mi.elements, nx = F.pn[0], ny = F.pn[1], nz = F.pn[2], pc = F.pn[3];
    let nasce = ag * ag * 240 * dt + B.resto;
    B.resto = nasce % 1; nasce = Math.floor(nasce);
    if (!nasce && !B.vivas) return;
    for (let k = 0; k < nasce; k++) {
      const s = ((Math.random() * (a.length / 3)) | 0) * 3;
      const X = e[0] * a[s] + e[4] * a[s + 1] + e[8] * a[s + 2] + e[12], Y = e[1] * a[s] + e[5] * a[s + 1] + e[9] * a[s + 2] + e[13], Z = e[2] * a[s] + e[6] * a[s + 1] + e[10] * a[s + 2] + e[14];
      if (nx * X + ny * Y + nz * Z + pc < 1) continue;
      const i = B.prox = (B.prox + 1) % NB;
      pos[i * 3] = X; pos[i * 3 + 1] = Y; pos[i * 3 + 2] = Z;
      base[i] = .5 + Math.random() * Math.random() * 1.6; sobe[i] = (22 + Math.random() * 40) * F.visc.sobe; vida[i] = (.9 + Math.random() * 3.2) * F.visc.some;
    }
    B.vivas = 0;
    const mexe = ag * 70 * dt;
    for (let i = 0, j = 0; i < NB; i++, j += 3) {
      if (vida[i] <= 0) { tam[i] = 0; continue; }
      let X = pos[j], Y = pos[j + 1] + sobe[i] * dt * (1 - .6 * ag), Z = pos[j + 2], tm = base[i];
      if (mexe) { X += (Math.random() - .5) * mexe; Y += (Math.random() - .5) * mexe; Z += (Math.random() - .5) * mexe; }
      // não passa da superfície: fica ali, maior, e a vida conta
      const fundo = .25 + base[i] * .2, prof = nx * X + ny * Y + nz * Z + pc;
      if (prof < fundo) { const k = fundo - prof; X += nx * k; Y += ny * k; Z += nz * k; vida[i] -= dt; tm = base[i] * 1.5 * Math.min(1, vida[i] / .35); }
      // dentro do vidro
      let lx = ei[0] * X + ei[4] * Y + ei[8] * Z + ei[12], ly = ei[1] * X + ei[5] * Y + ei[9] * Z + ei[13], lz = ei[2] * X + ei[6] * Y + ei[10] * Z + ei[14];
      ly = Math.min(F.teto - .6, Math.max(F.chao + .6, ly));
      const lim = Math.max(.3, raioTab(F, ly) - 1.1), d = Math.hypot(lx, lz);
      if (d > lim) { const k = lim / d; lx *= k; lz *= k; }
      pos[j] = e[0] * lx + e[4] * ly + e[8] * lz + e[12]; pos[j + 1] = e[1] * lx + e[5] * ly + e[9] * lz + e[13]; pos[j + 2] = e[2] * lx + e[6] * ly + e[10] * lz + e[14];
      tam[i] = vida[i] > 0 ? Math.max(0, tm) : 0;
      if (vida[i] > 0) B.vivas++;
    }
    B.geo.attributes.position.needsUpdate = true; B.geo.attributes.tam.needsUpdate = true;
  }

  function simular(dt, agora) {
    const F = T3.fis, { garrafa, pivo, suporte, plano, liq } = T3, t = agora / 1000;
    if (!liq.amostras) return;
    garrafa.updateMatrix(); pivo.updateMatrix();
    F.MiA.copy(F.Mi); F.qA.copy(F.q);
    F.Ms.multiplyMatrices(pivo.matrix, garrafa.matrix); F.Mi.copy(F.Ms).invert();
    F.q.multiplyQuaternions(pivo.quaternion, garrafa.quaternion);
    // velocidade angular da garrafa; chocalhar é mudar de sentido de repente, muitas vezes seguidas
    const W = F.w;
    let W2 = 0;                           // velocidade angular deste fotograma, sem alisar
    if (F.tem && dt > 0) {
      const d = F.qT.copy(F.qA).invert().premultiply(F.q);
      const sn = d.w < 0 ? -1 : 1, s = Math.hypot(d.x, d.y, d.z), k = s > 1e-6 ? (2 * Math.atan2(s, d.w * sn) / s / dt) * sn : 0;
      F.wA.copy(W); W.lerp(F.V.set(d.x * k, d.y * k, d.z * k), .4); W2 = F.V.length();
      F.agit = Math.min(1.5, F.agit + W.distanceTo(F.wA) * .016);
      F.Mc.multiplyMatrices(F.Ms, F.MiA);
    } else { F.Mc.identity(); W.set(0, 0, 0); F.qA.copy(F.q); W2 = 0; }
    F.tem = true;
    F.agit *= Math.exp(-dt / .5);
    const ag = F.ag = reduzido ? 0 : Math.min(1, Math.max(0, (F.agit - .25) / .5));
    // nível: a altura que deixa por baixo a fração certa do volume; e o meio da superfície
    const e = F.Ms.elements, a = liq.amostras, ys = liq.ys, n = ys.length;
    for (let i = 0, j = 0; i < n; i++, j += 3) ys[i] = e[1] * a[j] + e[5] * a[j + 1] + e[9] * a[j + 2] + e[13];
    liq.ord.set(ys); liq.ord.sort();
    const nivel = liq.ord[Math.min(n - 1, Math.floor(liq.frac * n))];
    let sx = 0, sz = 0, sq = 0;
    for (let i = 0, j = 0; i < n; i++, j += 3) if (Math.abs(ys[i] - nivel) < 2) { sx += e[0] * a[j] + e[4] * a[j + 1] + e[8] * a[j + 2] + e[12]; sz += e[2] * a[j] + e[6] * a[j + 1] + e[10] * a[j + 2] + e[14]; sq++; }
    const cx = sq ? sx / sq : e[12], cz = sq ? sz / sq : e[14];
    // a superfície atrasa-se quando a garrafa roda e depois balança até assentar (mola); a chocalhar fica picada
    const o = liq.onda, V = F.visc;
    // no azeite a superfície só sente a rotação com atraso (viscoso)
    const kw = V.atraso ? 1 - Math.exp(-dt / V.atraso) : 1;
    o.wx += (W.x - o.wx) * kw; o.wz += (W.z - o.wz) * kw;
    o.x += o.wz * V.arrasta * dt; o.z -= o.wx * V.arrasta * dt;
    const Ab = T3.abano, ex = Ab ? -7 * Ab.ax * (V.atraso ? .6 : 1) : 0, ez = Ab ? -7 * Ab.az * (V.atraso ? .6 : 1) : 0, fp = V.atraso ? .5 : 1;
    o.vx += (-o.x * V.mola + ex + ag * Math.sin(t * 23 * fp) * 45 * V.pica) * dt; o.vz += (-o.z * V.mola + ez + ag * Math.cos(t * 19 * fp) * 45 * V.pica) * dt;
    const am = Math.exp(-dt * V.amort); o.vx *= am; o.vz *= am;
    o.x = Math.max(-.6, Math.min(.6, o.x + o.vx * dt)); o.z = Math.max(-.6, Math.min(.6, o.z + o.vz * dt));
    const nl = Math.hypot(o.x, 1, o.z), nx = o.x / nl, ny = -1 / nl, nz = o.z / nl, pc = -(nx * cx + ny * nivel + nz * cz);
    F.pn[0] = nx; F.pn[1] = ny; F.pn[2] = nz; F.pn[3] = pc;
    plano.normal.set(nx, ny, nz); plano.constant = pc - plano.normal.dot(suporte.position);
    // espuma: cresce enquanto se chocalha e desfaz-se sozinha
    F.espuma = Math.min(1, F.espuma + ag * ag * dt * 1.8);
    F.monte = Math.min(F.espuma, ag > .3 ? Math.min(1, F.monte + ag * dt / 4) : F.monte);
    F.espuma = Math.max(0, F.espuma - dt * (.05 + F.espuma * .3) / F.visc.some);
    F.turvo += (ag - F.turvo) * (1 - Math.exp(-dt * (ag > F.turvo ? 6 : 1.1 / F.visc.some)));
    F.U.uEspuma.value = F.espuma; F.U.uAlt.value = F.espuma * (4.5 + 8 * ag) + F.monte * 7; F.U.uTurvo.value = F.turvo;
    if (dt <= 0) return;
    // malaguetas: o líquido arrasta-as com a garrafa (vf), depois passos curtos
    const Mc = F.Mc.elements;
    for (const p of T3.pimentos) {
      const { x, vf } = p;
      for (let j = 0; j < p.n * 3; j += 3) {
        const X = x[j], Y = x[j + 1], Z = x[j + 2];
        vf[j] = (Mc[0] * X + Mc[4] * Y + Mc[8] * Z + Mc[12] - X) / dt; vf[j + 1] = (Mc[1] * X + Mc[5] * Y + Mc[9] * Z + Mc[13] - Y) / dt; vf[j + 2] = (Mc[2] * X + Mc[6] * Y + Mc[10] * Z + Mc[14] - Z) / dt;
      }
    }
    // passos: mais quando o fotograma é longo ou a garrafa roda depressa (a parede não pode saltar por cima de uma malagueta)
    const np = Math.min(5, Math.max(dt > .02 ? Math.min(3, Math.ceil(dt / .0167)) : 1, Math.ceil(W2 * dt * 45 / 2.5))), h = Math.max(dt, 1 / 240) / np;
    for (let k = 0; k < np; k++) {
      if (k === np - 1) { F.Mk.copy(F.Ms); F.Mki.copy(F.Mi); } else {
        // a garrafa a meio caminho: roda à volta do meio dela, de onde estava para onde está
        F.qT.copy(F.qA).slerp(F.q, (k + 1) / np).multiply(F.qI.copy(F.q).invert());
        F.Mk.makeRotationFromQuaternion(F.qT).setPosition(F.V.copy(pivo.position).applyQuaternion(F.qT).negate().add(pivo.position)).multiply(F.Ms);
        F.Mki.copy(F.Mk).invert();
      }
      passo(h, t + k * h);
    }
    escrever();
    borbulhar(dt);
  }
  function enquadrar() {
    const { renderer, cam } = T3;
    renderer.setSize(M.w, M.h, false);
    T3.bolhas.mat.uniforms.esc.value = renderer.domElement.height / (2 * Math.tan((FOV * Math.PI) / 360));
    cam.aspect = M.w / M.h;
    const d = M.h / (2 * M.esc * Math.tan((FOV * Math.PI) / 360)), ty = (M.base - M.h / 2) / M.esc;
    cam.position.set(0, ty + Math.sin(ELEV) * d, Math.cos(ELEV) * d);
    cam.lookAt(0, ty, 0);
    cam.updateProjectionMatrix();
  }
  /* as perguntas seguem a garrafa: projeta o eixo e a borda (silhueta) de cada altura */
  function pinosNoEcra() {
    const { garrafa, cam, v } = T3, [A, U, V, S] = v, b = BOT[m.ml];
    garrafa.updateWorldMatrix(true, false);
    U.set(0, 1, 0).applyQuaternion(T3.pivo.quaternion);
    PINOS.forEach((p, i) => {
      A.set(0, p.y(b), 0); garrafa.localToWorld(A);
      V.subVectors(A, cam.position).normalize();
      S.crossVectors(U, V);
      if (S.length() < .25) S.set(p.lado, 0, 0); else { S.normalize(); if (S.x * p.lado < 0) S.negate(); }
      S.multiplyScalar(p.r(b)).add(A).project(cam);
      poePino(i, (S.x + 1) / 2 * M.w, (1 - S.y) / 2 * M.h);
    });
  }
  function quadro(agora) {
    const { renderer, scene, cam, garrafa, suporte, pivo, vel } = T3;
    T3.antes = T3.agora; T3.agora = agora;
    const ocupada = T3.troca || T3.volta;
    const A = T3.abano;
    if (A && T3.Hc) {
      const dt = Math.min(.05, (agora - (T3.antes || agora)) / 1000);
      if (agora - A.t > 90) A.ax = A.ay = A.az = 0;         // sem notícias do acelerómetro: sossega
      const mola = (p, v, a) => { A[v] += (-110 * A[a] - 180 * A[p] - 9.5 * A[v]) * dt; A[p] = Math.max(-10, Math.min(10, A[p] + A[v] * dt)); };
      mola('x', 'vx', 'ax'); mola('y', 'vy', 'ay'); mola('z', 'vz', 'az');
      pivo.position.set(A.x, T3.Hc + A.y, A.z * .6);
      const forca = Math.hypot(A.ax, A.ay, A.az);
      if (forca > 3) { T3.fis.agit = Math.min(1.5, T3.fis.agit + (forca - 3) * dt * .15); T3.mexeu = agora; }
    }
    // inércia depois de largar; depois volta a pôr-se de pé, de frente
    if (!T3.agarrado) {
      const f = Math.min(4, (agora - (T3.antes || agora)) / 16.7);
      if (Math.abs(vel.x) + Math.abs(vel.y) > .05) { rodar(vel.x * f, vel.y * f); const k = Math.pow(.92, f); vel.x *= k; vel.y *= k; T3.mexeu = agora; }
      else if (agora - T3.mexeu > 1200 && pivo.quaternion.angleTo(T3.I) > .001) pivo.quaternion.slerp(T3.I, reduzido ? 1 : 1 - Math.pow(.945, f * Math.min(1, (agora - T3.mexeu - 1200) / 500)));
    }
    let balanca = false;
    if (!reduzido && !T3.agarrado && !ocupada) {
      const parado = (agora - T3.mexeu) / 1000;
      if (parado > 2.5) {
        balanca = true;
        if (!T3.balanca) T3.base = garrafa.rotation.y;
        const k = Math.min(1, (parado - 2.5) / 2);
        garrafa.rotation.y = T3.base * (1 - k) + Math.sin(agora / 1700) * .5 * k;
        if (k >= 1) T3.base = 0;
      }
    }
    T3.balanca = balanca;
    if (T3.volta) {
      const vt = T3.volta, k = Math.min(1, (agora - vt.t0) / 1100);
      garrafa.rotation.y = vt.r0 + Math.PI * 2 * suave(k);
      if (k >= 1) { T3.volta = null; garrafa.rotation.y = vt.r0; T3.base = vt.r0; T3.mexeu = agora; }
    }
    if (T3.troca) {
      const t = T3.troca, fora = (M.w / 2 + 70) / M.esc;
      if (t.fase === 0) {
        const k = Math.min(1, (agora - t.t0) / 230), e = k * k;
        suporte.position.x = -t.dir * fora * e;
        garrafa.rotation.y = t.r0 - t.dir * 1.2 * e;
        if (k >= 1 && !t.aConstruir) {
          t.aConstruir = true;
          construir().then(() => {
            pivo.quaternion.identity(); vel.x = vel.y = 0;
            posicionar();
            Object.assign(t, { fase: 1, t0: performance.now() });
            suporte.position.x = t.dir * fora; garrafa.rotation.y = t.dir * 1.6;
          });
        }
      } else {
        const k = Math.min(1, (agora - t.t0) / 520), e = molaFora(k);
        suporte.position.x = t.dir * fora * (1 - e);
        garrafa.rotation.y = t.dir * 1.6 * (1 - suave(k));
        if (k >= 1) { T3.troca = null; suporte.position.x = 0; garrafa.rotation.y = 0; T3.base = 0; T3.mexeu = agora; caixa.classList.remove('a-trocar'); }
      }
    }
    const p = Math.min(1, (agora - T3.pop) / 520);
    garrafa.scale.setScalar(p < 1 ? .9 + .1 * molaFora(p) : 1);
    T3.sombra.material.opacity = Math.max(0, 1 - pivo.quaternion.angleTo(T3.I) * 1.4);
    simular(Math.min(.05, (agora - (T3.antes || agora)) / 1000), agora);
    renderer.render(scene, cam);
    pinosNoEcra();
  }
  function ligar(sim) { if (T3) T3.renderer.setAnimationLoop(sim ? quadro : null); }
  function darVolta(x, y) {
    if (!reduzido) T3.volta = { t0: performance.now(), r0: T3.garrafa.rotation.y };
    else T3.pop = performance.now();
    faiscas(x, y, 8); vibra(12);
    el('.g3-dica').classList.add('foi');
  }

  return {
    mostrar() {
      visivel = true;
      posicionar();
      if (!comecou) { comecou = true; iniciar3D(); }
      ligar(true);
    },
    esconder() { visivel = false; ligar(false); },
    /* acende o 3D sem o mostrar (chamado da página inicial, quando o telemóvel está sossegado) */
    preparar() { if (!comecou) { comecou = true; iniciar3D(); } },
    mudar(novo, dir = 1) {
      if (novo === m) return;
      m = novo;
      el('.g3-plano').innerHTML = garrafaSVG(m);
      if (!T3) { posicionar(); return; }
      if (reduzido || !visivel) {
        construir().then(() => { T3.pivo.quaternion.identity(); T3.garrafa.rotation.y = 0; posicionar(); });
        return;
      }
      T3.volta = null;
      T3.troca = { t0: performance.now(), dir, fase: 0, r0: T3.garrafa.rotation.y };
      caixa.classList.add('a-trocar'); fogoVivo();
      vibra(8);
    }
  };
}
const MOLHOS_IMG = ['aguardente', 'rum', 'azeite-fraco', 'azeite-forte'];
