// Usado por todas as páginas: dados da empresa e envio de mensagens.
for (const el of document.querySelectorAll('[data-c]')) el.textContent = EMPRESA[el.dataset.c];
document.querySelector('.versao').textContent = `Versão ${VERSAO}`;

function enviar(canal, assunto, texto) {
  const t = encodeURIComponent(texto);
  if (canal === 'email') location.href = `mailto:${EMPRESA.email.endsWith('.example') ? '' : EMPRESA.email}?subject=${encodeURIComponent(assunto)}&body=${t}`;
  else window.open(`https://wa.me/${EMPRESA.whatsapp}?text=${t}`, '_blank', 'noopener');
}
function guardar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegação privada */ } }
function lembrar(chave, padrao) { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } }

const menu = document.getElementById('menu'), abrir = document.querySelector('.abrir');
const mostrarMenu = (sim) => { menu.classList.toggle('aberto', sim); abrir.setAttribute('aria-expanded', sim); };
abrir.addEventListener('click', () => mostrarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', () => mostrarMenu(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { mostrarMenu(false); abrir.focus(); } });
