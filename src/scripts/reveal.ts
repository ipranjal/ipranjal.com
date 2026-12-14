// Subtle scroll reveal. Content is always visible without JS or with reduced motion:
// elements are only hidden once <html> has the `motion-ok` class (set inline in <head>).
const SELECTORS = [
  '.section-intro', '.stat-tile', '.audience-doors > a', '.work-card', '.writing-card',
  '.method-step', '.tf-callout', '.timeline-v4-entry', '.global-cta-inner',
  '.case-study-strip', '.case-study-overview > *', '.case-study-features li', '.architecture-diagram',
  '.case-study-bullets li', '.offer-grid > *', '.founder-grid > *', '.page-heading > *',
].join(',');

function init() {
  const root = document.documentElement;
  if (document.body.dataset.home === 'true') return;
  if (!root.classList.contains('motion-ok') || !('IntersectionObserver' in window)) {
    root.classList.remove('motion-ok');
    return;
  }
  const items = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS))
    .filter(el => !el.closest('.hero') && !el.parentElement?.closest('[data-reveal-auto]'));
  const siblings = new Map<Element, number>();
  for (const el of items) {
    const parent = el.parentElement!;
    const i = siblings.get(parent) ?? 0;
    siblings.set(parent, i + 1);
    el.style.setProperty('--reveal-i', String(Math.min(i, 5)));
    el.setAttribute('data-reveal-auto', '');
  }
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(el => io.observe(el));
  // Safety net: never leave content hidden (e.g. print, anchors, slow observers).
  window.addEventListener('beforeprint', () => items.forEach(el => el.classList.add('is-visible')));
  setTimeout(() => items.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-visible');
  }), 1200);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
