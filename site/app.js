const $ = (s) => document.querySelector(s);
const num = (n) => n.toLocaleString('pt-BR');

/* Início: rótulos da cena e termostato */
const ROTULOS = [
  [735, 22, 'VRF', 'vrf'], [473, 160, 'Cassete', 'cassete'], [727, 172, 'Duto', 'duto'],
  [396, 297, 'Split', 'split'], [700, 287, 'Piso-teto', 'pisoteto'], [780, 417, 'Cortina de ar', 'cortina'],
];
$('#rotulos').innerHTML = ROTULOS.map(([x, y, t, id]) => {
  const w = t.length * 8.6 + 24;
  return `<a href="#p-${id}"><rect x="${x - w / 2}" y="${y - 14}" width="${w}" height="28" rx="14"/><text x="${x}" y="${y + 5.5}" text-anchor="middle">${t}</text></a>`;
}).join('');

function termostato() {
  const t = +$('#temp').value;
  const sala = t <= 25 ? `color-mix(in oklab, #d9f5f8 ${((t - 17) / 8) * 100}%, #5fd0e4)` : `color-mix(in oklab, #ff9a68 ${((t - 25) / 5) * 100}%, #fbe3d2)`;
  document.documentElement.style.setProperty('--sala', sala);
  document.documentElement.style.setProperty('--ritmo', `${(0.7 + (t - 17) * 0.16).toFixed(2)}s`);
  $('#tempv').textContent = `${t} °C`;
  $('#tempt').textContent = t < 20 ? 'Frio demais, gasta mais' : t < 23 ? 'Bem fresco' : t <= 26 ? 'Confortável' : 'Quente';
}
$('#temp').addEventListener('input', termostato);
termostato();

/* Orçamento: itens escolhidos */
let itens = lembrar('orcamento', []);
function mudar(nome, delta) {
  const i = itens.find((x) => x.nome === nome);
  if (i) i.q += delta; else if (delta > 0) itens.push({ nome, q: delta });
  itens = itens.filter((x) => x.q > 0);
  guardar('orcamento', itens);
  desenharLista();
  desenharGrade();
}
function desenharLista() {
  const total = itens.reduce((s, i) => s + i.q, 0);
  const c = $('.conta');
  c.hidden = !total; c.textContent = total;
  const l = $('#lista');
  l.replaceChildren();
  if (!itens.length) { const p = document.createElement('p'); p.textContent = 'Conte o que você precisa, ou escolha equipamentos no catálogo para eles aparecerem aqui.'; l.append(p); return; }
  const ul = document.createElement('ul');
  for (const i of itens) {
    const li = document.createElement('li'), n = document.createElement('span'), q = document.createElement('b');
    n.textContent = i.nome; q.textContent = i.q;
    const botao = (t, r, d) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', `${r} ${i.nome}`); b.onclick = () => mudar(i.nome, d); return b; };
    li.append(n, botao('−', 'Tirar um', -1), q, botao('+', 'Mais um', 1));
    ul.append(li);
  }
  l.append(ul);
}

/* Catálogo */
const FILTROS = [['todos', 'Todos'], ['casa', 'Casa'], ['comercio', 'Comércio'], ['industria', 'Indústria'], ['ar', 'Ventilação']];
let filtro = 'todos';
function desenharGrade() {
  $('#filtros').innerHTML = FILTROS.map(([id, t]) => `<button type="button" data-f="${id}" aria-pressed="${id === filtro}">${t}</button>`).join('');
  $('#grade').innerHTML = PRODUTOS.filter((p) => filtro === 'todos' || p.tipos.includes(filtro)).map((p) => {
    const tem = itens.find((i) => i.nome === p.nome);
    const acao = p.id === 'chiller'
      ? '<a class="add" href="chiller.html">Dimensionar chiller</a>'
      : `<button class="add" type="button" data-add="${p.nome}" aria-label="Adicionar ${p.nome} ao orçamento">${tem ? `No orçamento: ${tem.q}` : 'Adicionar ao orçamento'}</button>`;
    return `<article id="p-${p.id}" class="${p.tipos[0]}"><svg viewBox="0 0 240 160" aria-hidden="true">${p.desenho}</svg><h3>${p.nome}</h3><p class="faixa">${p.faixa}</p><p>${p.texto}</p><a class="mais" href="portfolio.html#${p.id}">Ver detalhes</a>${acao}</article>`;
  }).join('');
}
$('#filtros').addEventListener('click', (e) => { const f = e.target.dataset.f; if (f) { filtro = f; desenharGrade(); $(`[data-f=${f}]`).focus(); } });
$('#grade').addEventListener('click', (e) => { const n = e.target.dataset.add; if (n) { mudar(n, 1); $(`[data-add="${n}"]`).focus(); } });
$('#rotulos').addEventListener('click', () => { filtro = 'todos'; desenharGrade(); });

/* Calculadora de BTU */
const MODELOS = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];
let itemBtu = '';
function calcular() {
  const v = (id, min) => Math.max(min, parseFloat($(id).value) || 0);
  const area = v('#area', 0), pes = v('#pes', 1), ele = v('#ele', 0);
  const base = +document.querySelector('[name=sol]:checked').value;
  const total = Math.round(area * base + (pes - 1) * 600 + ele * 600);
  const m = MODELOS.find((x) => x >= total);
  $('#btu').textContent = m ? `${num(m)} BTU/h` : 'Projeto sob medida';
  $('#btud').textContent = `${num(area)} m² × ${base} BTU, mais ${num(pes - 1)} ${pes === 2 ? 'pessoa adicional' : 'pessoas adicionais'} e ${num(ele)} ${ele === 1 ? 'aparelho' : 'aparelhos'} a 600 BTU cada: ${num(total)} BTU/h.${m ? '' : ' Acima de 60.000 BTU/h, vale dividir em mais aparelhos ou usar duto, VRF ou rooftop.'}`;
  $('#escala').innerHTML = MODELOS.map((x) => `<i class="${x === m ? 'on' : ''}" style="height:${22 + (x / 60000) * 78}%"><span>${x / 1000} mil</span></i>`).join('');
  itemBtu = m ? `Ar-condicionado de ${num(m)} BTU/h (ambiente de ${num(area)} m²)` : `Projeto para ambiente de ${num(area)} m² (${num(total)} BTU/h)`;
}
$('#fbtu').addEventListener('input', calcular);
$('#fbtu').addEventListener('submit', (e) => e.preventDefault());
$('#addbtu').addEventListener('click', () => { mudar(itemBtu, 1); $('#orcamento').scrollIntoView(); });
calcular();

document.querySelector('[data-servico]').addEventListener('click', (e) => { $('#serv').value = e.target.dataset.servico; $('#orcamento').scrollIntoView(); });

$('#forc').addEventListener('submit', (e) => {
  e.preventDefault();
  const linhas = [`Olá! Sou ${$('#nome').value.trim()} e gostaria de um orçamento.`, '', `Cidade e bairro: ${$('#cidade').value.trim()}`, `Local: ${$('#local').value}`, `Preciso de: ${$('#serv').value}`];
  if (itens.length) linhas.push('', 'Equipamentos:', ...itens.map((i) => `- ${i.q} x ${i.nome}`));
  if ($('#msg').value.trim()) linhas.push('', $('#msg').value.trim());
  enviar(e.submitter?.value, 'Pedido de orçamento', linhas.join('\n'));
});

desenharLista();
desenharGrade();
if (location.hash.startsWith('#p-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
