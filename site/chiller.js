// Ficha de dimensionamento de chiller. Para mudar as perguntas, edite BLOCOS.
// t: numero, texto, area (texto longo), lista (uma opção), varios (várias opções)
// so: aplicações em que o campo aparece (sem "so", aparece em todas)
// se: [campo, valores] mostra o campo só quando outro tem um desses valores
// ess: essencial para o dimensionamento
const TIPOS = { hospital: 'Hospital', industria: 'Indústria', shopping: 'Shopping', outro: 'Outro prédio' };
const NAO_SEI = 'Não sei';
const PREDIO = ['hospital', 'shopping', 'outro'];

const BLOCOS = [
  { nome: 'Projeto', campos: [
    { id: 'obra', r: 'Situação', t: 'lista', op: ['Instalação nova', 'Troca do chiller atual', 'Ampliação do sistema'], ess: 1, largo: 1 },
    { id: 'atual', r: 'Equipamento atual', t: 'texto', dica: 'Marca, modelo, capacidade e ano, se souber.', se: ['obra', ['Troca do chiller atual', 'Ampliação do sistema']], largo: 1 },
    { id: 'local', r: 'Cidade e estado da instalação', t: 'texto', ess: 1, dica: 'Define a temperatura externa e a altitude de projeto.' },
    { id: 'prazo', r: 'Prazo desejado', t: 'lista', menu: 1, op: ['Urgente', 'Até 3 meses', 'De 3 a 6 meses', 'Mais de 6 meses', 'Só estudo por enquanto'] },
  ] },
  { nome: 'Hospital', so: ['hospital'], campos: [
    { id: 'leitos', r: 'Leitos de internação', t: 'numero', ess: 1 },
    { id: 'uti', r: 'Leitos de UTI', t: 'numero' },
    { id: 'cirurgia', r: 'Salas cirúrgicas', t: 'numero', ess: 1, dica: 'Pedem mais ar externo, filtragem e controle de umidade.' },
    { id: 'isolamento', r: 'Quartos de isolamento', t: 'numero' },
    { id: 'imagem', r: 'Exames e áreas com carga própria', t: 'varios', op: ['Ressonância magnética', 'Tomografia', 'Hemodinâmica', 'Raio X', 'Laboratório', 'Farmácia de manipulação', 'Central de esterilização', 'Sala de TI'], largo: 1 },
    { id: 'aguaimagem', r: 'Algum equipamento médico precisa de água gelada direta?', t: 'lista', op: ['Sim', 'Não', NAO_SEI], dica: 'Comum em ressonância. Se sim, informe a potência nas observações.', largo: 1 },
  ] },
  { nome: 'Shopping', so: ['shopping'], campos: [
    { id: 'abl', r: 'Área de lojas (ABL)', t: 'numero', un: 'm²', ess: 1 },
    { id: 'mall', r: 'Corredores e áreas comuns', t: 'numero', un: 'm²' },
    { id: 'praca', r: 'Praça de alimentação', t: 'numero', un: 'm²', ess: 1 },
    { id: 'cinema', r: 'Lugares de cinema ou teatro', t: 'numero' },
    { id: 'claraboia', r: 'Claraboia ou teto de vidro', t: 'numero', un: 'm²' },
    { id: 'lojas', r: 'Como as lojas são atendidas', t: 'lista', menu: 1, op: ['Água gelada para cada loja', 'Ar pronto pela central', 'Lojas têm sistema próprio', NAO_SEI] },
    { id: 'termo', r: 'Interesse em termoacumulação', t: 'lista', op: ['Sim', 'Não', NAO_SEI], dica: 'Produz gelo ou água gelada fora do horário de ponta para reduzir a demanda de energia.', largo: 1 },
  ] },
  { nome: 'Processo industrial', so: ['industria'], campos: [
    { id: 'processo', r: 'O que o chiller vai resfriar', t: 'lista', menu: 1, ess: 1, op: ['Injeção ou sopro de plástico', 'Alimentos e bebidas', 'Farmacêutico ou químico', 'Laser, solda ou usinagem', 'Hidráulica ou óleo', 'Climatização da fábrica', 'Outro processo'] },
    { id: 'tolerancia', r: 'Variação de temperatura aceita', t: 'numero', un: '± °C' },
    { id: 'circuito', r: 'Circuito de água', t: 'lista', op: ['Fechado', 'Aberto, com tanque', NAO_SEI] },
    { id: 'tanque', r: 'Volume do tanque', t: 'numero', un: 'litros', se: ['circuito', ['Aberto, com tanque']] },
    { id: 'regime', r: 'Como a carga se comporta', t: 'lista', op: ['Constante', 'Com picos', 'Por bateladas'], ess: 1, largo: 1 },
    { id: 'batelada', r: 'Batelada', t: 'texto', dica: 'Produto, massa, temperatura inicial e final, e tempo para resfriar.', se: ['regime', ['Por bateladas']], largo: 1 },
    { id: 'material', r: 'Restrições do processo', t: 'varios', op: ['Contato com alimento', 'Fluido corrosivo', 'Exige aço inox', 'Área classificada (risco de explosão)', 'Muita poeira ou óleo no ar'], largo: 1 },
  ] },
  { nome: 'Área climatizada', so: PREDIO, campos: [
    { id: 'uso', r: 'Uso do prédio', t: 'texto', so: ['outro'], dica: 'Hotel, escritório, data center, universidade.', ess: 1, largo: 1 },
    { id: 'area', r: 'Área climatizada total', t: 'numero', un: 'm²', ess: 1 },
    { id: 'pe', r: 'Pé-direito médio', t: 'numero', un: 'm' },
    { id: 'pessoas', r: 'Pessoas no horário de pico', t: 'numero', ess: 1 },
    { id: 'arext', r: 'Ar externo', t: 'numero', un: 'm³/h', dica: 'Se já houver projeto de ventilação.' },
    { id: 'fachada', r: 'Vidro na fachada', t: 'lista', op: ['Pouco', 'Médio', 'Quase tudo'] },
    { id: 'sol', r: 'Fachada com mais sol', t: 'lista', menu: 1, op: ['Norte', 'Oeste', 'Leste', 'Sul', 'Várias'] },
  ] },
  { nome: 'Carga térmica e água gelada', dica: 'Informe a carga, se já tiver o cálculo, ou a vazão e as temperaturas: a ficha calcula o resto.', campos: [
    { id: 'carga', r: 'Carga térmica', t: 'numero', dica: 'Deixe em branco se não souber.' },
    { id: 'unidade', r: 'Unidade da carga', t: 'lista', menu: 1, op: ['TR', 'kW', 'kcal/h', 'BTU/h'], padrao: 'TR' },
    { id: 'saida', r: 'Água saindo do chiller', t: 'numero', un: '°C', ess: 1, neg: 1, dica: 'Em climatização, 7 °C é um valor usual.' },
    { id: 'retorno', r: 'Água voltando ao chiller', t: 'numero', un: '°C', ess: 1, neg: 1, dica: 'Em climatização, 12 °C é um valor usual.' },
    { id: 'vazao', r: 'Vazão de água', t: 'numero', un: 'm³/h' },
    { id: 'folga', r: 'Folga para expansão', t: 'numero', un: '%' },
    { id: 'fluido', r: 'Fluido', t: 'lista', op: ['Água', 'Água com glicol', 'Outro'], padrao: 'Água' },
    { id: 'glicol', r: 'Glicol ou outro fluido', t: 'texto', dica: 'Tipo e concentração em %.', se: ['fluido', ['Água com glicol', 'Outro']] },
  ] },
  { nome: 'Operação e segurança', campos: [
    { id: 'horas', r: 'Horas de uso por dia', t: 'numero', un: 'h', max: 24, ess: 1 },
    { id: 'dias', r: 'Dias por semana', t: 'numero', max: 7 },
    { id: 'minima', r: 'Menor carga do dia', t: 'numero', un: '%', max: 100, dica: 'À noite ou na baixa temporada. Define quantos compressores e o controle de capacidade.' },
    { id: 'gerador', r: 'O chiller entra no gerador?', t: 'lista', op: ['Sim', 'Não', NAO_SEI] },
    { id: 'reserva', r: 'Se um chiller parar', t: 'lista', op: ['Pode esperar o conserto', 'Precisa manter parte da carga', 'Precisa de reserva para 100%'], ess: 1, largo: 1 },
    { id: 'extras', r: 'Interesse em', t: 'varios', op: ['Compressor inverter', 'Recuperar calor para água quente', 'Automação predial (BMS)', 'Fluido refrigerante de baixo impacto'], largo: 1 },
  ] },
  { nome: 'Local da instalação', campos: [
    { id: 'cond', r: 'Condensação', t: 'lista', op: ['A ar', 'A água, com torre', NAO_SEI], ess: 1, dica: 'A ar é mais simples e não consome água. A água costuma ser mais eficiente em sistemas grandes.', largo: 1 },
    { id: 'torre', r: 'Torre de resfriamento', t: 'lista', op: ['Já existe', 'Precisa incluir'], se: ['cond', ['A água, com torre']], largo: 1 },
    { id: 'tmax', r: 'Temperatura externa máxima', t: 'numero', un: '°C' },
    { id: 'altitude', r: 'Altitude', t: 'numero', un: 'm' },
    { id: 'onde', r: 'Onde vai ficar', t: 'lista', menu: 1, op: ['Cobertura', 'Térreo externo', 'Casa de máquinas', 'Subsolo', 'A definir'], ess: 1 },
    { id: 'espaco', r: 'Espaço disponível', t: 'texto', dica: 'Comprimento × largura × altura, em metros.' },
    { id: 'distancia', r: 'Distância até o ponto mais longe', t: 'numero', un: 'm', dica: 'Percurso do tubo, para escolher a bomba.' },
    { id: 'desnivel', r: 'Desnível até o ponto mais alto', t: 'numero', un: 'm' },
    { id: 'bombas', r: 'Bombas de água gelada', t: 'lista', op: ['Já existem', 'Precisa incluir', NAO_SEI] },
    { id: 'tensao', r: 'Tensão trifásica', t: 'lista', menu: 1, op: ['220 V', '380 V', '440 V', '460 V', 'Outra', NAO_SEI], ess: 1 },
    { id: 'demanda', r: 'Energia disponível', t: 'numero', un: 'kVA' },
    { id: 'ruido', r: 'Limite de ruído', t: 'numero', un: 'dB(A)', dica: 'Importante perto de quartos ou vizinhos.' },
    { id: 'ambiente', r: 'Condições do local', t: 'varios', op: ['Beira-mar', 'Vizinhos próximos', 'Acesso difícil para guindaste', 'Laje sem reforço'], largo: 1 },
    { id: 'obs', r: 'Observações', t: 'area', largo: 1 },
  ] },
  { nome: 'Seus dados', campos: [
    { id: 'contato', r: 'Nome', t: 'texto', obr: 1, auto: 'name' },
    { id: 'empresa', r: 'Empresa', t: 'texto', auto: 'organization' },
    { id: 'fone', r: 'Telefone com DDD', t: 'texto', obr: 1, auto: 'tel', tipo: 'tel' },
    { id: 'mail', r: 'E-mail', t: 'texto', auto: 'email', tipo: 'email' },
  ] },
];

