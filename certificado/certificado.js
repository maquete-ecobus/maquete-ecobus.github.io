var TEXTOS = {
  marcas: {
    educabus: { nome: 'Educa Bus', arquivo: null }, // escrito em Space Grotesk até chegar o logo final
    ecourbis: { nome: 'Ecourbis', arquivo: 'logos/ecourbis_positivo.svg' }, // sempre sobre branco
    assinatura: { nome: 'Assinatura [a confirmar]', arquivo: null },
  },

  certificado: {
    palavra: 'Certificado',
    titulo: 'Agente Ambiental Mirim',
    rotulo_compromisso: 'Meu compromisso',
  },

  pagina: {
    abertura_titulo: 'Seu certificado está quase pronto',
    abertura_texto: 'Você visitou o Educa Bus e viu que o lixo não desaparece. Agora faça o seu certificado de Agente Ambiental Mirim.',
    abertura_botao: 'Fazer meu certificado',
    privacidade: 'O que você escreve aqui não sai do seu aparelho.',
    compartilhar_botao: 'Compartilhar o link',
    compartilhar_mensagem: 'Faça o seu certificado de Agente Ambiental Mirim do Educa Bus:',
    compartilhar_copiado: 'Link copiado. Agora é só colar na conversa.',
    compartilhar_manual: 'Copie este link:',

    apelido_titulo: 'Como você quer ser chamado no certificado?',
    apelido_campo: 'Seu apelido',
    apelido_aviso: 'Não precisa ser seu nome completo.',
    apelido_falta: 'Escreva um apelido para continuar.',

    compromisso_titulo: 'Escolha um compromisso',
    compromisso_texto: 'Um só, que dê para fazer na sua casa.',
    compromisso_falta: 'Escolha um compromisso para continuar.',

    residuo_titulo: 'Escolha um resíduo da maquete',
    residuo_texto: 'O caminho dele vira o desenho do seu certificado.',
    residuo_falta: 'Escolha um resíduo para continuar.',

    final_titulo: 'Pronto, {apelido}!',
    final_fecho: 'O caminho não termina aqui.',
    final_texto: 'Baixe o certificado e guarde no celular. Não precisa imprimir.',
    final_botao: 'Baixar o certificado',
    final_baixado: 'Procure o certificado nos downloads do seu aparelho.',
    final_ajuda: 'Não baixou? Abra esta página no navegador do celular e tente de novo.',
    final_erro: 'Não deu para criar o certificado aqui. Tente em outro navegador.',
    final_imagem: 'Certificado de Agente Ambiental Mirim de {apelido}. Meu compromisso: {compromisso} Caminho: {caminho}.',
    final_compartilhar: 'Chame a turma para fazer também. O link não leva o seu apelido.',
    final_refazer: 'Mudar minhas escolhas',

    passo: 'Passo {n} de 3',
    continuar: 'Continuar',
    voltar: 'Voltar',
  },
  compromissos: [
    { id: 'garrafinha', texto: 'Vou usar minha garrafinha de água em vez de uma descartável.' },
    { id: 'recusar', texto: 'Vou recusar sacola, canudo e talher que eu não for usar.' },
    { id: 'prato', texto: 'Vou me servir aos poucos, para sobrar menos comida no prato.' },
    { id: 'papel', texto: 'Vou usar os dois lados do papel.' },
    { id: 'consertar', texto: 'Antes de jogar fora, vou ver se dá para consertar, trocar ou doar.' },
    { id: 'separar', texto: 'Vou ajudar a separar os recicláveis do lixo comum em casa.' },
    { id: 'esvaziar', texto: 'Vou esvaziar as embalagens antes de pôr no reciclável.' },
    { id: 'contar', texto: 'Vou contar para alguém de casa para onde vai o lixo.' },
  ],
  residuos: [
    { id: 'banana', nome: 'Casca de banana', cor: 'organico', paradas: [['feira', 'Feira livre'], ['caminhao_feira', 'Coleta da feira'], ['compostagem', 'Compostagem'], ['horta', 'Adubo e horta']], volta: ['adubo', 'Adubo'],
      frase: 'A casca vira adubo e volta para a terra.' },
    { id: 'papelao', nome: 'Caixa de papelão', cor: 'papel', paradas: [['casa', 'Casa e escola'], ['caminhao_seletiva', 'Coleta seletiva'], ['central', 'Central de triagem'], ['recicladora', 'Recicladora de papel']], volta: ['papel_novo', 'Papel novo'],
      frase: 'Limpa e seca, a caixa pode virar papel novo.' },
    { id: 'pet', nome: 'Garrafa PET', cor: 'plastico', paradas: [['casa', 'Casa e escola'], ['caminhao_seletiva', 'Coleta seletiva'], ['central', 'Central de triagem'], ['recicladora', 'Recicladora de plástico']], volta: ['camiseta', 'Camiseta'],
      frase: 'A garrafa separada pode virar fio, e o fio vira camiseta.' },
    { id: 'lata', nome: 'Lata de alumínio', cor: 'metal', paradas: [['casa', 'Casa e escola'], ['caminhao_seletiva', 'Coleta seletiva'], ['central', 'Central de triagem'], ['recicladora', 'Recicladora de metal']], volta: ['lata', 'Lata nova'],
      frase: 'A lata separada pode virar lata nova, muitas vezes.' },
    { id: 'vidro', nome: 'Pote de vidro', cor: 'vidro', paradas: [['casa', 'Casa e escola'], ['caminhao_seletiva', 'Coleta seletiva'], ['central', 'Central de triagem'], ['recicladora', 'Recicladora de vidro']], volta: ['vidro', 'Pote novo'],
      frase: 'O pote separado pode virar pote novo, muitas vezes.' },
    { id: 'pizza', nome: 'Caixa de pizza', cor: 'comum', paradas: [['casa', 'Casa e escola'], ['caminhao_seletiva', 'Coleta seletiva'], ['central', 'Central de triagem'], ['aterro', 'Aterro']], volta: ['energia', 'Energia'],
      frase: 'Com gordura, a caixa vai para o aterro. Lá, o biogás vira energia.' },
    { id: 'comida', nome: 'Resto de comida', cor: 'comum', paradas: [['casa', 'Casa e escola'], ['caminhao_comum', 'Coleta comum'], ['transbordo', 'Transbordo'], ['aterro', 'Aterro']], volta: ['energia', 'Energia'],
      frase: 'O resto de comida vai para o aterro. Lá, o biogás vira energia.' },
    { id: 'higienico', nome: 'Papel higiênico', cor: 'comum', paradas: [['casa', 'Casa e escola'], ['caminhao_comum', 'Coleta comum'], ['transbordo', 'Transbordo'], ['aterro', 'Aterro']], volta: ['energia', 'Energia'],
      frase: 'O papel usado vai para o aterro. Lá, o biogás vira energia.' },
    { id: 'seringa', nome: 'Seringa', cor: 'saude', paradas: [['farmacia', 'Farmácia e posto'], ['caminhao_saude', 'Coleta de saúde'], ['tratamento', 'Tratamento de saúde'], ['aterro', 'Aterro']], volta: null,
      frase: 'A seringa passa por tratamento antes de ir para o aterro.' },
  ],

};
var K = {
  azul: '#005CB9', verde: '#90D5AC', claro: '#F2F2F2', preto: '#1C1C1C', branco: '#FFFFFF',
  petroleo: '#1995A8', marsala: '#960064', amarelo: '#FFC815', laranja: '#DE6727', vermelho: '#ED1C24', azulEscuro: '#2E3192', folha: '#60BB47', marrom: '#512601',
  azul100: '#CCDEF1', azul200: '#99BEE3', azul300: '#669DD5', azul400: '#337DC7', azul600: '#004A94', azul700: '#00376F', azul800: '#00254A',
  verde100: '#E9F7EE', verde200: '#D3EEDE', verde300: '#BCE6CD', verde600: '#73AA8A', verde700: '#568067', verde800: '#3A5545',
  petroleo100: '#D1EAEE', amarelo100: '#FFF4D0', amarelo200: '#FFE9A1', laranja100: '#F8E1D4', laranja200: '#F2C2A9', folha200: '#BFE4B5', folha600: '#4D9639', vermelho100: '#FBD2D3', marsala100: '#EACCE0',
  cinza100: '#E5E5E5', cinza200: '#CCCCCC', cinza300: '#B2B2B2', cinza400: '#999999', cinza600: '#666666',
  papelao: '#DBA067', papelaoEsc: '#C48A50', terra: '#8A5A33',
};
var COR_ROTA = { organico: K.laranja, papel: '#3E95EA', plastico: K.vermelho, metal: K.amarelo, vidro: K.folha, comum: K.cinza300, saude: K.branco };
var MISTURA = ['#3E95EA', K.vermelho, K.amarelo, K.folha];

