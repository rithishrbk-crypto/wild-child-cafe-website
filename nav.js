// mobile nav toggle + hide-on-scroll + shrink + back-to-top — shared across all pages
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  let lastY = window.scrollY;
  const navEl = document.querySelector('.site-nav');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (navEl) {
      if (y > lastY && y > 200) { navEl.style.transform = 'translateY(-100%)'; }
      else { navEl.style.transform = 'translateY(0)'; }
      navEl.classList.toggle('scrolled', y > 40);
    }
    if (backToTop) backToTop.classList.toggle('show', y > 600);
    lastY = y;
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Newsletter form (static — no backend, just a friendly confirmation)
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('newsletterMsg');
      const input = nlForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        msg.textContent = "Thanks — you're on the list! 🌺";
        input.value = '';
      } else {
        msg.textContent = 'Please enter an email address.';
      }
    });
  }
});
