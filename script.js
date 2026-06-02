const toggleBtn = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

if (toggleBtn && nav) {
  toggleBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (e) => {
    if (e.target.matches('a')) {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false')
    }
  });
}
 
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
       document.body.classList.add('scrolled');
    } else {
      document.body.classList.remove('scrolled');
    }
});

const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
        }
    });
}, {threshold: 0.15});

reveals.forEach (el => io.observe(el));