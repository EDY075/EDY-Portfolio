'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Droplets } from 'lucide-react';
import { HomeEntry } from '@/components/HomeEntry';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import { PORTRAIT_IMAGE } from './PreviewHero';
import './hero-comparison.css';
import './live-build.css';
import { createCrew, departureDuration, team } from './cameraCrew';
import { CrewCapsule } from './CrewCapsule';
import { createLetterDrawing } from './drawLetters';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const proposal =
  'Desenvolvo sistemas e automações para resolver problemas reais.';

const agents: Record<string, string> = {
  Marca: 'Bia · Marca',
  Cor: 'Sol · Cor',
  UI: 'Ivo · UI',
  Edy: 'Caio · Dev',
  Design: 'Nina · Designer',
  Texto: 'Lia · Redação',
  Dev: 'Lia · Redação',
  Layout: 'Theo · Layout',
  Imagem: 'Maya · Imagem',
  Revisão: 'Dani · Revisão',
};
const heroDuration = 10800;
const visitKey = 'edy-intro-v3-complete';

const releaseMs = 520;
let completedHere = false;

function visited() {
  // Reabrir ou recarregar a raiz inicia outra apresentação. Voltar por um link interno preserva a sessão.
  if (completedHere) return true;
  const navigation = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (
    navigation &&
    navigation.type !== 'back_forward' &&
    new URL(navigation.name).pathname === '/'
  )
    return false;
  try {
    return sessionStorage.getItem(visitKey) === '1';
  } catch {
    return false;
  }
}

// Integra a velocidade para manter aceleração contínua nas duas extremidades.
function glide(t: number) {
  const ramp = 0.22;
  const edge = (x: number) =>
    (x - (ramp / Math.PI) * Math.sin((Math.PI * x) / ramp)) / (2 * (1 - ramp));
  if (t < ramp) return edge(t);
  if (t > 1 - ramp) return 1 - edge(1 - t);
  return (t - ramp / 2) / (1 - ramp);
}

type Mode = 'loading' | 'playing' | 'ready';

export function Pointer({ name, side = '' }: { name: string; side?: string }) {
  return (
    <i className={`lb-pointer ${side}`} data-agent={name} aria-hidden="true">
      <svg width="23" height="26" viewBox="0 0 23 26" fill="currentColor">
        <path
          d="M2 2 21 15.4 11 16.3 6.2 24Z"
          stroke="white"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      <b>{agents[name] ?? name}</b>
    </i>
  );
}

export function Selection({
  label,
  name,
  side,
}: {
  label?: string;
  name: string;
  side?: string;
}) {
  return (
    <i className="lb-selection" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      {label && <small>{label}</small>}
      <Pointer name={name} side={side} />
    </i>
  );
}

export function DrawText({ children, agent }: { children: string; agent: string }) {
  return (
    <i className="lb-draw-text" data-letter-agent={agent}>
      <i className="lb-draw-label">{children}</i>
      <i aria-hidden="true">
        {Array.from(children, (letter, index) =>
          letter === ' ' ? letter : <i key={index} data-letter>{letter}</i>,
        )}
      </i>
    </i>
  );
}

export function BuildHero() {
  const [color, setColor] = useState(false);

  return (
    <section
      id="inicio"
      className="eg-compare lb-hero"
      data-build="hero"
      aria-labelledby="eg-title"
    >
      <div className="eg-compare-stage">
        <div className="eg-intro eg-compare-intro">
          <p className="eg-eyebrow eg-hero-disciplines">
            Suporte de TI · Segurança · Desenvolvimento · Automação
          </p>
          <h1 id="eg-title" aria-label="Edy Gomes">
            <span className="lb-first">
              <em><DrawText agent="Marca">Edy</DrawText></em>
              <i className="lb-brand lb-tool" aria-hidden="true">
                <svg viewBox="0 0 110 60" preserveAspectRatio="none">
                  <path
                    pathLength="1"
                    d="M106 53 C94 5 46 3 5 39"
                  />
                </svg>
                <Pointer name="Marca" />
              </i>
            </span>{' '}
            <span className="lb-surname">
              <DrawText agent="Edy">Gomes</DrawText>
              <Selection name="Edy" />
            </span>
          </h1>
          <div className="lb-writing">
            <p className="eg-proposal" aria-label={proposal}>
              {proposal.split(' ').map((word, i) => (
                <span key={i} aria-hidden="true">
                  {Array.from(word).map((letter, j) => (
                    <i key={j}>{letter}</i>
                  ))}{' '}
                </span>
              ))}
            </p>
            <Pointer name="Texto" />
          </div>
          <div className="lb-action">
            <i className="lb-tool lb-frame" aria-hidden="true">
              <Pointer name="UI" />
            </i>
            <a href="#projetos" className="eg-button">
              Ver projetos
            </a>
          </div>
        </div>
        <div className="eg-compare-photo" data-color={color}>
          <div className="eg-compare-plate">
            <div className="eg-compare-portrait">
              <ResponsiveImage
                {...PORTRAIT_IMAGE}
                alt="Retrato de Edmilson Gomes"
                priority
              />
            </div>
          </div>
          <button className="eg-portrait-toggle eg-compare-color lb-portrait-color" type="button" aria-pressed={color} onClick={() => setColor(value => !value)}>
            <Droplets size={16} strokeWidth={1.7} aria-hidden="true" /> Cor no retrato
          </button>
          <Selection label="retrato.webp" name="Design" side="left" />
          <i className="lb-tool lb-palette" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <Pointer name="Cor" />
          </i>
        </div>

        <svg
          className="eg-c-trace-edge"
          viewBox="0 0 1440 82"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 63C246 86 437 44 624 53S1190 -23 1440 26V82H0Z" />
        </svg>
      </div>
    </section>
  );
}

