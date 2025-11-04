  function toggleNav() {
  const menu = document.getElementById('menu');
  menu.style.display = (menu.style.display === 'block') ? '' : 'block';
}

function handleForm(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  alert(`Thanks, ${name}! This demo form does not send yet. Add a backend or mailto service.`);
}

document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const fills = document.querySelectorAll('.fill');
  fills.forEach((fill) => {
    const width = fill.style.width;
    fill.style.width = '0%';
    setTimeout(() => (fill.style.width = width), 700);
  });
});
