'use strict';
(() => {
  const posters = document.querySelectorAll('#trading-benefits .benefit-icon img[data-animation]');
  if (!posters.length || !('IntersectionObserver' in window)) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    if (reduceMotion.matches) return;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const poster = entry.target;
      observer.unobserve(poster);
      const picture = poster.parentElement;
      if (picture.querySelector('.benefit-motion')) return;

      const animation = new Image();
      animation.className = 'benefit-motion';
      animation.alt = '';
      animation.setAttribute('aria-hidden', 'true');
      animation.fetchPriority = 'low';
      animation.addEventListener('load', () => {
        if (!reduceMotion.matches && !picture.querySelector('.benefit-motion')) {
          picture.append(animation);
          picture.classList.add('is-animated');
        }
      }, { once: true });
      animation.src = poster.dataset.animation;
    });
  }, { rootMargin: '160px' });

  function observePosters() {
    if (reduceMotion.matches) observer.disconnect();
    else posters.forEach(poster => observer.observe(poster));
  }

  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', observePosters);
  else reduceMotion.addListener(observePosters);
  observePosters();
})();
