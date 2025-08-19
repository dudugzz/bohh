window.addEventListener("DOMContentLoaded", () => {

  // Reveal textos ao scroll
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
      else entry.target.classList.remove("active");
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // Container de corações no footer
  const footer = document.getElementById('footer');

  const createHeart = () => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.innerHTML = '🤍';
    footer.appendChild(heart);
    setTimeout(() => footer.removeChild(heart), 4000);
  }

  setInterval(createHeart, 500);

  // Botão para trocar de div
  const switchButton = document.getElementById('switchButton');
  const page1 = document.getElementById('page1');
  const page2 = document.getElementById('page2');

  switchButton.addEventListener('click', () => {
  // Faz o botão desaparecer
  switchButton.classList.add('fade-out');

  // Espera meio segundo pra sumir totalmente
  setTimeout(() => {
    page1.style.display = 'none';
    page2.style.display = 'block';
    page2.classList.add('fade-in');

    // Força o scroll pro topo
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reaplicar o observer nos novos elementos
    const newReveals = page2.querySelectorAll('.reveal');
    newReveals.forEach(el => observer.observe(el));
  }, 500);
});
});

// Criar corações caindo
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * (window.innerWidth - 30) + 'px'; // evita cortar na direita
  heart.style.fontSize = (15 + Math.random()*20) + 'px';
  heart.innerText = '🤍';
  document.getElementById('hearts-container').appendChild(heart);

  // Remove após 5s
  setTimeout(() => {
    heart.remove();
  }, 5000);
}

// Começar corações quando page2 aparece
function startHearts() {
  createHeart(); // cria um na hora
  return setInterval(createHeart, 300);
}

// Quando page2 aparece após botão
switchButton.addEventListener('click', () => {
  switchButton.classList.add('fade-out');
  setTimeout(() => {
    page1.style.display = 'none';
    page2.style.display = 'block';
    page2.classList.add('fade-in');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Fade-in nos textos
    const newReveals = page2.querySelectorAll('.reveal');
    newReveals.forEach(el => el.classList.add('fade-in'));

    // Começa corações caindo
    heartInterval = startHearts();
  }, 500);
});

