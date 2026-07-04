// Fullscreen lightbox with keyboard nav, swipe support, and image counter
document.addEventListener('DOMContentLoaded', () => {
  const figures = Array.from(document.querySelectorAll('.gallery-grid figure img'));
  if (!figures.length) return;

  // Build overlay markup once
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `
    <button class="lb-close" aria-label="Close">✕</button>
    <button class="lb-prev" aria-label="Previous image">‹</button>
    <div class="lightbox-img-wrap"><img src="" alt=""></div>
    <button class="lb-next" aria-label="Next image">›</button>
    <div class="lb-counter"></div>
  `;
  document.body.appendChild(overlay);

  const lbImg = overlay.querySelector('img');
  const counter = overlay.querySelector('.lb-counter');
  const btnClose = overlay.querySelector('.lb-close');
  const btnPrev = overlay.querySelector('.lb-prev');
  const btnNext = overlay.querySelector('.lb-next');

  let current = 0;

  function show(index) {
    current = (index + figures.length) % figures.length;
    const img = figures[current];
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    counter.textContent = `${current + 1} / ${figures.length}`;
  }

  function open(index) {
    show(index);
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  figures.forEach((img, i) => {
    img.addEventListener('click', () => open(i));
    img.loading = 'lazy';
  });

  btnClose.addEventListener('click', close);
  btnNext.addEventListener('click', () => show(current + 1));
  btnPrev.addEventListener('click', () => show(current - 1));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  // Swipe support
  let touchStartX = null;
  overlay.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  overlay.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) { dx > 0 ? show(current - 1) : show(current + 1); }
    touchStartX = null;
  }, { passive: true });
});
