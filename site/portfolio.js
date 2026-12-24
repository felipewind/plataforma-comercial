// Informações de cada produto do portfólio. A chave é o id do produto em produtos.js.
// São dados típicos de cada categoria, de exemplo: troque pelos modelos que a empresa vende.
const DETALHES = {
  split: { onde: 'Quartos, salas, consultórios e escritórios de até cerca de 40 m²', pontos: ['Rotação variável, com menos oscilação de temperatura', 'Versões só frio ou quente e frio', 'Instalação rápida, com pouca obra'], ficha: { Capacidade: '9.000 a 30.000 BTU/h', Alimentação: '220 V monofásico, na maioria dos modelos', Instalação: 'Parede, com condensadora externa', Controle: 'Controle remoto e Wi-Fi, conforme o modelo' }, atencao: 'Precisa de ponto de dreno e circuito elétrico exclusivo.' },
  multi: { onde: 'Apartamentos e casas com vários cômodos e pouco espaço externo', pontos: ['Uma condensadora para dois a cinco ambientes', 'Temperatura independente em cada cômodo', 'Fachada mais limpa'], ficha: { Capacidade: '18.000 a 48.000 BTU/h no conjunto', Alimentação: '220 V monofásico, na maioria dos modelos', Instalação: 'Evaporadoras de parede, cassete ou duto', Controle: 'Individual por ambiente' }, atencao: 'Se a condensadora parar, todos os ambientes ficam sem climatização.' },
  cassete: { onde: 'Lojas, recepções, restaurantes e salas de reunião com forro', pontos: ['Ar em quatro direções, sem jato direto forte', 'Libera as paredes', 'Bomba de dreno integrada em grande parte dos modelos'], ficha: { Capacidade: '18.000 a 60.000 BTU/h', Alimentação: '220 V ou 380 V', Instalação: 'Embutido no forro', Controle: 'Controle remoto ou de parede' }, atencao: 'O forro precisa ter altura livre para o equipamento e acesso para manutenção.' },
  pisoteto: { onde: 'Salões, academias, igrejas e restaurantes', pontos: ['Jato de ar longo, para ambientes profundos', 'Dispensa forro', 'Manutenção com acesso fácil'], ficha: { Capacidade: '18.000 a 60.000 BTU/h', Alimentação: '220 V ou 380 V', Instalação: 'Teto ou piso, aparente', Controle: 'Controle remoto' }, atencao: 'Faz mais ruído que o cassete, o que pesa em salas de reunião e quartos.' },
  duto: { onde: 'Casas de alto padrão, lojas e escritórios com forro', pontos: ['Só as grelhas ficam à vista', 'Uma máquina atende vários pontos', 'Aceita entrada de ar externo filtrado'], ficha: { Capacidade: '18.000 a 60.000 BTU/h', Alimentação: '220 V ou 380 V', Instalação: 'Embutido, com rede de dutos', Controle: 'Termostato de parede' }, atencao: 'A rede de dutos precisa de projeto para equilibrar a vazão e o ruído.' },
  vrf: { onde: 'Prédios comerciais, clínicas, hotéis e residências grandes', pontos: ['Muitas evaporadoras em um só circuito', 'Ajusta o consumo à carga de cada momento', 'Permite tubulações longas'], ficha: { Capacidade: 'A partir de 8 HP, com módulos combinados', Alimentação: '220 V ou 380 V trifásico', Instalação: 'Condensadoras na cobertura ou em área técnica', Controle: 'Individual, central ou ligado à automação' }, atencao: 'Exige projeto e instalador treinado no fabricante.' },
  rooftop: { onde: 'Supermercados, galpões, cinemas e grandes lojas', pontos: ['Conjunto completo em um só gabinete', 'Libera espaço interno', 'Pode usar ar externo quando o clima ajuda'], ficha: { Capacidade: '5 a 40 TR', Alimentação: '220 V, 380 V ou 440 V trifásico', Instalação: 'Cobertura, com dutos', Controle: 'Termostato ou automação' }, atencao: 'A cobertura precisa suportar o peso e permitir o içamento.' },
  chiller: { onde: 'Hospitais, shoppings, indústrias e data centers', pontos: ['Atende grandes áreas e processos com água gelada', 'Condensação a ar ou a água', 'Mais de uma unidade permite reserva'], ficha: { Capacidade: 'A partir de 20 TR', Alimentação: '380 V ou 440 V trifásico', Instalação: 'Área externa, cobertura ou casa de máquinas', Controle: 'Painel próprio, integrado à automação' }, atencao: 'O dimensionamento depende da aplicação. Use a ficha técnica para começar.' },
  fancoil: { onde: 'Ambientes atendidos por central de água gelada', pontos: ['Controle por ambiente', 'Nenhum fluido refrigerante dentro da sala', 'Versões pequenas e de grande vazão'], ficha: { Capacidade: '1 a 40 TR', Alimentação: '220 V ou 380 V', Instalação: 'Aparente, embutido ou em casa de máquinas', Controle: 'Válvula de água e termostato' }, atencao: 'Só funciona ligado a um chiller ou a outra fonte de água gelada.' },
  cortina: { onde: 'Portas de lojas, farmácias, restaurantes e câmaras frias', pontos: ['Reduz a perda de frio com a porta aberta', 'Dificulta a entrada de poeira e insetos', 'Pode ligar junto com a porta'], ficha: { Largura: '90 a 200 cm', Alimentação: '220 V monofásico', Instalação: 'Sobre a porta, cobrindo toda a largura', Controle: 'Controle remoto ou sensor de porta' }, atencao: 'Não resfria: ela trabalha junto com o ar-condicionado.' },
  exaustao: { onde: 'Cozinhas, banheiros, garagens e áreas de produção', pontos: ['Remove calor, fumaça, umidade e odores', 'Modelos axiais, centrífugos e em linha', 'Pode trabalhar com sensor ou temporizador'], ficha: { Vazão: 'Definida em projeto, em m³/h', Alimentação: '127 V, 220 V ou 380 V', Instalação: 'Parede, duto ou cobertura', Controle: 'Interruptor, sensor ou inversor' }, atencao: 'Todo ar retirado precisa de um caminho para o ar novo entrar.' },
  renovacao: { onde: 'Escritórios, escolas, clínicas e salas cheias', pontos: ['Traz ar externo filtrado', 'Ajuda a controlar o gás carbônico no ambiente', 'Pode recuperar energia do ar que sai'], ficha: { Filtros: 'Grossos, finos e HEPA, conforme o uso', Alimentação: '220 V', Instalação: 'Forro, com dutos', Controle: 'Contínuo ou por sensor de CO₂' }, atencao: 'Os filtros têm troca periódica, que entra no plano de manutenção.' },
};

