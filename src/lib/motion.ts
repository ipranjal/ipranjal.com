import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): () => void {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const cleanups: (() => void)[] = [];
    gsap.utils.toArray<HTMLElement>('[data-rise]').forEach(element => {
      gsap.from(element, {
        y: 18, duration: 0.28, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: element, start: 'top 92%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(group => {
      gsap.from(group.children, {
        y: 12, duration: 0.28, stagger: 0.06, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: group, start: 'top 92%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-check-row]').forEach(row => {
      gsap.from(row.querySelectorAll('li span, [data-check]'), {
        scale: 0.9, y: 6, duration: 0.28, stagger: 0.12, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      });
    });

    const words = document.querySelectorAll<HTMLElement>('[data-hero-word]');
    if (words.length) gsap.from(words, { yPercent: 35, duration: 0.28, stagger: 0.06, ease: 'power2.out' });

    gsap.utils.toArray<HTMLElement>('[data-counter]').forEach(element => {
      const end = Number(element.dataset.counter);
      if (!Number.isFinite(end) || element.hasAttribute('data-year')) return;
      const value = { current: Math.ceil(end * 0.6) };
      ScrollTrigger.create({
        trigger: element, start: 'top 90%', once: true,
        onEnter: () => gsap.to(value, {
          current: end, duration: 0.8, ease: 'power2.out',
          onUpdate: () => { element.textContent = String(Math.round(value.current)); },
        }),
      });
    });

    gsap.utils.toArray<SVGElement>('[data-doodle] path').forEach(path => {
      ScrollTrigger.create({
        trigger: path.ownerSVGElement, start: 'top 90%', once: true,
        onEnter: () => {
          gsap.fromTo(path, { strokeDasharray: '1 1', strokeDashoffset: 1 }, {
            strokeDashoffset: 0, duration: 0.75, ease: 'power2.out',
            delay: path.closest('[data-hero-circle]') ? 0.45 : 0,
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
      const slow = () => { animation.updatePlaybackRate(0.33); };
      const normal = () => { animation.updatePlaybackRate(1); };
      region?.addEventListener('pointerenter', slow);
      region?.addEventListener('pointerleave', normal);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) animation.play(); else animation.pause();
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

  media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    const sections: HTMLElement[] = [];
    gsap.utils.toArray<HTMLElement>('[data-story]').forEach(section => {
      const track = section.querySelector<HTMLElement>('[data-story-track]');
      if (!track) return;
      section.classList.add('is-pinned');
      sections.push(section);
      const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
      gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 1, invalidateOnRefresh: true,
        },
      });
    });
    return () => sections.forEach(section => section.classList.remove('is-pinned'));
  });

  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-hero-art]').forEach(art => {
      const cards = art.querySelectorAll<HTMLElement>('[data-parallax]');
      const move = (event: PointerEvent) => {
        const bounds = art.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        cards.forEach(card => gsap.to(card, { x: x * 12 * Number(card.dataset.parallax), y: y * 12 * Number(card.dataset.parallax), duration: 0.3, overwrite: true }));
      };
      const reset = () => gsap.to(cards, { x: 0, y: 0, duration: 0.3, overwrite: true });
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
        if (element.hasAttribute('data-tilt')) gsap.to(element, { rotationY: x * 6, rotationX: -y * 6, duration: 0.2, overwrite: true });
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
    window.removeEventListener('load', refresh);
    media.revert();
  };
}