export function LiveBuild({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('loading');
  const replayIntro = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    if (!root.current) return;
    const home = root.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const letters = Array.from(
      home.querySelectorAll<HTMLElement>('.lb-writing p i'),
    );
    const scenes = Array.from(
      home.querySelectorAll<HTMLElement>('[data-build]'),
    );
    const photo = home.querySelector<HTMLElement>('.eg-compare-photo');
    const stage = home.querySelector<HTMLElement>('.eg-compare-stage');
    const pencil = home.querySelector<HTMLElement>('.lb-writing .lb-pointer');
    let points: { x: number; y: number }[] = [];
    let frame = 0;
    let previous = -1;
    const statement = home.querySelector<HTMLElement>('.eg-statement');
    const hero = home.querySelector<HTMLElement>('.lb-hero');
    const header = home.querySelector<HTMLElement>('.eg-header');
    let state: Mode = 'loading';
    let prepared = false;
    let loadingTime = 0;
    let releaseAt = 0;
    const image = photo?.querySelector('img');
    void Promise.allSettled([document.fonts.ready, image?.decode?.()]).then(
      () => {
        prepared = true;
        if (!listeners.signal.aborted) measure();
      },
    );
    let elapsed = 0,
      lastTime = 0,
      heroProgress = 0,
      departureAt = 0,
      total = 0;
    let camera = 0;
    let nextPaint = 0;
    const frameInterval = 1000 / 60;
    let viewportHeight = 0;
    let wide = false;
    const film = Array.from(
      home.querySelectorAll<HTMLElement>(
        ':scope > main, :scope > .eg-home-end, :scope > .eg-header, :scope > .lb-repeat',
      ),
    );
    const crew = createCrew(home);
    const drawing = createLetterDrawing(home);
    const route: {
      from: number;
      to: number;
      start: number;
      duration: number;
    }[] = [];
    let metrics: ReturnType<typeof crew.measure> = [];

    // As posições são medidas só quando a geometria da página muda.
    function measure() {
      if (!home?.isConnected) return;
      if (state === 'ready') return;
      if (reduced.matches) return finish();
      const departureElapsed = home.dataset.crewPhase ? elapsed - departureAt : null;
      const vh = window.innerHeight;
      viewportHeight = vh;
      wide = window.innerWidth > 700;
      points = letters.map((letter) => ({
        x: letter.offsetLeft + letter.offsetWidth,
        y: letter.offsetTop,
      }));
      previous = -1;
      const chapter = home.querySelector<HTMLElement>('.next-chapter-title');
      const end = home.querySelector<HTMLElement>('.eg-home-end');
      if (chapter && end) {
        const title = chapter.getBoundingClientRect();
        const block = end.getBoundingClientRect();
        end.style.setProperty('--chapter-x', title.left - block.left + 'px');
        end.style.setProperty(
          '--chapter-y',
          title.top - block.top + title.height * 0.76 + 'px',
        );
        end.style.setProperty('--chapter-width', title.width + 'px');
      }
      metrics = crew.measure(scenes, camera);
      drawing.measure(camera);
      const offset = (selector: string) =>
        (home.querySelector(selector)?.getBoundingClientRect().top ?? 0) +
        camera;
      const bottom = Math.max(
        0,
        offset('.lb-repeat') +
          (home.querySelector<HTMLElement>('.lb-repeat')?.offsetHeight ?? 0) -
          vh,
      );
      const extra = Math.max(0, (stage?.offsetHeight ?? vh) - vh);
      route.length = 0;
      if (extra > 0)
        route.push({ from: 0, to: extra, start: 1250, duration: 6650 });
      total = 7900;
      let from = extra;
      function pan(target: number, pace: number) {
        const to = Math.min(bottom, Math.max(from, target));
        if (to - from < 3) return;
        const duration = Math.max(1800, ((to - from) / vh) * pace);
        route.push({ from, to, start: total, duration });
        total += duration;
        from = to;
      }
      pan(offset('.eg-statement h2') - vh * 0.36, 5200);
      pan(offset('.eg-projects') - vh * 0.54, 5100);
      pan(offset('.eg-war-content') - vh * 0.34, 5500);
      pan(bottom, 5400);
      departureAt = Math.max(total, heroDuration) + 420;
      if (departureElapsed !== null) elapsed = departureAt + departureElapsed;
      total = departureAt + departureDuration;
      if (photo) {
        const label = photo.querySelector('small');
        if (label)
          label.textContent = photo.offsetWidth + ' × ' + photo.offsetHeight;
      }
      cancelAnimationFrame(frame);
      draw();
      schedule();
    }

    function draw() {
      frame = 0;
      if (state === 'ready') return;
      if (reduced.matches) return finish();
      let target = 0;
      for (const segment of route) {
        if (elapsed < segment.start) break;
        const t = clamp((elapsed - segment.start) / segment.duration);
        target = segment.from + (segment.to - segment.from) * glide(t);
      }
      if (target !== camera || !film[0]?.style.transform) {
        camera = target;
        const transform = 'translate3d(0,' + -camera + 'px,0)';
        for (const layer of film) layer.style.transform = transform;
      }
      const vh = viewportHeight;
      const bottom = route.at(-1)?.to ?? 0;
      for (const scene of metrics) {
        const { el, top } = scene;
        const type = el.dataset.build;
        const delay =
          type === 'card' && wide ? Number(el.dataset.order) * 0.045 : 0;
        const start = top - vh * (0.92 - delay);
        const range = Math.max(
          1,
          Math.min(vh * (type === 'title' ? 0.57 : 0.71), bottom - start - 2),
        );
        const p = el === hero ? heroProgress : clamp((camera - start) / range);
        if (
          scene.progress === p &&
          previous >= 0 &&
          el.style.getPropertyValue('--build') === p.toFixed(4)
        )
          continue;
        scene.progress = p;
        const value = p.toFixed(4);
        if (el.style.getPropertyValue('--build') !== value) {
          el.style.setProperty('--build', value);
          if (type === 'statement')
            statement?.style.setProperty('--traced', value);
          el.toggleAttribute('data-done', value === '1.0000');
        }
        if (el.dataset.build !== 'hero') continue;
        const count = Math.round(letters.length * clamp((p - 0.355) / 0.435));
        if (count !== previous) {
          const first =
            previous < 0 ? 0 : Math.max(0, Math.min(previous, count) - 1);
          const stop =
            previous < 0 ? letters.length : Math.max(previous, count);
          for (let i = first; i < stop; i++) {
            letters[i].toggleAttribute('data-ink', i < count);
            letters[i].toggleAttribute(
              'data-caret',
              i === count - 1 && count < letters.length,
            );
          }
          const point = points[Math.max(0, count - 1)];
          if (pencil && point) {
            pencil.style.setProperty('--pen-x', point.x + 'px');
            pencil.style.transform =
              'translate3d(' + point.x + 'px,' + point.y + 'px,0)';
          }
          previous = count;
        }
      }
      if (elapsed < departureAt) {
        const traces = drawing.render(metrics, heroProgress, camera);
        crew.render(elapsed, camera, traces);
      } else crew.launch(elapsed - departureAt);
    }

    function transition(next: Mode) {
      state = next;
      setMode(next);
      lastTime = 0;
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function tick(now: number) {
      frame = 0;
      if (reduced.matches) return finish();
      if (state === 'ready' || document.hidden) return;
      if (state === 'loading') {
        if (lastTime) loadingTime += Math.min(100, now - lastTime);
        lastTime = now;
        if (
          !releaseAt &&
          loadingTime >= 1350 &&
          (prepared || loadingTime >= 2800)
        ) {
          releaseAt = loadingTime + releaseMs;
          home.setAttribute('data-opening', '');
        }
        if (releaseAt && loadingTime >= releaseAt) {
          home.removeAttribute('data-opening');
          transition('playing');
          measure();
        } else schedule();
        return;
      }
      if (lastTime && now < nextPaint - 1) return schedule();
      nextPaint =
        lastTime && nextPaint > now - frameInterval
          ? nextPaint + frameInterval
          : now + frameInterval;
      if (lastTime) elapsed += Math.min(100, now - lastTime);
      lastTime = now;
      heroProgress = clamp(elapsed / heroDuration);
      draw();
      const enter = String(clamp((heroProgress - 0.08) / 0.16));
      if (header && header.style.getPropertyValue('--enter') !== enter)
        header.style.setProperty('--enter', enter);
      if (elapsed >= total) finish();
      else schedule();
    }
    function schedule() {
      if (!frame && !reduced.matches && !document.hidden && state !== 'ready')
        frame = requestAnimationFrame(tick);
    }
    function unlock() {
      crew.resetDeparture();
      home.removeAttribute('data-present');
      home.removeAttribute('data-opening');
      for (const layer of film) {
        layer.inert = false;
        layer.style.removeProperty('transform');
      }
    }
    function finish() {
      if (state === 'ready') return;
      const transfer = home.hasAttribute('data-present');
      transition('ready');
      unlock();
      home.removeAttribute('data-live');
      header?.style.removeProperty('--enter');
      if (transfer) {
        if (total > 0 && elapsed >= total) {
          completedHere = true;
          try {
            sessionStorage.setItem(visitKey, '1');
          } catch {
            // A montagem também funciona com armazenamento bloqueado.
          }
        }
        const destination = document.getElementById(location.hash.slice(1));
        if (destination) destination.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: camera, behavior: 'instant' });
        window.dispatchEvent(new Event('edy:camera-release'));
      }
    }
    function start() {
      crew.resetDeparture();
      elapsed = camera = heroProgress = nextPaint = 0;
      loadingTime = releaseAt = 0;
      transition('loading');
      home.style.setProperty('--entry-release', releaseMs + 'ms');
      home.setAttribute('data-live', '');
      home.setAttribute('data-present', '');
      home.dataset.playback = 'loading';
      for (const layer of film) layer.inert = true;
      measure();
    }
    function keys(e: KeyboardEvent) {
      if (state === 'ready') return;
      if (e.key === 'Escape') {
        e.preventDefault();
        finish();
        return;
      }
      if (
        [
          'ArrowDown',
          'ArrowUp',
          'PageDown',
          'PageUp',
          'End',
          'Home',
          ' ',
        ].includes(e.key)
      )
        e.preventDefault();
    }
    function preventScroll(e: WheelEvent | TouchEvent) {
      if (
        state === 'ready' ||
        e.ctrlKey ||
        ('touches' in e && e.touches.length > 1)
      )
        return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }
    function visibility() {
      lastTime = 0;
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else schedule();
    }
    function motion() {
      if (reduced.matches) finish();
    }
    replayIntro.current = () => {
      if (state !== 'ready' || reduced.matches) return;
      if (location.hash)
        history.replaceState(
          history.state,
          '',
          location.pathname + location.search,
        );
      start();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(home);
    if (pencil?.parentElement) resize.observe(pencil.parentElement);
    scenes.forEach((el) => resize.observe(el));
    const listeners = new AbortController();
    const opts = { signal: listeners.signal, capture: true };
    window.addEventListener('resize', measure, opts);
    window.addEventListener('wheel', preventScroll, {
      ...opts,
      passive: false,
    });
    window.addEventListener('touchmove', preventScroll, {
      ...opts,
      passive: false,
    });
    window.addEventListener('keydown', keys, opts);
    document.addEventListener('visibilitychange', visibility, opts);
    reduced.addEventListener('change', motion);
    if (!hero || reduced.matches || visited()) finish();
    else start();
    return () => {
      reduced.removeEventListener('change', motion);
      listeners.abort();
      resize.disconnect();
      unlock();
      cancelAnimationFrame(frame);
    };
  }, []);

  const replay = (
    <button
      type="button"
      className="lb-replay"
      onClick={() => replayIntro.current()}
    >
      Rever montagem
    </button>
  );
  return (
    <div
      ref={root}
      data-live={mode !== 'ready' ? '' : undefined}
      data-playback={mode}
      className="eg-preview eg-home lb-home"
    >
      {mode === 'loading' && <HomeEntry />}
      <div className="lb-crew" aria-hidden="true">
        <svg className="lb-glyph-sketch" aria-hidden="true" />
        <CrewCapsule />
        {team.map((name) => (
          <Pointer key={name} name={name} />
        ))}
      </div>
      {mode === 'ready' && <div className="lb-again">{replay}</div>}
      {children}
      <div className="lb-repeat">{replay}</div>
    </div>
  );
}
