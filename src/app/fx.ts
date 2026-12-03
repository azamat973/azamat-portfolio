import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startHero } from './hero3d';

export interface Fx { refresh(): void; destroy(): void; }

/** Lenis smooth scroll, GSAP choreography, cursor/tilt/magnetic/spotlight micro-interactions and the 3D hero. Runs outside Angular's zone. */
export function initFx(host: HTMLElement): Fx {
  let relayout = () => {};
  const mq = (q: string) => matchMedia(q).matches;
  const reduce = mq('(prefers-reduced-motion: reduce)');
  const fine = mq('(hover: hover) and (pointer: fine)');
  const $ = <T extends HTMLElement>(s: string) => Array.from(host.querySelectorAll<T>(s));
  const cleanups: Array<() => void> = [];
  gsap.registerPlugin(ScrollTrigger);

  const canvas = host.querySelector<HTMLCanvasElement>('.hero-canvas');
  const hero = host.querySelector<HTMLElement>('.hero');
  if (canvas && hero) {
    const stop = startHero(canvas, hero, reduce, !fine);
    if (stop) { hero.classList.add('gl'); cleanups.push(() => { stop(); hero.classList.remove('gl'); }); }
  }
  if (reduce) return { refresh() {}, destroy: () => cleanups.forEach(f => f()) };

  // Smooth inertial scroll
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  const onAnchor = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'); if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.detail === 0) return;
    const id = a.getAttribute('href')!.slice(1), el = id && id !== 'main' ? document.getElementById(id) : null;
    if (id === 'home') { e.preventDefault(); lenis.scrollTo(0); } else if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -(host.querySelector<HTMLElement>('.header')?.offsetHeight ?? 90) - 20 }); }
  };
  document.addEventListener('click', onAnchor);
  cleanups.push(() => { document.removeEventListener('click', onAnchor); gsap.ticker.remove(tick); lenis.destroy(); });

  const ctx = gsap.context(() => {
    // One orchestrated page-load sequence
    if (scrollY < 160) gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.hero .line > span', { yPercent: 115, duration: 1.2, stagger: 0.11 }, 0.1)
      .from('.hero-copy > :not(h1)', { y: 24, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.45)
      .from('.portrait-card', { y: 60, opacity: 0, rotationX: -14, duration: 1.3 }, 0.3);

    // Scroll-linked progress and staggered reveals
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });
    const upcoming = $<HTMLElement>('[data-reveal]').filter(el => el.getBoundingClientRect().top > innerHeight * 0.88);
    gsap.set(upcoming, { opacity: 0, y: 42 });
    ScrollTrigger.batch(upcoming, {
      start: 'top 88%', once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', overwrite: true })
    });
    gsap.utils.toArray<HTMLElement>('.project-art img').forEach(img =>
      gsap.fromTo(img, { yPercent: -7, scale: 1.14 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img, scrub: true } }));
    gsap.to('.hero-copy', { yPercent: -8, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }, host);
  cleanups.push(() => ctx.revert());

  // Navbar: sliding active pill, compact + auto-hide on scroll
  const header = host.querySelector<HTMLElement>('.header'), pill = host.querySelector<HTMLElement>('.nav-pill');
  const links = $<HTMLAnchorElement>('.header nav a'); let activeLink: HTMLElement | null = null;
  const place = (a: HTMLElement | null, instant = false) => {
    activeLink = a; links.forEach(l => l.classList.toggle('active', l === a)); if (!pill) return;
    gsap.to(pill, a ? { x: a.offsetLeft, y: a.offsetTop, width: a.offsetWidth, height: a.offsetHeight, opacity: 1, duration: instant ? 0 : 0.55, ease: 'power3.out' } : { opacity: 0, duration: 0.3 });
  };
  relayout = () => place(activeLink, true);
  const navCtx = gsap.context(() => {
    links.forEach(l => { const t = document.getElementById(l.getAttribute('href')!.slice(1)); if (t) ScrollTrigger.create({ trigger: t, start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) place(l); } }); });
    ScrollTrigger.create({ trigger: '#home', start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) place(null); } });
  }, host);
  lenis.on('scroll', (l: Lenis) => { header?.classList.toggle('compact', l.scroll > 40); header?.classList.toggle('hide', l.direction === 1 && l.scroll > 260); });
  cleanups.push(() => navCtx.revert());

  // Spotlight glow follows the cursor on glass cards
  const onSpot = (e: PointerEvent) => {
    const c = (e.target as Element).closest<HTMLElement>('[data-spot]'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  host.addEventListener('pointermove', onSpot, { passive: true });
  cleanups.push(() => host.removeEventListener('pointermove', onSpot));

  if (fine) {
    host.classList.add('fx-cursor');
    // 3D social logos look at the cursor
    const logos = $('.social-card');
    for (const c of logos) {
      const lg = c.querySelector<HTMLElement>('.logo3d'); if (!lg) continue;
      const mv = (e: PointerEvent) => { const r = lg.getBoundingClientRect(), k = (v: number) => Math.max(-38, Math.min(38, v));
        lg.style.setProperty('--ry', `${k((e.clientX - r.left - r.width / 2) / 9)}deg`); lg.style.setProperty('--rx', `${k(-(e.clientY - r.top - r.height / 2) / 9)}deg`); };
      const lv = () => { lg.style.removeProperty('--ry'); lg.style.removeProperty('--rx'); };
      c.addEventListener('pointermove', mv as EventListener); c.addEventListener('pointerleave', lv);
      cleanups.push(() => { c.removeEventListener('pointermove', mv as EventListener); c.removeEventListener('pointerleave', lv); });
    }
    // Gentle 3D tilt on project/subject panels
    for (const c of $('.project, .subject')) {
      gsap.set(c, { transformPerspective: 900 });
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3' });
      const mv = (e: PointerEvent) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 7); rx(-((e.clientY - r.top) / r.height - 0.5) * 7); };
      const lv = () => { rx(0); ry(0); };
      c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', lv);
      cleanups.push(() => { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', lv); });
    }
    // Portrait tilt
    const card = host.querySelector<HTMLElement>('.portrait-card');
    if (card) {
      gsap.set(card, { transformPerspective: 900 });
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3' });
      const mv = (e: PointerEvent) => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 16); rx(-((e.clientY - r.top) / r.height - 0.5) * 16); };
      const lv = () => { rx(0); ry(0); };
      card.addEventListener('pointermove', mv); card.addEventListener('pointerleave', lv);
      cleanups.push(() => { card.removeEventListener('pointermove', mv); card.removeEventListener('pointerleave', lv); });
    }
    // Magnetic buttons
    for (const b of $('[data-magnetic]')) {
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3); };
      const lv = () => { x(0); y(0); };
      b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
      cleanups.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
    }
    // Custom cursor
    const dot = host.querySelector<HTMLElement>('.cursor');
    if (dot) {
      const cx = gsap.quickTo(dot, 'x', { duration: 0.25, ease: 'power3' }), cy = gsap.quickTo(dot, 'y', { duration: 0.25, ease: 'power3' });
      const mv = (e: PointerEvent) => { dot.classList.add('on'); cx(e.clientX); cy(e.clientY); dot.classList.toggle('hot', !!(e.target as Element).closest('a,button,select')); };
      const out = () => dot.classList.remove('on');
      addEventListener('pointermove', mv, { passive: true }); document.documentElement.addEventListener('pointerleave', out);
      cleanups.push(() => { removeEventListener('pointermove', mv); document.documentElement.removeEventListener('pointerleave', out); });
    }
  }
  const resize = () => { ScrollTrigger.refresh(); relayout(); };
  window.addEventListener('resize', resize, { passive: true });
  cleanups.push(() => window.removeEventListener('resize', resize));
  return {
    refresh: resize,
    destroy: () => {
      cleanups.forEach(f => f());
      // quickTo tweens are created outside the GSAP contexts; stop them explicitly.
      const animated = $('.project, .subject, .portrait-card, [data-magnetic], .cursor, .nav-pill');
      gsap.killTweensOf(animated);
      gsap.set(animated, { clearProps: 'transform,transformOrigin,transformPerspective,opacity,width,height' });
      host.classList.remove('fx-cursor');
      header?.classList.remove('compact', 'hide');
      links.forEach(l => l.classList.remove('active'));
      host.querySelector('.cursor')?.classList.remove('on', 'hot');
      $('.logo3d').forEach(l => { l.style.removeProperty('--rx'); l.style.removeProperty('--ry'); });
    }
  };
}
