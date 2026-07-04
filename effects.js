// Scroll-reveal, hero petals, and subtle parallax — shared across all pages
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal ---------- */
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .reveal-scale, .reveal-bloom').forEach(el => el.classList.add('in-view'));
  } else {
    const groups = document.querySelectorAll('[data-reveal-group]');
    groups.forEach(g => {
      g.querySelectorAll('.reveal, .reveal-scale, .reveal-bloom').forEach(c => c.setAttribute('data-in-group', '1'));
    });

    const singleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          singleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal:not([data-in-group]), .reveal-scale:not([data-in-group]), .reveal-bloom:not([data-in-group])')
      .forEach(el => singleObserver.observe(el));

    const groupObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.reveal, .reveal-scale, .reveal-bloom');
          children.forEach((c, i) => {
            setTimeout(() => c.classList.add('in-view'), i * 90);
          });
          groupObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    groups.forEach(g => groupObserver.observe(g));
  }

  /* ---------- Falling petals (hero only) ---------- */
  const hero = document.querySelector('.hero');
  if (hero && !prefersReduced) {
    const layer = document.createElement('div');
    layer.className = 'petal-layer';
    hero.appendChild(layer);

    const petalPaths = [
      // simple soft petal / leaf shapes
      'M8 0C12 3 14 8 8 16C2 8 4 3 8 0Z',
      'M0 8C3 4 8 2 16 8C8 14 3 12 0 8Z',
    ];
    const colors = ['#F3E8D2', '#E9C9A6', '#C1592A'];
    const count = 8;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.className = 'petal';
      const size = 10 + Math.random() * 10;
      const left = Math.random() * 100;
      const duration = 14 + Math.random() * 10;
      const delay = Math.random() * -20;
      const opacity = 0.35 + Math.random() * 0.35;
      const color = colors[i % colors.length];
      const path = petalPaths[i % petalPaths.length];

      petal.style.left = left + '%';
      petal.style.width = size + 'px';
      petal.style.height = size + 'px';
      petal.style.opacity = opacity;
      petal.style.animationDuration = duration + 's';
      petal.style.animationDelay = delay + 's';

      petal.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 16 16"><path d="${path}" fill="${color}"/></svg>`;
      layer.appendChild(petal);
    }
  }

  /* ---------- Subtle hero parallax ---------- */
  if (hero && !prefersReduced) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const offset = Math.min(y * 0.25, 140);
          hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ---------- Animated stat counters ---------- */
  const statEls = document.querySelectorAll('.stat-item .num[data-target]');
  if (statEls.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = value.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals) + suffix;
      };
      if (prefersReduced) el.textContent = target.toFixed(decimals) + suffix;
      else requestAnimationFrame(step);
    };
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statEls.forEach(el => statObserver.observe(el));
  }
});
