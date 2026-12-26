import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import ClickSpark from './components/ClickSpark.jsx';
import { boards, wall } from './works.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOTION = '(prefers-reduced-motion: no-preference)';
const groups = [...new Set(boards.map((b) => b.group))].map((name) => [name, boards.find((b) => b.group === name).id]);

// Видео играет, только пока его видно: так телефон не греется.
function Live({ name, alt }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia(MOTION).matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) ref.current.play().catch(() => {}); else ref.current?.pause(); });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`./w/${name}.mp4`} poster={`./w/${name}.webp`} muted loop playsInline preload="none" aria-label={alt} />;
}

function Pic({ name, alt }) {
  if (name.endsWith('-live')) return <Live name={name} alt={alt} />;
  const big = name.endsWith('-a');
  return <img src={`./w/${name}.webp`} srcSet={big ? `./w/${name}-s.webp 800w, ./w/${name}.webp 1600w` : undefined} sizes={big ? '(min-width: 68rem) 60vw, 100vw' : undefined} alt={alt} loading="lazy" decoding="async" />;
}

function Board({ work, open }) {
  return (
    <section className={`board board--${work.layout}`} id={work.id} aria-label={work.name}>
      {Object.entries(work.pics).map(([slot, [name, alt, label]]) => (
        <button key={slot} type="button" className="tile pic" style={{ gridArea: slot }} onClick={() => open({ name, alt })}>
          <Pic name={name} alt={alt} />
          {label && <span className="pic__label">{label}</span>}
        </button>
      ))}
      <div className="tile name" style={{ gridArea: 'n', background: `linear-gradient(${work.tile})`, color: work.ink }}>
        <h2 style={{ fontFamily: `"${work.font}"`, fontSize: `${work.size}cqw` }}>{work.name}</h2>
      </div>
      <div className="tile info" style={{ gridArea: 't' }}>
        <p>{work.text}</p>
        <div className="info__foot">
          <p className="info__made">{work.made}</p>
          {work.link && <a className="btn" href={work.link[1]} target="_blank" rel="noreferrer">{work.link[0]}</a>}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wall">
        <div className="tile name wall__name">
          <h1>Abdulloh</h1>
          <nav aria-label="Sections">
            {groups.map(([name, id]) => <a key={id} href={`#${id}`}>{name}</a>)}
          </nav>
        </div>
        {wall.map(({ pic, to }) => (
          <a key={pic} className="tile wall__pic" href={`#${to.id}`} aria-label={to.name} title={to.name}><img src={`./w/${pic}-t.webp`} alt="" /></a>
        ))}
      </div>
    </section>
  );
}

// На сколько плитка сдвинута от середины доски: оттуда она и прилетает.
const away = (axis, k) => (_, el) => {
  const box = el.parentElement;
  return axis === 'x' ? (el.offsetLeft + el.offsetWidth / 2 - box.clientWidth / 2) * k : (el.offsetTop + el.offsetHeight / 2 - box.clientHeight / 2) * k;
};

export default function App() {
  const root = useRef(null);
  const dialog = useRef(null);
  const lenis = useRef(null);
  const [shown, setShown] = useState(null);

  useEffect(() => { document.fonts.ready.then(() => ScrollTrigger.refresh()); }, []);

  const open = (pic) => { setShown(pic); dialog.current.showModal(); lenis.current?.stop(); };
  const closed = () => { setShown(null); lenis.current?.start(); };

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      const l = lenis.current = new Lenis({ anchors: true });
      const tick = (t) => l.raf(t * 1000);
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Начало: имя на весь экран, потом вокруг него раскрывается стена работ.
      const pics = gsap.utils.toArray('.wall__pic img');
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero', { backgroundColor: '#1c1d20', duration: 1.1, ease: 'power2.inOut' })
        .from('.wall__name', { scale: 1.7, duration: 1.4 }, 0)
        .from(pics, { scale: 0, autoAlpha: 0, duration: 1.1, stagger: { each: 0.025, from: 'center' } }, 0.45);
      // При прокрутке стена разлетается, как будто пролетаешь сквозь неё.
      gsap.timeline({ defaults: { ease: 'power1.in' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } })
        .to('.wall__pic', { x: away('x', 1.5), y: away('y', 1.5), scale: 1.5 }, 0)
        .to('.wall__name', { scale: 0.7, autoAlpha: 0 }, 0);

      // Каждая доска собирается: плитки слетаются к названию.
      gsap.utils.toArray('.board').forEach((board) => {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 }, scrollTrigger: { trigger: board, start: 'top 92%', end: 'top 12%', scrub: 0.5, invalidateOnRefresh: true } });
        tl.from(board.querySelectorAll('.pic, .info'), { x: away('x', 0.8), y: away('y', 0.45), rotation: gsap.utils.wrap([-7, 6, -4, 8, -6, 5]), scale: 0.72, stagger: 0.05 }, 0)
          .from(board.querySelector('.name'), { scale: 1.45 }, 0);
      });

      return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
    });
  }, { scope: root });

  return (
    <ClickSpark shape="line" sparkColor={['#1c1d20', '#ffffff']} sparkCount={8} sparkRadius={34} sparkSize={14} style={{ height: 'auto' }}>
      <div ref={root}>
        <main>
          <Hero />
          {boards.map((b) => <Board key={b.id} work={b} open={open} />)}
        </main>
        <footer className="footer">
          <p>Tashkent, 2026</p>
          <a href="#top">Back to the top</a>
        </footer>
      </div>
      <dialog className="view" ref={dialog} onClose={closed} onClick={() => dialog.current.close()} aria-label={shown?.alt}>
        {shown && <><Pic {...shown} /><button type="button" className="btn">Close</button></>}
      </dialog>
    </ClickSpark>
  );
}