const form = document.getElementById('ficha');
const el = (id) => document.getElementById(id);
const fmt = (n, c = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: c });
const campos = BLOCOS.flatMap((b) => b.campos.map((c) => ({ ...c, bloco: b })));

const estado = lembrar('ficha-chiller', {});
for (const c of campos) if (c.padrao && !estado[c.id]) estado[c.id] = c.padrao;
const pedido = new URLSearchParams(location.search).get('tipo');
if (Object.hasOwn(TIPOS, pedido ?? '')) estado.tipo = pedido;
if (!Object.hasOwn(TIPOS, estado.tipo ?? '')) estado.tipo = 'hospital';

function desenharCampo(c) {
  const cls = `campo${c.largo ? ' largo' : ''}`;
  const rot = `<span class="${c.ess ? 'ess' : ''}">${c.r}${c.obr ? ' (obrigatório)' : ''}</span>`;
  const dica = c.dica ? `<span class="dica">${c.dica}</span>` : '';
  if (c.t === 'varios' || (c.t === 'lista' && !c.menu)) {
    const tipo = c.t === 'varios' ? 'checkbox' : 'radio';
    return `<fieldset class="${cls}" data-id="${c.id}"><legend>${rot}${dica}</legend><div class="opcoes">${c.op.map((o, i) => `<label><input type="${tipo}" id="${c.id}-${i}" name="${c.id}" value="${o}"><span>${o}</span></label>`).join('')}</div></fieldset>`;
  }
  let entrada;
  if (c.t === 'lista') entrada = `<select id="${c.id}" name="${c.id}">${c.padrao ? '' : '<option value="">Escolha</option>'}${c.op.map((o) => `<option>${o}</option>`).join('')}</select>`;
  else if (c.t === 'area') entrada = `<textarea id="${c.id}" name="${c.id}" rows="4"></textarea>`;
  else if (c.t === 'numero') entrada = `<input id="${c.id}" name="${c.id}" type="number" inputmode="${c.neg ? 'text' : 'decimal'}" step="any"${c.neg ? '' : ' min="0"'}${c.max ? ` max="${c.max}"` : ''}>`;
  else entrada = `<input id="${c.id}" name="${c.id}" type="${c.tipo ?? 'text'}"${c.auto ? ` autocomplete="${c.auto}"` : ''}${c.obr ? ' required' : ''}>`;
  return `<div class="${cls}" data-id="${c.id}"><label for="${c.id}">${rot}<span class="un">${entrada}${c.un ? `<i>${c.un}</i>` : ''}</span></label>${dica}</div>`;
}

