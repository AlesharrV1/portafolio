import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const animated = root.classList.contains('js');

// ---------- language toggle ----------
document.getElementById('lang-toggle')?.addEventListener('click', () => {
  const next = root.dataset.lang === 'es' ? 'en' : 'es';
  root.dataset.lang = next;
  root.lang = next;
  localStorage.setItem('lang', next);
  if (animated) requestAnimationFrame(() => ScrollTrigger.refresh());
});

// ---------- live clock (Santa Cruz, Bolivia = UTC-4) ----------
const clock = document.getElementById('clock');
const tick = () => {
  if (!clock) return;
  clock.textContent = new Intl.DateTimeFormat('es-BO', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/La_Paz' }).format(new Date()) + ' BOT';
};
tick();
setInterval(tick, 30000);

if (animated) init();

function init() {
  gsap.set('.ln > span', { yPercent: 112 });

  // ---------- smooth scroll ----------
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id === '#top' ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target as any, { offset: id === '#work' ? 0 : -20, duration: 1.4 });
    });
  });

  // ---------- hero entrance ----------
  const heroIn = () => {
    lenis.start();
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to('.hero-name .ln > span', { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0)
      .fromTo('[data-hero-photo]', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.8 }, 0.1)
      .to('[data-hero]', { opacity: 1, duration: 1, stagger: 0.1 }, 0.5);
  };

  // ---------- loader ----------
  const loader = document.querySelector<HTMLElement>('.loader');
  const counter = document.getElementById('loader-n');
  const seen = sessionStorage.getItem('seen');
  if (loader && counter && !seen) {
    const o = { v: 0 };
    gsap.timeline()
      .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => (counter.textContent = String(Math.round(o.v))) })
      .to(loader, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', onComplete: () => { loader.remove(); sessionStorage.setItem('seen', '1'); } }, '+=0.15')
      .add(heroIn, '-=0.45');
  } else {
    loader?.remove();
    heroIn();
  }

  // ---------- smoke ----------
  gsap.utils.toArray<HTMLElement>('.smoke i').forEach((el, i) => {
    gsap.to(el, { x: () => gsap.utils.random(-120, 120), y: () => gsap.utils.random(-80, 80), scale: () => gsap.utils.random(0.85, 1.25), duration: gsap.utils.random(5, 8), ease: 'sine.inOut', repeat: -1, yoyo: true, delay: i * 0.4 });
  });

  // hero photo parallax + name drift
  gsap.to('[data-hero-photo]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-name', { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.smoke', { opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true } });

  // ---------- count-up ----------
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    el.textContent = '00';
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v)).padStart(2, '0')) }),
    });
  });

  // ---------- big statement: words light up on scroll ----------
  document.querySelectorAll<HTMLElement>('.statement').forEach((st) => {
    st.querySelectorAll<HTMLElement>(':scope > .es, :scope > .en').forEach((lang) => {
      const words = (lang.textContent || '').trim().split(/\s+/);
      lang.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
      gsap.to(lang.querySelectorAll('.w'), {
        color: '#f1f1ef', stagger: 0.12, ease: 'none',
        scrollTrigger: { trigger: st, start: 'top 82%', end: 'bottom 52%', scrub: true },
      });
    });
  });

  // ---------- headline line reveals ----------
  gsap.utils.toArray<HTMLElement>('.title, .mega').forEach((h) => {
    gsap.to(h.querySelectorAll('.ln > span'), {
      yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true },
    });
  });

  // ---------- generic reveals ----------
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true }),
  });

  // ---------- horizontal projects ----------
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector<HTMLElement>('.work-track');
    const pin = document.querySelector<HTMLElement>('.work-pin');
    if (!track || !pin) return;
    const dist = () => track.scrollWidth - window.innerWidth + 120;
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    // parallax inside cards
    gsap.utils.toArray<HTMLElement>('.pimg img').forEach((img) => {
      gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), scrub: true } });
    });
  });

  // ---------- custom cursor ----------
  if (matchMedia('(pointer: fine)').matches) {
    const c = document.querySelector<HTMLElement>('.cursor');
    if (c) {
      root.classList.add('has-cursor');
      const qx = gsap.quickTo(c, 'x', { duration: 0.25, ease: 'power3' });
      const qy = gsap.quickTo(c, 'y', { duration: 0.25, ease: 'power3' });
      window.addEventListener('mousemove', (e) => { c.classList.add('on'); qx(e.clientX); qy(e.clientY); });
      document.addEventListener('mouseleave', () => c.classList.remove('on'));
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => c.classList.add('big'));
        el.addEventListener('mouseleave', () => c.classList.remove('big'));
      });
    }
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
