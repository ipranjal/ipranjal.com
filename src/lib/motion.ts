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
    const words = document.querySelectorAll<HTMLElement>('[data-hero-word]');
    if (words.length) {
      gsap.timeline()
        .from(words, { y: 16, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out' })
        .from('.hero-loop path', { strokeDasharray: '1 1', strokeDashoffset: 1, duration: 0.9, ease: 'power2.out' }, 0.4);
    }

    const reveal = (element: Element, delay = 0) => {
      gsap.from(element, {
        y: 16, opacity: 0, duration: 0.5, delay, ease: 'power2.out', immediateRender: false, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    };
    gsap.utils.toArray<HTMLElement>('[data-rise], .signal-doors > h2, .signal-notes > header, .signal-story > header, .signal-cta > .connect-card').forEach(element => {
      const index = element.matches('.signal-note') && element.parentElement ? [...element.parentElement.children].indexOf(element) : 0;
      reveal(element, index * 0.06);
    });
    gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(group => {
      [...group.children].forEach((element, index) => reveal(element, index * 0.06));
    });
    gsap.utils.toArray<HTMLElement>('[data-card-reveal]').forEach((card, index) => reveal(card, (index % 3) * 0.06));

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

    const line = document.querySelector<HTMLElement>('.story-line');
    if (line) {
      gsap.from(line, {
        scaleX: 0, duration: 0.7, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: line, start: 'top 90%', once: true },
      });
    }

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

  const refresh = () => ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });
  return () => {
    window.removeEventListener('scroll', updateScroll);
    window.removeEventListener('load', refresh);
    media.revert();
  };
}