form.innerHTML = `<fieldset><legend><h2>Onde o chiller vai trabalhar?</h2></legend><div class="tipos">${Object.entries(TIPOS).map(([id, n]) => `<label><input type="radio" id="tipo-${id}" name="tipo" value="${id}"><span>${n}</span></label>`).join('')}</div></fieldset>`
  + BLOCOS.map((b, i) => `<section class="bloco" data-b="${i}"><h2>${b.nome}</h2>${b.dica ? `<p>${b.dica}</p>` : ''}<div class="campos">${b.campos.map(desenharCampo).join('')}</div></section>`).join('')
  + `<div class="fim"><h2>Enviar a ficha</h2><p>A mensagem abre pronta no seu aplicativo, e você revisa antes de enviar. Suas respostas ficam salvas neste aparelho.</p><div class="acoes"><button class="btn quente" value="whats">Enviar pelo WhatsApp</button><button class="btn vazado" value="email">Enviar por e-mail</button><button class="btn vazado" type="button" id="pdf">Salvar em PDF</button></div><div><button class="btn vazado" type="button" id="limpar">Limpar respostas</button></div></div>`;

function preencher() {
  for (const i of form.querySelectorAll('[name]')) {
    const v = estado[i.name];
    if (i.type === 'radio') i.checked = v === i.value;
    else if (i.type === 'checkbox') i.checked = (v ?? []).includes(i.value);
    else i.value = v ?? '';
  }
}

