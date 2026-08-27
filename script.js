const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  });
});

const tasks = [...document.querySelectorAll('[data-task]')];
const progressText = document.querySelector('#progress-text');
const progressBar = document.querySelector('#progress-bar');

function updateProgress() {
  const completed = tasks.filter((task) => task.checked).length;
  progressText.textContent = `${completed} de ${tasks.length} etapas`;
  progressBar.style.width = `${(completed / tasks.length) * 100}%`;
}

tasks.forEach((task) => task.addEventListener('change', updateProgress));
