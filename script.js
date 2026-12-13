const btnIniciar = document.getElementById('btn-iniciar');
const overlay = document.getElementById('overlay');
const musica = document.getElementById('musica');
const palco = document.getElementById('palco');

function adicionarBichinho() {
  const img = document.createElement('img');
  img.src = 'bichinho.gif';
  img.className = 'bichinho';
  palco.appendChild(img);
}

btnIniciar.addEventListener('click', () => {
  overlay.style.display = 'none';
  document.body.classList.add('festa-ativa');
  musica.play();

  for (let i = 0; i < 12; i++) {
    adicionarBichinho();
  }
});

document.body.addEventListener('click', (e) => {
  if (e.target !== btnIniciar) {
    adicionarBichinho();
  }
});