const serve = (x) => !x.so || x.so.includes(estado.tipo);
const visivel = (c) => serve(c.bloco) && serve(c) && (!c.se || c.se[1].includes(estado[c.se[0]]));
const vazio = (c) => estado[c.id] === undefined || estado[c.id] === '' || estado[c.id].length === 0;

// Carga: valor informado ou vazão × diferença de temperatura (água: 1,163 kWh por m³ e °C).
const KW = { TR: 3.517, kW: 1, 'kcal/h': 1 / 860, 'BTU/h': 1 / 3412.14 };
const valor = (id) => (estado[id] === undefined || estado[id] === '' ? NaN : parseFloat(estado[id]));
function carga() {
  const dt = valor('retorno') - valor('saida'), vazao = valor('vazao'), dita = valor('carga');
  const agua = estado.fluido === 'Água';
  const porVazao = agua && dt > 0 && vazao > 0 ? vazao * 1.163 * dt : null;
  const kw = dita > 0 ? dita * KW[estado.unidade] : porVazao;
  return { kw, porVazao, dita: dita > 0, dt, agua, folga: valor('folga') > 0 ? valor('folga') : 0 };
}
function textoCarga(c = carga()) {
  if (c.dt <= 0) return 'A água precisa voltar mais quente do que sai. Confira as duas temperaturas.';
  if (!c.kw) return c.agua ? 'Aparece aqui quando você informar a carga, ou a vazão e as temperaturas da água. Sem esses dados, a equipe calcula a carga pelo projeto.' : 'Com glicol ou outro fluido, informe a carga. A equipe corrige a vazão pelas propriedades do fluido.';
  const p = [c.folga ? `${fmt(c.kw * (1 + c.folga / 100), 0)} kW, já com ${fmt(c.folga)}% de folga sobre ${fmt(c.kw, 0)} kW.` : `${fmt(c.kw, 0)} kW.`];
  if (c.dita && c.agua && c.dt > 0) p.push(`Pede ${fmt(c.kw / (1.163 * c.dt))} m³/h de água com diferença de ${fmt(c.dt)} °C.`);
  if (c.dita && c.porVazao && Math.abs(c.porVazao / c.kw - 1) > 0.1) p.push(`A vazão informada corresponde a ${fmt(c.porVazao / 3.517)} TR. Vale conferir os dados.`);
  return p.join(' ');
}

