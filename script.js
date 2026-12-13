const btnIniciar = document.getElementById('btn-iniciar');
const overlay = document.getElementById('overlay');
const musica = document.getElementById('musica');
const palco = document.getElementById('palco');

function criarBichinhoVoando() {
  const img = document.createElement('img');
  img.src = 'bichinho.gif';
  img.className = 'bichinho-voando';

  const tamanho = Math.floor(Math.random() * 140) + 60; // entre 60px e 200px
  const topo = Math.floor(Math.random() * 90); // posição vertical aleatória
  const duracao = (Math.random() * 4 + 2.5).toFixed(1); // velocidade entre 2.5s e 6.5s
  const atraso = -(Math.random() * 5).toFixed(1); // começa já espalhado na tela

  img.style.width = `${tamanho}px`;
  img.style.top = `${topo}vh`;
  img.style.animationDuration = `${duracao}s`;
  img.style.animationDelay = `${atraso}s`;

  palco.appendChild(img);
}

btnIniciar.addEventListener('click', () => {
  overlay.style.display = 'none';
  document.body.classList.add('festa-ativa');
  musica.play();

  for (let i = 0; i < 18; i++) {
    criarBichinhoVoando();
  }
});

document.body.addEventListener('click', (e) => {
  if (e.target !== btnIniciar) {
    criarBichinhoVoando();
  }
});
