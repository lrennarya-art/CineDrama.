const estrelas = document.getElementById('estrelas');
const enviar = document.getElementById('enviar');
const mensagem = document.getElementById('mensagem');
const nome = document.getElementById('nome');
const titulo = document.getElementById('titulo');
const comentario = document.getElementById('comentario');

let nota = 0;

function renderizarEstrelas(selecionadas = 0) {
  estrelas.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const estrela = document.createElement('span');
    estrela.textContent = '★';
    estrela.classList.add('star');
    if (i <= selecionadas) estrela.classList.add('filled');
    estrela.addEventListener('click', () => {
      nota = i;
      renderizarEstrelas(i);
    });
    estrelas.appendChild(estrela);
  }
}

renderizarEstrelas();

enviar.addEventListener('click', () => {
  const nomeVal = nome.value.trim();
  const tituloVal = titulo.value.trim();
  const comentarioVal = comentario.value.trim();

  if (!nomeVal || !tituloVal || nota === 0) {
    mensagem.textContent = 'Por favor, preencha todos os campos e escolha uma nota!';
    mensagem.style.color = 'red';
    return;
  }

 
  mensagem.textContent = `Obrigada, ${nomeVal}! Sua avaliação sobre "${tituloVal}" foi enviada com sucesso.`;
  mensagem.style.color = '#d995ff';


  nome.value = '';
  titulo.value = '';
  comentario.value = '';
  nota = 0;
  renderizarEstrelas();
});