const lista = document.getElementById('lista-produtos');
document.getElementById('indice').innerHTML = PRODUTOS.map((p) => `<a href="#${p.id}">${p.nome}</a>`).join('');
lista.innerHTML = PRODUTOS.map((p) => {
  const d = DETALHES[p.id];
  const acao = p.id === 'chiller' ? '<a class="btn escuro" href="chiller.html">Dimensionar chiller</a>' : `<button class="btn escuro" type="button" data-add="${p.nome}">Adicionar ao orçamento</button>`;
  return `<article id="${p.id}" class="produto ${p.tipos[0]}"><svg viewBox="0 0 240 160" aria-hidden="true">${p.desenho}</svg><div><h2>${p.nome}</h2><p class="intro">${p.texto}</p><p><b>Onde usar:</b> ${d.onde}.</p><ul>${d.pontos.map((x) => `<li>${x}</li>`).join('')}</ul></div><div class="tec"><dl>${Object.entries(d.ficha).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><p><b>Atenção:</b> ${d.atencao}</p>${acao}</div></article>`;
}).join('');

function contar() {
  const itens = lembrar('orcamento', []), c = document.querySelector('.conta'), total = itens.reduce((s, i) => s + i.q, 0);
  c.hidden = !total; c.textContent = total;
  for (const b of lista.querySelectorAll('[data-add]')) { const i = itens.find((x) => x.nome === b.dataset.add); b.textContent = i ? `No orçamento: ${i.q}` : 'Adicionar ao orçamento'; }
}
lista.addEventListener('click', (e) => {
  const nome = e.target.dataset.add;
  if (!nome) return;
  const itens = lembrar('orcamento', []), i = itens.find((x) => x.nome === nome);
  if (i) i.q++; else itens.push({ nome, q: 1 });
  guardar('orcamento', itens);
  contar();
});
addEventListener('pageshow', contar);
contar();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
