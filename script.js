document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menu?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name') || '';
  const email = data.get('email') || '';
  const service = data.get('service') || '';
  const message = data.get('message') || '';
  const text = `Hola NEXVIA DIGITAL.\nMi nombre: ${name}\nMi correo: ${email}\nServicio: ${service}\nMensaje: ${message}`;
  window.open(`https://wa.me/17066312845?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
