import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): () => void {
  const media = gsap.matchMedia();
  const header = document.querySelector<HTMLElement>('.site-header');
  const progress = document.querySelector<HTMLElement>('.read-progress');
  const article = document.querySelector<HTMLElement>('article');
  const toc = document.querySelector<HTMLElement>('.doc-toc');
  const links = [...(toc?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter((section): section is HTMLElement => section !== null);
  const updateScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
    if (progress && article) {
      const rect = article.getBoundingClientRect();
      const value = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - innerHeight)));
      progress.style.setProperty('--p', String(value));
    }
    const current = sections.filter(section => section.getBoundingClientRect().top <= 160).at(-1) ?? sections[0];
    links.forEach(link => {
      if (link.hash === `#${current?.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const cleanups: (() => void)[] = [];
    gsap.utils.toArray<HTMLElement>('[data-rise], .signal-section-head h2, .signal-doors h2').forEach(element => {
      gsap.from(element, {
        y: 18, duration: 0.28, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: element, start: 'top 92%', once: true },
      });
      gsap.utils.toArray<HTMLElement>('.signal-section-head h2 span').forEach(element => {
        element.dataset.sweep = element.textContent ?? '';
        gsap.to(element, {
          '--sweep': '100%', duration: 0.6,
          scrollTrigger: { trigger: element, start: 'top 80%', once: true },
        });
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-stagger], .signal-note-list').forEach(group => {
      gsap.from(group.children, {
        y: 18, opacity: 0.92, duration: 0.35, stagger: 0.08, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: group, start: 'top 92%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-card-reveal]').forEach((card, index) => {
      gsap.from(card, {
        clipPath: 'inset(8% 0 0 0 round 24px)', opacity: 0.9, duration: 0.4, delay: (index % 3) * 0.09, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: card, start: 'top 80%', once: true },
      });
      gsap.from(card.querySelector('img'), {
        scale: 1.08, duration: 0.5, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: card, start: 'top 80%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-check-row]').forEach(row => {
      gsap.from(row.querySelectorAll('li span, [data-check]'), {
        scale: 0.9, y: 6, duration: 0.28, stagger: 0.12, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      });
    });

    const words = document.querySelectorAll<HTMLElement>('[data-hero-word]');
    if (words.length) {
      const hero = gsap.timeline();
      hero.from(words, { y: '0.4em', opacity: 0.85, duration: 0.7, stagger: 0.06, ease: 'power2.out' }, 0)
        .from('.hero-kicker', { opacity: 0.85, duration: 0.25 }, 0.65)
        .from('.hero-loop path', { strokeDasharray: '1 1', strokeDashoffset: 1, duration: 0.9, ease: 'power2.out' }, 0.68)
        .from('.hero-sparkle', { scale: 0.6, rotation: -12, opacity: 0.8, duration: 0.35 }, 0.8)
        .from('.portrait-arrow path', { strokeDasharray: '1 1', strokeDashoffset: 1, duration: 0.7 }, 0.82)
        .from('.portrait-frame', { x: 24, opacity: 0.9, duration: 0.45 }, 0.65)
        .from('.orbit-card', { y: -15, rotation: 3, opacity: 0.9, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)' }, 0.85);
    }

    gsap.utils.toArray<HTMLElement>('[data-counter]').forEach(element => {
      const end = Number(element.dataset.counter);
      if (!Number.isFinite(end) || element.hasAttribute('data-year')) return;
      const value = { current: 0 };
      ScrollTrigger.create({
        trigger: element, start: 'top 90%', once: true,
        onEnter: () => gsap.to(value, {
          current: end, duration: 1.2, ease: 'power2.out',
          onUpdate: () => { element.textContent = String(Math.round(value.current)); },
        }),
      });
    });

    gsap.utils.toArray<SVGElement>('[data-doodle] path').forEach(path => {
      if (path.closest('.signal-hero, .work-card')) return;
      ScrollTrigger.create({
        trigger: path.ownerSVGElement, start: 'top 90%', once: true,
        onEnter: () => {
          gsap.fromTo(path, { strokeDasharray: '1 1', strokeDashoffset: 1 }, {
            strokeDashoffset: 0, duration: 0.75, ease: 'power2.out',
          });
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-marquee-track]').forEach(track => {
      const region = track.parentElement;
      region?.classList.add('is-animated');
      const animation = track.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        { duration: 45000, iterations: Infinity, easing: 'linear' },
      );
      const slow = () => { animation.updatePlaybackRate(0.3); };
      const normal = () => { animation.updatePlaybackRate(1); };
      region?.addEventListener('pointerenter', slow);
      region?.addEventListener('pointerleave', normal);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) animation.play(); else animation.pause();
      });
      gsap.utils.toArray<HTMLElement>('.company-card > img').forEach(image => {
        gsap.fromTo(image, { y: -10 }, {
          y: 10, ease: 'none', scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      gsap.from('.signal-story-track li', {
        opacity: 0.9, y: 12, stagger: 0.08, duration: 0.35, immediateRender: false,
        scrollTrigger: { trigger: '.signal-story-track', start: 'top 80%', once: true },
      });
      gsap.from('.signal-story-track .story-dot', {
        scale: 0.6, opacity: 0.8, stagger: 0.08, duration: 0.3, immediateRender: false,
        scrollTrigger: { trigger: '.signal-story-track', start: 'top 80%', once: true },
      });
      gsap.from('.story-line', {
        scaleX: 0, duration: 0.7, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: '.signal-story-track', start: 'top 80%', once: true },
      });
      gsap.from('.signal-cta h2', {
        y: 18, opacity: 0.9, duration: 0.4, immediateRender: false,
        scrollTrigger: { trigger: '.signal-cta', start: 'top 80%', once: true },
      });
      gsap.from('.signal-cta .connect-form', {
        opacity: 0.9, y: 16, duration: 0.4, immediateRender: false,
        scrollTrigger: { trigger: '.signal-cta', start: 'top 80%', once: true },
      });
      gsap.from('.signal-cta .connect-row', {
        opacity: 0.9, x: 20, stagger: 0.08, duration: 0.4, immediateRender: false,
        scrollTrigger: { trigger: '.signal-cta', start: 'top 80%', once: true },
      });
      observer.observe(track);
      cleanups.push(() => {
        animation.cancel();
        region?.classList.remove('is-animated');
        observer.disconnect();
        region?.removeEventListener('pointerenter', slow);
        region?.removeEventListener('pointerleave', normal);
      });
    });
    return () => cleanups.forEach(cleanup => cleanup());
  });

  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-hero-art]').forEach(art => {
      const cards = art.querySelectorAll<HTMLElement>('[data-parallax]');
      const move = (event: PointerEvent) => {
        const bounds = art.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        cards.forEach(card => gsap.to(card, { x: x * 16 * Number(card.dataset.parallax), y: y * 16 * Number(card.dataset.parallax), duration: 0.3, overwrite: true }));
        gsap.to(art.querySelector('.portrait-frame'), { rotationY: x * 8, rotationX: -y * 8, duration: 0.3, overwrite: true });
      };
      const reset = () => {
        gsap.to(cards, { x: 0, y: 0, duration: 0.3, overwrite: true });
        gsap.to(art.querySelector('.portrait-frame'), { rotationX: 0, rotationY: 0, duration: 0.3, overwrite: true });
      };
      art.addEventListener('pointermove', move);
      art.addEventListener('pointerleave', reset);
      cleanups.push(() => { art.removeEventListener('pointermove', move); art.removeEventListener('pointerleave', reset); });
    });
    document.querySelectorAll<HTMLElement>('[data-magnetic], [data-tilt], [data-spotlight]').forEach(element => {
      const move = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        if (element.hasAttribute('data-magnetic')) gsap.to(element, { x: x * 12, y: y * 12, duration: 0.2, overwrite: true });
        if (element.hasAttribute('data-tilt')) gsap.to(element, { rotationY: x * 4, rotationX: -y * 4, duration: 0.2, overwrite: true });
        if (element.hasAttribute('data-spotlight')) {
          element.style.setProperty('--pointer-x', `${(x + 0.5) * 100}%`);
          element.style.setProperty('--pointer-y', `${(y + 0.5) * 100}%`);
        }
      };
      const reset = () => gsap.to(element, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.25, overwrite: true });
      element.addEventListener('pointermove', move);
      element.addEventListener('pointerleave', reset);
      cleanups.push(() => {
        element.removeEventListener('pointermove', move);
        element.removeEventListener('pointerleave', reset);
      });
    });
    return () => cleanups.forEach(cleanup => cleanup());
  });

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
  return () => {
    window.removeEventListener('scroll', updateScroll);
    window.removeEventListener('load', refresh);
    media.revert();
  };
}