function atualizar() {
  BLOCOS.forEach((b, i) => { form.querySelector(`[data-b="${i}"]`).hidden = !serve(b); });
  for (const c of campos) form.querySelector(`[data-id="${c.id}"]`).hidden = !visivel(c);
  const c = carga();
  el('tr').textContent = c.kw ? `${fmt(c.kw * (1 + c.folga / 100) / 3.517)} TR` : '– TR';
  el('trd').textContent = textoCarga(c);
  el('trd').className = c.dt <= 0 ? 'aviso' : '';
  const ess = campos.filter((x) => x.ess && visivel(x)), falta = ess.filter(vazio);
  el('prog').style.width = `${((ess.length - falta.length) / ess.length) * 100}%`;
  el('progd').innerHTML = falta.length ? `${ess.length - falta.length} de ${ess.length} itens essenciais preenchidos.<span class="so-largo"> Faltam:</span>` : 'Todos os itens essenciais estão preenchidos.';
  el('falta').innerHTML = falta.slice(0, 5).map((x) => `<li><button type="button" data-ir="${x.id}">${x.r}</button></li>`).join('') + (falta.length > 5 ? `<li>e mais ${falta.length - 5}</li>` : '');
}

form.addEventListener('input', (e) => {
  const i = e.target;
  if (!i.name) return;
  estado[i.name] = i.type === 'checkbox' ? [...form.querySelectorAll(`[name="${i.name}"]:checked`)].map((x) => x.value) : i.value;
  guardar('ficha-chiller', estado);
  atualizar();
});
el('falta').addEventListener('click', (e) => {
  const id = e.target.dataset.ir;
  if (!id) return;
  const alvo = form.querySelector(`[data-id="${id}"]`);
  alvo.scrollIntoView({ block: 'center' });
  alvo.querySelector('input,select,textarea').focus({ preventScroll: true });
});

/* Ficha pronta: [título, [[pergunta, resposta]]] */
function ficha() {
  const partes = [];
  for (const b of BLOCOS) {
    if (!serve(b)) continue;
    const linhas = campos.filter((c) => c.bloco === b && visivel(c) && !vazio(c) && !(c.id === 'unidade' && vazio(campos.find((x) => x.id === 'carga'))))
      .map((c) => [c.r, Array.isArray(estado[c.id]) ? estado[c.id].join(', ') : `${c.t === 'numero' ? fmt(parseFloat(estado[c.id]), 2) : estado[c.id].trim()}${c.un ? ` ${c.un}` : ''}`]);
    if (linhas.length) partes.push([b.nome, linhas]);
  }
  const c = carga();
  if (c.kw) partes.push(['Carga estimada', [['Capacidade', `${fmt(c.kw * (1 + c.folga / 100) / 3.517)} TR`], ['Detalhe', textoCarga(c)]]]);
  const falta = campos.filter((x) => x.ess && visivel(x) && vazio(x)).map((x) => x.r);
  if (falta.length) partes.push(['A levantar', [['Itens essenciais em branco', falta.join('; ')]]]);
  return partes;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const titulo = `Dimensionamento de chiller: ${TIPOS[estado.tipo]}`;
  const texto = [titulo, ...ficha().map(([t, l]) => `\n${t.toUpperCase()}\n${l.map(([a, b]) => `${a}: ${b}`).join('\n')}`)].join('\n');
  enviar(e.submitter?.value, titulo, texto);
});
el('pdf').addEventListener('click', () => {
  const add = (pai, tag, txt) => { const n = document.createElement(tag); if (txt) n.textContent = txt; pai.append(n); return n; };
  const f = el('impressa');
  f.replaceChildren();
  add(f, 'h1', `Dimensionamento de chiller: ${TIPOS[estado.tipo]}`);
  add(f, 'p', `${EMPRESA.nome}, ${new Date().toLocaleDateString('pt-BR')}`);
  for (const [t, l] of ficha()) { add(f, 'h2', t); const tab = add(f, 'table'); for (const [a, b] of l) { const tr = add(tab, 'tr'); add(tr, 'td', a); add(tr, 'td', b); } }
  print();
});
// Limpar pede um segundo toque, para não apagar tudo sem querer.
el('limpar').addEventListener('click', (e) => {
  const b = e.currentTarget;
  if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Toque de novo para apagar tudo'; setTimeout(() => { delete b.dataset.ok; b.textContent = 'Limpar respostas'; }, 4000); return; }
  const tipo = estado.tipo;
  for (const k of Object.keys(estado)) delete estado[k];
  estado.tipo = tipo;
  for (const c of campos) if (c.padrao) estado[c.id] = c.padrao;
  guardar('ficha-chiller', estado);
  preencher(); atualizar(); scrollTo(0, 0);
});

preencher();
atualizar();