var TITULO = 'Space Grotesk', TEXTO = 'Hanken Grotesk';
var _ctx = document.createElement('canvas').getContext('2d');
function letras(s) { return typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('pt-BR').segment(s)].map((x) => x.segment) : [...s]; }
function largura(s, tam, fonte, peso, esp) { _ctx.font = `${peso} ${tam}px "${fonte}", sans-serif`; return _ctx.measureText(s).width + (esp ? letras(s).length * tam * esp : 0); }
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function caber(s, tam, max, fonte, peso, esp) { const w = largura(s, tam, fonte, peso, esp); return w > max ? Math.floor(tam * max / w) : tam; }
function linha(s, x, y, o) {
  o = Object.assign({ tam: 40, fonte: TEXTO, peso: 400, cor: K.preto, ancora: 'start', esp: 0 }, o);
  const t = o.max ? caber(s, o.tam, o.max, o.fonte, o.peso, o.esp) : o.tam;
  return `<text x="${x}" y="${y}" font-family="${o.fonte}" font-weight="${o.peso}" font-size="${t}" fill="${o.cor}" text-anchor="${o.ancora}"${o.esp ? ` letter-spacing="${(t * o.esp).toFixed(2)}"` : ''}>${esc(s)}</text>`;
}
function quebrar(s, max, tam, fonte, peso) {
  const faz = (m) => { const r = []; let l = ''; for (const p of s.split(' ')) { const n = l ? l + ' ' + p : p; if (l && largura(n, tam, fonte, peso) > m) { r.push(l); l = p; } else l = n; } r.push(l); return r; };
  let r = faz(max); for (let m = max * 0.96; m > max * 0.4; m *= 0.96) { const t = faz(m); if (t.length > r.length || t.some((l) => largura(l, tam, fonte, peso) > m)) break; r = t; }
  return r;
}
function bloco(s, x, y, max, o) {
  o = Object.assign({ tam: 40, fonte: TEXTO, peso: 400, entre: 1.25 }, o);
  const ls = quebrar(s, max, o.tam, o.fonte, o.peso), e = o.tam * o.entre;
  return { svg: ls.map((l, i) => linha(l, x, y + i * e, Object.assign({}, o, { max: null }))).join(''), fim: y + (ls.length - 1) * e, n: ls.length };
}
function noChao(nome, x, y, t, cor, vira) { return `<g transform="translate(${x - (vira ? -t / 2 : t / 2)} ${y - t * 0.92}) scale(${vira ? -t / 100 : t / 100} ${t / 100})">${ICONES[nome](cor)}</g>`; }
function ret(x, y, w, h, r, f, extra) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${extra || ''}/>`; }
function rua(trechos, larg, o) {
  o = Object.assign({ cor: K.preto, a: larg * 0.5, v: larg * 0.42, g: larg * 0.17 }, o);
  let s = trechos.map(([d]) => `<path d="${d}" fill="none" stroke="${o.cor}" stroke-width="${larg}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  for (const [d, cores] of trechos) { const c = [].concat(cores), n = c.length; c.forEach((k, i) => { s += `<path d="${d}" fill="none" stroke="${k}" stroke-width="${o.g}" stroke-dasharray="${o.a} ${o.v + (n - 1) * (o.a + o.v)}" stroke-dashoffset="${-i * (o.a + o.v) - o.v / 2}"/>`; }); }
  return s;
}
function reciclavel(r) { return r.paradas[1][0] === 'caminhao_seletiva'; }
function corLuz(r) { return COR_ROTA[r.cor]; }
function coresDosTrechos(r) {
  const c = corLuz(r);
  return { antes: reciclavel(r) ? MISTURA : c, depois: r.cor === 'organico' ? K.folha : c, volta: r.volta ? (r.volta[0] === 'energia' ? K.amarelo : r.cor === 'organico' ? K.folha : c) : null };
}
function marca(id, x, y, w, h, cor, ancora) {
  const m = TEXTOS.marcas[id], a = LOGOS[id], px = ancora === 'end' ? x + w : x;
  if (a) return `<svg x="${x}" y="${y - h / 2}" width="${w}" height="${h}" viewBox="${a.viewBox}" preserveAspectRatio="${ancora === 'end' ? 'xMaxYMid' : 'xMinYMid'} meet">${a.miolo}</svg>`;
  if (id === 'assinatura') return `<path d="M${x} ${y + 2}H${x + w}" stroke="${cor}" stroke-width="3" stroke-dasharray="10 9" opacity=".6"/>` + linha(m.nome, px, y + 36, { tam: 28, cor, ancora: ancora || 'start', max: w });
  return linha(m.nome, px, y + h * 0.26, { tam: h * 0.78, fonte: TITULO, peso: 700, cor, ancora: ancora || 'start', max: w, esp: -0.03 });
}
function folha(w, h, conteudo) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${conteudo}</svg>`; }
var ICONES = (function () {
  const R = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const P = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const L = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const gira = (a, s, x, y) => `<g transform="rotate(${a} ${x || 50} ${y || 50})">${s}</g>`;
  const mais = (x, y, t, f) => R(x - t / 6, y - t / 2, t / 3, t, t / 12, f) + R(x - t / 2, y - t / 6, t, t / 3, t / 12, f);
  const roda = (x) => C(x, 83, 9, K.preto) + C(x, 83, 3.8, K.cinza200);
  const cabine = (cor) => P('M66 40h14q4 0 6 4l8 15q1 2 1 4v13H66z', cor) + P('M72 46h8q2 0 3 2l5.500 10.500H72z', K.azul300);
  const chassi = R(8, 73, 87, 6, 2, K.preto) + roda(25) + roda(79);
  const compactador = (cor, esc, luz) => P('M4 54L16 31Q18 28 21 28H60Q63 28 63 31V74H12L4 63Z', cor) + P('M4 54L16 31Q18 28 21 28H25V74H12L4 63Z', esc) + R(36, 34, 3.5, 34, 1.7, esc) + R(48, 34, 3.5, 34, 1.7, esc) + cabine(luz) + chassi;
  const folhinha = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${L('M0 0V-26', K.folha600, 4) + P('M0-13C-3-28-17-31-23-28C-23-17-12-9 0-13Z', K.folha) + P('M0-20C3-34 17-37 23-34C23-23 12-15 0-20Z', K.folha)}</g>`;
  const raio = 'M57 8L24 56h20l-7 36 39-52H54z';
  const gente = (o) => R(37, 62, 11, 29, 3, o.calca) + R(52, 62, 11, 29, 3, o.calca) + R(35, 88, 13, 5, 2, K.preto) + R(52, 88, 13, 5, 2, K.preto) + L('M36 45L27 62', o.roupa, 8.5) + C(26, 65, 4.6, o.pele) + L('M64 45L76 30', o.roupa, 8.5) + C(78, 26, 4.6, o.pele) + R(33, 38, 34, 32, 9, o.roupa) + R(33, 51, 34, 6, 0, o.faixa) + R(37, 78, 11, 4, 0, o.faixa) + R(52, 78, 11, 4, 0, o.faixa) + C(50, 25, 12.5, o.pele) + P('M37 23a13 13 0 0 1 26 0h5q2 0 2 2t-2 2H37z', o.bone);
  return {
    banana: () => P('M46 18Q50 12 54 18L60 34Q88 44 90 78Q90 86 83 84Q74 62 58 56L62 84Q58 94 50 92Q40 90 40 80L42 56Q26 60 18 82Q10 86 9 78Q12 46 40 34Z', K.amarelo) + P('M58 56Q74 62 83 84Q72 50 57 40ZM42 56Q26 60 18 82Q26 50 43 40Z', K.amarelo100) + R(45, 8, 10, 13, 3, K.marrom),
    papelao: () => P('M14 40L50 50V92L14 80Z', K.papelao) + P('M86 40L50 50V92L86 80Z', K.papelaoEsc) + P('M14 40L50 30L86 40L50 50Z', '#7E5830') + P('M14 40L50 50L38 62L4 51Z', '#EBC08F') + P('M86 40L50 50L62 62L96 51Z', '#EBC08F') + P('M14 40L50 30L42 18L8 28Z', '#E3B27E') + P('M86 40L50 30L58 18L92 28Z', '#E3B27E'),
    pet: () => R(42, 6, 16, 11, 3, K.vermelho) + P('M44 18h12v7q16 9 16 24v36q0 7-7 7H35q-7 0-7-7V49q0-15 16-24z', '#8CCBEF') + P('M61 28q11 8 11 21v36q0 7-7 7h-8q7 0 7-7V49q0-13-8-20z', '#6DB6E2') + R(28, 52, 44, 19, 0, K.azul) + R(28, 58, 44, 5, 0, K.verde) + L('M37 39v7M37 78v7', K.branco, 4),
    lata: () => P('M27 24L33 12H67L73 24Z', K.cinza200) + P('M27 82H73L67 92H33Z', K.cinza300) + R(26, 21, 48, 64, 5, K.vermelho) + P('M62 21h7q5 0 5 5v54q0 5-5 5h-7z', '#BE161D') + R(26, 40, 48, 25, 0, K.amarelo) + R(62, 40, 12, 25, 0, '#DDAA0C') + C(44, 52.500, 7, K.branco) + E(50, 12, 17, 4.5, K.cinza300) + R(44, 9.500, 12, 4, 2, K.claro),
    vidro: () => R(28, 9, 44, 15, 4, K.amarelo) + P('M31 24H69Q79 30 79 42V82Q79 92 69 92H31Q21 92 21 82V42Q21 30 31 24Z', '#A6DDBD') + P('M69 24Q79 30 79 42V82Q79 92 69 92H61Q70 92 70 82V42Q70 30 60 24Z', K.verde600) + R(21, 48, 58, 25, 0, K.amarelo100) + P('M50 53q10 4 7 12q-3 6-9 4q-6-3-3-9q2-5 5-7z', K.folha) + L('M30 37v5', K.branco, 4),
    pizza: () => P('M10 44L20 10H80L90 44Z', K.papelao) + C(38, 28, 6, '#B67C41') + C(60, 23, 4.5, '#B67C41') + C(67, 35, 3.5, '#B67C41') + R(8, 44, 84, 48, 5, K.papelaoEsc) + R(14, 50, 72, 36, 3, '#F0D2A8') + P('M29 56H71L50 85Z', K.amarelo) + R(27, 52, 46, 8, 4, K.laranja) + C(43, 66, 3.8, K.vermelho) + C(56, 65, 3.8, K.vermelho) + C(50, 74, 3.2, K.vermelho),
    comida: () => E(50, 80, 46, 12, K.cinza300) + E(50, 76, 46, 13, K.branco) + E(50, 75, 33, 8, K.cinza100) + gira(58, R(45, 8, 10, 36, 4, '#FBE9CF') + C(45, 9, 6.5, '#FBE9CF') + C(55, 9, 6.5, '#FBE9CF') + P('M50 32C72 34 78 78 50 80C22 78 28 34 50 32Z', '#B9682F') + P('M58 40Q68 50 65 64', 'none') + L('M60 44Q66 52 64 62', '#D98B4F', 4), 46, 56) + C(76, 72, 6, K.folha) + C(68, 77, 4.6, K.laranja),
    higienico: () => P('M18 26V80Q18 92 48 92H66V26Z', K.branco) + P('M66 26V92H78Q82 92 82 88V26Z', K.cinza100) + L('M26 48q18 8 38 6M26 66q18 8 38 6', K.cinza200, 2.4) + E(50, 26, 32, 14, K.claro) + E(50, 26, 32, 14, 'none') + L('M18 26a32 14 0 0 1 64 0a32 14 0 0 1-64 0', K.cinza200, 2) + E(50, 26, 13, 5.6, K.papelao) + E(50, 26, 8, 3.2, K.marrom),
    seringa: () => gira(38, R(44, 80, 12, 14, 4, K.laranja) + P('M38 74H62L57 82H43Z', '#A8DDF0') + R(37, 30, 26, 46, 4, '#CFEFFA') + R(39, 50, 22, 24, 2, K.petroleo) + R(30, 25, 40, 7, 3, K.azul300) + R(46, 8, 8, 20, 0, K.azul300) + R(36, 4, 28, 7, 3.5, K.azul300) + L('M41 40h7M41 47h7M41 54h7', K.azul800, 2.4)),
    feira: () => R(14, 40, 5, 52, 0, K.marrom) + R(81, 40, 5, 52, 0, K.marrom) + C(24, 60, 8, K.vermelho) + C(40, 60, 8, K.laranja) + C(56, 60, 8, K.folha) + C(73, 60, 9, K.amarelo) + R(9, 62, 82, 30, 4, K.papelao) + R(9, 74, 82, 4, 0, K.papelaoEsc) + [0, 1, 2, 3, 4].map((i) => P(`M${8 + i * 16.8} 20h16.800v20a8.400 8.400 0 0 1-16.800 0z`, i % 2 ? K.branco : K.folha)).join('') + R(7, 13, 86, 9, 3, K.folha600),
    casa: () => R(48, 30, 45, 62, 3, K.petroleo) + [39, 57].map((y) => R(66, y, 9, 11, 2, K.branco) + R(79, y, 9, 11, 2, K.branco)).join('') + R(70, 76, 15, 16, 2, K.azulEscuro) + R(10, 54, 46, 38, 2, K.amarelo) + P('M5 57Q2 56 5 53L30 29Q33 27 36 29L61 53Q64 56 61 57Z', K.laranja) + R(17, 65, 12, 12, 2, K.branco) + R(36, 68, 13, 24, 2, K.marrom),
    farmacia: () => R(12, 30, 76, 62, 4, K.branco) + R(7, 22, 86, 14, 4, K.azul300) + mais(50, 54, 24, K.azul400) + R(20, 72, 16, 20, 2, K.azul200) + R(64, 72, 16, 20, 2, K.azul200) + R(41, 74, 18, 18, 2, K.azulEscuro),
    caminhao_feira: () => C(18, 42, 8, K.folha) + C(31, 38, 9, K.amarelo) + C(45, 40, 8, K.vermelho) + C(55, 43, 7, K.folha) + R(6, 46, 57, 28, 4, K.papelao) + R(6, 58, 57, 4, 0, K.papelaoEsc) + cabine(K.laranja) + chassi,
    caminhao_seletiva: () => compactador(K.folha, K.folha600, K.branco),
    caminhao_comum: () => compactador(K.cinza300, K.cinza400, K.branco),
    caminhao_saude: () => R(6, 26, 57, 48, 5, K.branco) + R(6, 62, 57, 6, 0, K.azul400) + mais(34, 44, 22, K.azul400) + cabine(K.branco) + chassi,
    compostagem: () => R(3, 84, 94, 8, 4, K.marrom) + P('M8 85Q18 44 34 44Q50 44 58 85Z', K.terra) + P('M46 85Q56 52 70 52Q86 52 93 85Z', '#744824') + P('M19 62Q26 44 34 44Q43 44 49 62Q34 54 19 62Z', K.amarelo) + P('M56 66Q63 52 70 52Q79 52 85 66Q70 59 56 66Z', K.amarelo) + folhinha(34, 46, 1) + C(29, 74, 3, K.folha) + C(42, 77, 3, K.laranja) + C(74, 76, 3, K.folha),
    central: () => R(3, 24, 94, 68, 5, K.azul100) + R(3, 31, 94, 9, 0, K.azul) + R(12, 48, 76, 36, 4, K.branco) + R(18, 70, 64, 7, 3.5, K.preto) + R(24, 76, 5, 16, 0, K.cinza600) + R(71, 76, 5, 16, 0, K.cinza600) + R(22, 58, 12, 12, 1.5, K.papelao) + R(39, 56, 8, 14, 2.5, K.vermelho) + R(52, 57, 10, 13, 1.5, K.amarelo) + R(67, 55, 9, 15, 3, K.folha),
    transbordo: () => R(10, 32, 6, 60, 0, K.cinza400) + R(84, 32, 6, 60, 0, K.cinza400) + R(5, 22, 90, 14, 4, K.amarelo) + P('M27 36H59L52 52H34Z', K.cinza300) + R(20, 57, 44, 24, 3, K.azul200) + R(30, 57, 3, 24, 0, K.azul300) + R(41, 57, 3, 24, 0, K.azul300) + R(52, 57, 3, 24, 0, K.azul300) + P('M66 62h8q3 0 4 3l3 7v9H66z', K.laranja) + R(20, 80, 62, 4, 1, K.preto) + C(29, 86, 6, K.preto) + C(43, 86, 6, K.preto) + C(73, 86, 6, K.preto),
    tratamento: () => R(7, 36, 86, 56, 4, K.branco) + R(3, 26, 94, 14, 4, K.petroleo) + [30, 70].map((x) => C(x, 68, 17, K.cinza300) + C(x, 68, 13, K.laranja) + C(x, 68, 4.5, K.preto) + L(`M${x} 60v16M${x - 8} 68h16`, K.preto, 2.6)).join(''),
    horta: () => R(5, 74, 90, 18, 5, K.marrom) + R(5, 74, 90, 6, 3, K.terra) + folhinha(21, 77, 0.8) + folhinha(50, 77, 1.4) + folhinha(79, 77, 0.8),
    recicladora: (c) => P('M7 92V48Q7 46 9 45L31 32V45L53 32V45L75 32H90Q93 32 93 35V92Z', c || K.azul) + R(15, 56, 15, 13, 2, K.branco) + R(37, 56, 15, 13, 2, K.branco) + R(60, 56, 25, 36, 2, K.preto) + L('M65 65h15M65 74h15M65 83h15', K.cinza400, 2.4),
    aterro: () => R(67, 34, 5, 26, 1.5, K.cinza400) + P('M69.500 14q9 9 5.500 16.500a6.500 6.500 0 0 1-11 0q-3.500-7 5.500-16.500z', K.laranja) + P('M69.500 21q4.500 5 3 8a3.300 3.300 0 0 1-6 0q-1.500-3 3-8z', K.amarelo) + R(38, 28, 3.500, 20, 0, K.marrom) + C(39.700, 25, 10, K.folha600) + P('M3 88Q6 70 22 66Q28 44 46 44Q66 44 74 56Q92 62 97 88Z', K.folha) + P('M22 66Q24 58 28 53Q48 62 71 53Q74 55 76 58Q50 74 22 66Z', K.folha600) + L('M13 78Q50 90 87 76', K.folha600, 3) + R(1, 84, 98, 8, 3, K.terra) + R(1, 84, 98, 3, 1.5, K.papelao) + R(14, 62, 3, 13, 0, K.marrom) + C(15.500, 58, 7, K.folha600),
    adubo: () => P('M24 26H76L84 84Q84 92 76 92H24Q16 92 16 84Z', K.papelao) + P('M28 12H72L76 28H24Z', K.papelaoEsc) + R(21, 24, 58, 6, 3, K.marrom) + folhinha(50, 80, 1.4),
    papel_novo: () => R(30, 8, 54, 74, 4, K.azul200) + R(18, 16, 56, 76, 4, '#E6EFF8') + R(18, 16, 11, 76, 4, K.azul400) + L('M38 34h27M38 47h27M38 60h27M38 73h15', K.azul300, 4),
    camiseta: () => P('M33 14L8 28L18 50L28 45V88Q28 92 32 92H68Q72 92 72 88V45L82 50L92 28L67 14Q60 25 50 25Q40 25 33 14Z', K.vermelho) + P('M33 14Q40 25 50 25Q60 25 67 14L61 12Q57 19 50 19Q43 19 39 12Z', '#BE161D') + R(46, 40, 8, 5, 1.5, K.branco) + P('M45 46h10q5 4 5 10v20q0 4-4 4H44q-4 0-4-4V56q0-6 5-10z', K.branco) + R(40, 60, 20, 8, 0, K.azul),
    energia: () => R(6, 6, 88, 86, 24, K.amarelo) + `<g transform="translate(13 12) scale(.74)">${P(raio, K.preto)}</g>`,
    arvore: () => R(46, 62, 8, 30, 2, K.marrom) + C(50, 40, 26, K.folha) + C(36, 52, 16, K.folha600) + C(64, 52, 16, K.folha600) + C(50, 46, 20, K.folha),
    gente_coleta: () => gente({ roupa: K.laranja, calca: K.laranja, faixa: '#CDE94F', bone: K.amarelo, pele: '#8A5A3C' }),
    gente_feira: () => gente({ roupa: K.laranja, calca: '#3D4447', faixa: K.claro, bone: K.laranja, pele: '#C98C62' }),
    gente_saude: () => gente({ roupa: K.branco, calca: K.branco, faixa: '#58B4DC', bone: K.branco, pele: '#5E3B28' }),
  };
})();
var LOGOS = {
 "ecourbis": {
  "viewBox": "354.45 286.01 657.09 195.98",
  "miolo": "<defs><linearGradient id=\"ecourbis_g\" gradientUnits=\"userSpaceOnUse\" x1=\"354.455\" y1=\"0\" x2=\"1007.3626\" y2=\"0\"><stop offset=\"0.0000\" stop-color=\"#005CB9\"/><stop offset=\"0.0833\" stop-color=\"#2178B6\"/><stop offset=\"0.1667\" stop-color=\"#4293B3\"/><stop offset=\"0.2500\" stop-color=\"#57A5B1\"/><stop offset=\"0.3333\" stop-color=\"#68B3B0\"/><stop offset=\"0.4167\" stop-color=\"#75BEAE\"/><stop offset=\"0.5000\" stop-color=\"#7FC7AE\"/><stop offset=\"0.5833\" stop-color=\"#87CDAD\"/><stop offset=\"0.6667\" stop-color=\"#8BD1AC\"/><stop offset=\"0.7500\" stop-color=\"#8ED4AC\"/><stop offset=\"0.8333\" stop-color=\"#8FD5AC\"/><stop offset=\"0.9167\" stop-color=\"#90D5AC\"/><stop offset=\"1.0000\" stop-color=\"#90D5AC\"/></linearGradient></defs><path fill=\"#4D4D4D\" d=\"M381.06 358.01L381.06 347.59L414.42 347.59L414.42 330.32L381.06 330.32L381.06 319.90L416.00 319.90L416.00 302.25L354.54 302.25L354.54 374.12L416.00 374.12L416.00 358.01ZM484.84 353.41C481.18 356.52 476.03 357.71 470.31 357.71C459.23 357.71 450.25 350.50 450.25 338.45C450.25 326.23 459.23 320.22 470.31 320.22C476.03 320.22 481.18 320.49 484.84 323.18L484.84 305.22C478.31 302.57 470.24 302.25 461.49 302.25C439.79 302.25 422.20 317.52 422.20 337.96C422.20 361.57 439.79 375.68 461.49 375.68C470.24 375.68 478.31 375.16 484.84 372.35ZM528.15 359.19C521.78 359.19 516.62 354.18 516.62 339.15C516.62 322.67 521.78 319.11 528.15 319.11C534.53 319.11 539.69 324.91 539.69 339.15C539.69 353.92 534.53 359.19 528.15 359.19M528.15 301.57C506.34 301.57 488.66 312.12 488.66 338.62C488.66 366.71 506.34 375.68 528.15 375.68C549.97 375.68 567.65 365.00 567.65 338.62C567.65 313.96 549.97 301.57 528.15 301.57ZM715.80 394.30L715.80 413.49L715.80 440.89C715.80 445.64 711.95 449.49 707.20 449.49C702.45 449.49 698.59 445.64 698.59 440.89L698.59 413.49L698.59 394.30L671.40 394.30L671.40 440.89L671.42 440.89C671.89 455.55 683.84 467.29 707.20 467.29C731.62 467.29 742.55 455.55 742.98 440.89L743.00 440.89L743.00 394.30ZM938.59 465.90L912.34 465.90L912.34 394.30L938.59 394.30ZM789.32 425.79L778.30 425.79L778.30 410.23L789.32 410.23C793.25 410.23 796.44 413.71 796.44 418.01C796.44 422.30 793.25 425.79 789.32 425.79M825.32 465.90C823.74 465.90 822.68 456.51 820.70 447.15C818.73 437.79 813.45 432.91 800.46 432.91C813.32 432.91 823.74 424.26 823.74 413.60C823.74 402.94 813.32 394.29 800.46 394.29C800.31 394.29 800.16 394.30 800.00 394.30L778.30 394.30L772.63 394.30L752.05 394.30L752.05 465.90L778.30 465.90L778.30 440.89L787.34 440.89C797.76 440.89 797.10 465.90 797.10 465.90ZM868.82 451.21L858.68 451.21L858.68 436.53L868.82 436.53C872.53 436.53 875.54 439.82 875.54 443.87C875.54 447.93 872.53 451.21 868.82 451.21M858.68 408.35L868.82 408.35C872.18 408.35 874.90 411.32 874.90 414.98C874.90 418.65 872.18 421.62 868.82 421.62L858.68 421.62ZM885.24 429.69C894.60 427.95 901.62 420.78 901.62 412.20C901.62 402.31 892.32 394.29 880.84 394.29C880.77 394.29 880.69 394.30 880.62 394.30L858.68 394.30L853.01 394.30L832.43 394.30L832.43 465.90L853.01 465.90L858.68 465.90L880.84 465.90L882.76 465.90C882.83 465.90 882.89 465.91 882.96 465.91C893.91 465.91 902.79 457.77 902.79 447.73C902.79 438.40 895.12 430.73 885.24 429.69ZM1011.54 443.68C1011.54 436.71 1008.12 430.49 1002.76 426.40C1002.69 426.35 1002.63 426.30 1002.57 426.25C1001.80 425.68 1001.00 425.15 1000.16 424.67C1000.17 424.65 1000.18 424.63 1000.18 424.61C995.51 421.83 990.97 421.59 982.04 420.12C971.25 418.34 971.36 410.82 985.21 410.03C995.45 409.44 1003.74 412.43 1007.36 414.03L1007.36 395.39C1007.36 395.39 982.72 391.99 968.99 394.75C956.46 396.83 947.03 405.82 947.03 416.60C947.03 426.14 954.41 434.28 964.79 437.47C964.79 437.47 964.79 437.47 964.79 437.48C967.86 438.39 971.59 439.10 976.56 439.92C988.02 441.81 987.90 449.79 973.20 450.63C961.44 451.30 951.38 447.25 947.84 445.60L947.84 464.13C947.84 464.13 976.93 468.70 991.91 465.64C991.91 465.64 991.91 465.64 991.90 465.64C1003.07 463.78 1011.54 454.66 1011.54 443.68Z\"/><path fill=\"url(#ecourbis_g)\" d=\"M746.07 286.02C656.57 286.15 617.09 346.58 609.19 383.85L609.19 383.85C609.19 383.85 649.54 351.29 746.37 351.29L746.37 351.29L1007.36 351.29L1007.36 286.01ZM484.83 416.20L354.45 416.47L354.45 481.99L484.83 481.72C563.05 481.72 601.27 421.17 609.19 383.85L609.19 383.85C609.19 383.85 553.54 416.20 484.83 416.20Z\"/>"
 }
};
var CARTAZ = { w: 1080, h: 1920 };
function cartaz(e) {
  const W = CARTAZ.w, H = CARTAZ.h, C = TEXTOS.certificado, m = 60, R = e.residuo, t = coresDosTrechos(R), s = [], fecha = !!R.volta, nome = e.apelido || '\u00a0';
  s.push(ret(0, 0, W, H, 0, K.azul));
  s.push(linha(C.palavra, m, 116, { tam: 42, peso: 600, cor: K.verde }), marca('educabus', W - m - 264, 102, 264, 62, K.branco, 'end'));
  const tn = caber(nome, /[gjpqyçÇQ,;()[\]{}|\\/@$_]/.test(nome) ? 252 : 330, W - 2 * m, TITULO, 700, -0.055);
  s.push(linha(nome, m - tn * 0.03, 286 + tn * 0.35, { tam: tn, fonte: TITULO, peso: 700, cor: K.branco, esp: -0.055 }));
  s.push(linha(C.titulo, m, 500, { tam: 90, fonte: TITULO, peso: 700, cor: K.verde, max: W - 2 * m, esp: -0.04 }));
  const ys = [838, 1158, 1478], q = 160, lr = 80;
  [[40, 250, 190], [250, 320, 130], [400, 220, 210], [630, 290, 150], [800, 200, 240]].forEach(([x, h, w]) => s.push(ret(x, ys[0] - h, w, h + 40, 24, K.azul600)));
  const d1 = `M-60 ${ys[0]}H${W - m - q - 10}a${q} ${q} 0 0 1 0 ${2 * q}H660`, d2 = `M660 ${ys[1]}H330`, d3 = `M330 ${ys[1]}H${m + q + 10}a${q} ${q} 0 0 0 0 ${2 * q}H${fecha ? 330 : 760}`;
  s.push(noChao('arvore', 850, ys[0] - 36, 150), fecha ? noChao('arvore', 1010, ys[2] - 36, 130) + noChao('arvore', 566, ys[2] - 36, 130) : '');
  s.push(rua([[d1, t.antes], [d2, t.antes], [d3, t.depois]].concat(fecha ? [[`M330 ${ys[2]}H${W + 60}`, t.volta]] : []), lr, { a: 34, v: 28, g: 12 }));
  const topo = (i) => ys[i] - lr / 2 + 4;
  const placa = (n, x, i) => { const w = Math.min(440, largura(n, 37, TEXTO, 600) + 44); return ret(x - w / 2, ys[i] - 30, w, 60, 15, K.branco) + linha(n, x, ys[i] + 12, { tam: 37, peso: 600, ancora: 'middle', max: w - 32 }); };
  s.push(noChao(R.id, 210, topo(0), 250), placa(R.nome, 214, 0), noChao(R.paradas[0][0], 610, topo(0), 250), placa(R.paradas[0][1], 610, 0));
  s.push(noChao(R.paradas[1][0], 760, topo(1), 220, null, true), placa(R.paradas[1][1], 770, 1), noChao(R.paradas[2][0], 330, topo(1), 220), placa(R.paradas[2][1], 330, 1));
  const gente = { caminhao_feira: 'gente_feira', caminhao_saude: 'gente_saude' }[R.paradas[1][0]] || 'gente_coleta'; s.push(noChao(gente, 548, topo(1), 165));
  s.push(noChao(R.paradas[3][0], fecha ? 330 : 540, topo(2), 230, corLuz(R)), placa(R.paradas[3][1], fecha ? 330 : 540, 2));
  if (fecha) s.push(noChao(R.volta[0], 790, topo(2), 230), placa(R.volta[1], 790, 2));
  s.push(`<path d="M0 1920V1636a56 56 0 0 1 56-56H1024a56 56 0 0 1 56 56V1920Z" fill="${K.branco}"/>`);
  s.push(linha(C.rotulo_compromisso, m, 1642, { tam: 34, peso: 600, cor: K.azul }), bloco(e.compromisso, m, 1698, W - 2 * m, { tam: 48, peso: 600, entre: 1.12 }).svg);
  s.push(marca('ecourbis', m, 1848, 240, 70, K.preto), marca('assinatura', W - m - 400, 1836, 400, 60, K.cinza600));
  return folha(W, H, s.join(''));
}
function pintar(svg, cv, larg) {
  const raiz = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement, c = cv.getContext('2d', { alpha: false }), textos = [];
  const [, , W, H] = raiz.getAttribute('viewBox').split(' ').map(Number), k = larg / W;
  cv.width = larg; cv.height = Math.round(H * k); c.scale(k, k);
  const tinta = (v) => {
    const g = /^url\(#(.+)\)$/.exec(v); if (!g) return v;
    const e = raiz.querySelector(`[id="${g[1]}"]`), n = (a) => +e.getAttribute(a), d = c.createLinearGradient(n('x1'), n('y1'), n('x2'), n('y2'));
    for (const s of e.children) d.addColorStop(+s.getAttribute('offset'), s.getAttribute('stop-color'));
    return d;
  };
  const elipse = (x, y, a, b) => { const p = new Path2D(); p.ellipse(x, y, a, b, 0, 0, 7); return p; };
  const caixa = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return new Path2D(r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`); };
  function anda(e) {
    const at = (a, p) => e.getAttribute(a) ?? p, n = (a) => +at(a, 0), nome = e.localName;
    if (nome === 'defs') return;
    c.save();
    if (e.hasAttribute('opacity')) c.globalAlpha *= n('opacity');
    for (const [, f, v] of at('transform', '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const a = v.trim().split(/[\s,]+/).map(Number);
      if (f === 'translate') c.translate(a[0], a[1] || 0);
      if (f === 'scale') c.scale(a[0], a[1] ?? a[0]);
      if (f === 'rotate') { c.translate(a[1] || 0, a[2] || 0); c.rotate(a[0] * Math.PI / 180); c.translate(-a[1] || 0, -a[2] || 0); }
    }
    if (nome === 'svg' && e !== raiz) {
      const [vx, vy, vw, vh] = at('viewBox').split(/[\s,]+/).map(Number), z = Math.min(n('width') / vw, n('height') / vh), par = at('preserveAspectRatio', 'xMidYMid');
      const fx = /xMin/.test(par) ? 0 : /xMax/.test(par) ? 1 : 0.5;
      c.translate(n('x') + (n('width') - vw * z) * fx, n('y') + (n('height') - vh * z) / 2); c.scale(z, z); c.translate(-vx, -vy);
    }
    if (nome === 'text') texto(e, at, n);
    const p = nome === 'rect' ? caixa(n('x'), n('y'), n('width'), n('height'), n('rx')) : nome === 'circle' ? elipse(n('cx'), n('cy'), n('r'), n('r')) : nome === 'ellipse' ? elipse(n('cx'), n('cy'), n('rx'), n('ry')) : nome === 'path' ? new Path2D(at('d')) : null;
    if (p) {
      const f = at('fill', '#000'), s = at('stroke', 'none');
      if (f !== 'none') { c.fillStyle = tinta(f); c.fill(p, at('fill-rule', 'nonzero')); }
      if (s !== 'none') {
        c.strokeStyle = tinta(s); c.lineWidth = +at('stroke-width', 1); c.lineCap = at('stroke-linecap', 'butt'); c.lineJoin = at('stroke-linejoin', 'miter');
        c.setLineDash(at('stroke-dasharray', '').split(/[\s,]+/).filter(Boolean).map(Number)); c.lineDashOffset = n('stroke-dashoffset'); c.stroke(p);
      }
    }
    if (nome === 'g' || nome === 'svg') for (const f of e.children) anda(f);
    c.restore();
  }
  function texto(e, at, n) {
    const s = e.textContent, tam = n('font-size'), esp = n('letter-spacing'), ls = letras(s);
    c.font = `${at('font-weight', 400)} ${tam}px "${at('font-family')}", sans-serif`; c.fillStyle = tinta(at('fill', '#000'));
    const w = c.measureText(s).width + esp * ls.length, x = n('x') - { start: 0, middle: w / 2, end: w }[at('text-anchor', 'start')], y = n('y');
    if (!esp) c.fillText(s, x, y);
    else { let antes = ''; ls.forEach((l, i) => { c.fillText(l, x + c.measureText(antes + l).width - c.measureText(l).width + i * esp, y); antes += l; }); }
    const t = c.getTransform(); textos.push({ s, x: (t.a * x + t.e) / k, y: (t.d * y + t.f) / k, tam, w });
  }
  anda(raiz);
  return textos;
}
function fazerPdf(jpeg, wpx, hpx, textos, titulo, W, H) {
  const LW = 405, z = LW / W, LH = +(H * z).toFixed(2), f = (n) => +n.toFixed(2);
  const partes = [], pos = []; let tam = 0;
  const bytes = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  const poe = (x) => { const b = typeof x === 'string' ? bytes(x) : x; partes.push(b); tam += b.length; };
  const obj = (dic, dados) => { pos.push(tam); poe(`${pos.length} 0 obj\n${dic}`); if (dados) { poe('\nstream\n'); poe(dados); poe('\nendstream'); } poe('\nendobj\n'); };
  const utf16 = (s) => '<FEFF' + [...Array(s.length)].map((_, i) => s.charCodeAt(i).toString(16).padStart(4, '0')).join('').toUpperCase() + '>';
  const latim = (s) => s.replace(/\u2013/g, '\x96').replace(/[^\x20-\x7e\x96\xa0-\xff]/g, '');
  const med = document.createElement('canvas').getContext('2d'); med.font = '100px Helvetica, Arial, sans-serif';
  const camada = textos.map((t) => { const s = latim(t.s).trim(); if (!s) return ''; const w = med.measureText(s).width * t.tam / 100; return `${f(100 * t.w / w)} Tz /F ${f(t.tam * z)} Tf 1 0 0 1 ${f(t.x * z)} ${f(LH - t.y * z)} Tm (${s.replace(/[\\()]/g, '\\$&')}) Tj\n`; }).join('');
  const pagina = bytes(`q ${LW} 0 0 ${LH} 0 0 cm /I Do Q\nBT 3 Tr\n${camada}ET`);
  poe('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
  obj('<< /Type /Catalog /Pages 2 0 R /Lang (pt-BR) /ViewerPreferences << /DisplayDocTitle true >> >>');
  obj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LW} ${LH}] /Contents 4 0 R /Resources << /XObject << /I 5 0 R >> /Font << /F 6 0 R >> >> >>`);
  obj(`<< /Length ${pagina.length} >>`, pagina);
  obj(`<< /Type /XObject /Subtype /Image /Width ${wpx} /Height ${hpx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
  obj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  obj(`<< /Title ${utf16(titulo)} >>`);
  const fim = tam, n = pos.length + 1;
  poe(`xref\n0 ${n}\n0000000000 65535 f \n` + pos.map((p) => String(p).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${n} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${fim}\n%%EOF\n`);
  return new Blob(partes, { type: 'application/pdf' });
}
(function () {
  const P = TEXTOS.pagina, app = document.getElementById('app'), estado = { apelido: '', compromisso: null, residuo: null };
  const troca = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const desenho = (nome, cor) => `<svg viewBox="0 0 100 100" aria-hidden="true">${ICONES[nome](cor)}</svg>`;
  const logo = (id, w, h, cor, classe) => `<svg class="${classe}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(TEXTOS.marcas[id].nome)}">${marca(id, 0, h / 2, w, h, cor)}</svg>`;
  const link = () => location.origin === 'null' || location.protocol === 'file:' ? location.href.split(/[?#]/)[0] : location.origin + location.pathname;
  function compartilhar(aviso) {
    const url = link(), manual = () => { aviso.textContent = P.compartilhar_manual; const c = el('<input class="link" readonly>'); c.value = url; c.setAttribute('aria-label', P.compartilhar_manual); aviso.append(c); c.select(); };
    const copiar = () => (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => { aviso.textContent = P.compartilhar_copiado; }, manual);
    if (!navigator.share) return copiar();
    navigator.share({ title: document.title, text: P.compartilhar_mensagem, url }).catch((e) => { if (e.name !== 'AbortError') copiar(); });
  }
  const ligaCompartilhar = (raiz) => raiz.querySelector('[data-link]').addEventListener('click', () => compartilhar(raiz.querySelector('[data-link-aviso]')));
  function topo(n) {
    return `<div class="topo"><button class="voltar" type="button" aria-label="${esc(P.voltar)}"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M14 3L6 11l8 8" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="passo" role="img" aria-label="${esc(troca(P.passo, { n }))}"><i></i>${desenho('caminhao_seletiva')}</div></div>`;
  }
  const barra = (classe) => `<div class="barra ${classe}"><p class="aviso" role="status"></p><button class="botao" type="button" data-segue>${esc(P.continuar)}</button></div>`;
  const cena = () => `<svg class="cena" viewBox="0 0 780 300" aria-hidden="true">` + [[30, 210, 150], [200, 260, 120], [430, 190, 170], [620, 240, 130]].map(([x, h, w]) => ret(x, 236 - h, w, h, 22, K.azul600)).join('')
    + rua([['M-40 262H820', MISTURA]], 76, { a: 32, v: 26, g: 11 }) + noChao('casa', 120, 228, 200) + noChao('gente_coleta', 272, 228, 140) + noChao('caminhao_seletiva', 420, 228, 200) + noChao('arvore', 556, 228, 140) + noChao('central', 676, 228, 180) + '</svg>';

  const TELAS = [
    { cor: '#005CB9', html: () => `<div class="miolo sobre-azul">${logo('educabus', 264, 62, K.branco, 'educabus')}
        <h1 tabindex="-1">${esc(P.abertura_titulo)}</h1><p class="lead">${esc(P.abertura_texto)}</p>
        <button class="botao" type="button" data-segue>${esc(P.abertura_botao)}</button><button class="botao leve" type="button" data-link>${esc(P.compartilhar_botao)}</button><p role="status" data-link-aviso></p></div>
        ${cena()}<div class="rodape">${logo('ecourbis', 240, 72, K.preto, '')}<p>${esc(P.privacidade)}</p></div>`,
      liga: ligaCompartilhar },

    { cor: '#005CB9', html: () => `${topo(1)}<div class="miolo sobre-azul"><h2 tabindex="-1" id="pergunta">${esc(P.apelido_titulo)}</h2>
        <input class="campo" type="text" maxlength="20" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="next" aria-labelledby="pergunta" aria-describedby="dica" placeholder="${esc(P.apelido_campo)}">
        <div id="dica"><p><strong>${esc(P.apelido_aviso)}</strong></p><p>${esc(P.privacidade)}</p></div></div>${barra('azul')}`,
      liga(raiz, segue) {
        const c = raiz.querySelector('.campo'), ajusta = () => { const w = c.clientWidth || 300; c.style.fontSize = Math.max(18, caber(c.value || P.apelido_campo, 68, w - 8, TITULO, 700, -0.045)) + 'px'; };
        c.value = estado.apelido; ajusta(); document.fonts.ready.then(ajusta);
        c.addEventListener('input', () => { estado.apelido = limpa(c.value); raiz.querySelector('.aviso').textContent = ''; ajusta(); });
        c.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); segue(); } });
      },
      falta: () => estado.apelido ? '' : P.apelido_falta },

    { cor: '#90D5AC', html: () => `${topo(2)}<div class="miolo"><h2 tabindex="-1" id="pergunta">${esc(P.compromisso_titulo)}</h2><p>${esc(P.compromisso_texto)}</p>
        <div class="lista" role="radiogroup" aria-labelledby="pergunta">${TEXTOS.compromissos.map((c) => `<label class="opcao"><input type="radio" name="compromisso" value="${c.id}"><span class="bola"></span><span>${esc(c.texto)}</span></label>`).join('')}</div></div>${barra('')}`,
      liga: (raiz) => opcoes(raiz, 'compromisso', TEXTOS.compromissos, () => ''),
      falta: () => estado.compromisso ? '' : P.compromisso_falta },

    { cor: '#F2F2F2', html: () => `${topo(3)}<div class="miolo"><h2 tabindex="-1" id="pergunta">${esc(P.residuo_titulo)}</h2><p>${esc(P.residuo_texto)}</p>
        <div class="grade" role="radiogroup" aria-labelledby="pergunta">${TEXTOS.residuos.map((r) => `<label class="opcao"><input type="radio" name="residuo" value="${r.id}">${desenho(r.id)}<span>${esc(r.nome)}</span></label>`).join('')}</div></div>${barra('')}`,
      liga: (raiz) => opcoes(raiz, 'residuo', TEXTOS.residuos, (r) => r.frase),
      falta: () => estado.residuo ? '' : P.residuo_falta },

    { cor: '#005CB9', html: () => `<div class="miolo sobre-azul"><h2 tabindex="-1">${esc(troca(P.final_titulo, estado))}</h2><p>${esc(P.final_texto)}</p>
        <img class="certificado" width="1080" height="1920" alt="">
        <button class="texto" type="button" data-refazer>${esc(P.final_refazer)}</button>
        <div class="bloco"><p class="fecho">${esc(P.final_fecho)}</p><p>${esc(P.final_compartilhar)}</p><button class="botao leve" type="button" data-link>${esc(P.compartilhar_botao)}</button><p role="status" data-link-aviso></p></div></div>
        <div class="barra azul"><p class="aviso" role="status"></p><a class="botao" download="certificado_agente_ambiental_mirim.pdf">${esc(P.final_botao)}</a></div>`,
      liga(raiz) {
        const aviso = raiz.querySelector('.aviso'), botao = raiz.querySelector('a.botao');
        ligaCompartilhar(raiz); raiz.querySelector('[data-refazer]').addEventListener('click', () => history.go(1 - atual));
        botao.addEventListener('click', () => { if (botao.href) aviso.textContent = P.final_baixado + ' ' + P.final_ajuda; });
        criar(raiz.querySelector('.certificado'), botao).catch(() => { aviso.textContent = P.final_erro; botao.remove(); });
      } },
  ];

  function opcoes(raiz, campo, itens, frase) {
    const aviso = raiz.querySelector('.aviso');
    raiz.querySelectorAll('input').forEach((i) => {
      if (estado[campo] && estado[campo].id === i.value) { i.checked = true; aviso.textContent = frase(estado[campo]); }
      i.addEventListener('change', () => { estado[campo] = itens.find((x) => x.id === i.value); aviso.textContent = frase(estado[campo]); });
    });
  }
  function limpa(s) { return s.replace(/[\u0000-\u001f\u007f\ufffe\uffff\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/[\ud800-\udbff](?![\udc00-\udfff])|(^|[^\ud800-\udbff])[\udc00-\udfff]/g, '$1').replace(/\s+/g, ' ').trim(); }
  let urls = [];
  async function criar(img, botao) {
    urls.forEach((u) => URL.revokeObjectURL(u)); urls = [];
    await fontes;
    const e = { apelido: estado.apelido, compromisso: estado.compromisso.texto, residuo: estado.residuo }, cv = document.createElement('canvas');
    const textos = pintar(cartaz(e), cv, 2160);
    const url = cv.toDataURL('image/jpeg', 0.92); if (!url.startsWith('data:image/jpeg')) throw new Error('imagem');
    const jpg = Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0));
    const pdf = fazerPdf(jpg, cv.width, cv.height, textos, document.title, CARTAZ.w, CARTAZ.h);
    cv.width = cv.height = 0;
    urls = [URL.createObjectURL(new Blob([jpg], { type: 'image/jpeg' })), URL.createObjectURL(pdf)];
    img.src = urls[0]; botao.href = urls[1];
    img.alt = troca(P.final_imagem, { apelido: e.apelido, compromisso: e.compromisso, caminho: [e.residuo.nome, ...e.residuo.paradas.map((p) => p[1]), ...(e.residuo.volta ? [e.residuo.volta[1]] : [])].join(', ') });
  }
  const fontes = Promise.all([400, 600, 700].flatMap((p) => [document.fonts.load(`${p} 40px "${TITULO}"`, 'Aã'), document.fonts.load(`${p} 40px "${TEXTO}"`, 'Aã')]));
  let atual = 0;
  const pode = (n) => { for (let i = 1; i < Math.min(n, 4); i++) if (TELAS[i].falta()) return i; return n; };
  function mostra(n) {
    const antes = atual; atual = n = pode(n);
    const t = TELAS[n], raiz = el('<div style="display:contents"></div>'), segue = () => {
      const f = t.falta && t.falta(); if (f) { raiz.querySelector('.aviso').textContent = f; const c = raiz.querySelector('input'); if (c) c.focus({ preventScroll: c.type === 'radio' }); return; }
      history.pushState({ tela: n + 1 }, ''); mostra(n + 1);
    };
    raiz.innerHTML = t.html(); app.replaceChildren(raiz);
    document.documentElement.style.setProperty('--fundo', t.cor); document.querySelector('meta[name=theme-color]').content = t.cor;
    const b = raiz.querySelector('[data-segue]'), v = raiz.querySelector('.voltar'), c = raiz.querySelector('.passo svg');
    if (b) b.addEventListener('click', segue);
    if (v) v.addEventListener('click', () => history.back());
    if (c) { const lugar = (i) => `calc(${[0, 0, 50, 100, 100][i]}% - ${[0, 0, 23, 46, 46][i]}px)`; c.style.left = lugar(antes); c.getBoundingClientRect(); c.style.left = lugar(n); }
    if (t.liga) t.liga(raiz, segue);
    scrollTo(0, 0); if (n || antes) raiz.querySelector('h1,h2').focus({ preventScroll: true });
  }
  addEventListener('popstate', (e) => mostra((e.state && e.state.tela) || 0));
  history.replaceState({ tela: 0 }, ''); mostra(0);
})();
