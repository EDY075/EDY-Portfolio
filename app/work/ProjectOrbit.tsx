'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import orbitCovers from '@/data/project-orbit-covers.json';
import type { Project } from '@/data/projects';
import './project-orbit.css';

type OrbitProject = Pick<Project, 'slug' | 'title' | 'image'> & { siteHref?: string };

const segments = 240;
const radians = Math.PI * 2;
const stageAspect = 1000 / 535;
const slideDuration = 4100;
const stepDuration = 520;
const spotlight = .14;
const compactOrbitQuery = '(max-width: 600px), (hover: none) and (pointer: coarse)';
const coverSizes = '(max-width: 600px) 37vw, (hover: none) and (pointer: coarse) 256px, (max-width: 1050px) min(13vw, 98px), 8vw';
const coverSources: Partial<Record<string, string>> = orbitCovers;

const samples = Array.from({ length: segments + 1 }, (_, index) => {
  const angle = index / segments * radians + Math.PI;
  const horizontal = .413 * Math.sin(angle);
  const vertical = .265 * Math.sin(angle * 2);
  const tangent = Math.atan2(.53 * Math.cos(angle * 2), .413 * Math.cos(angle) * stageAspect);
  return { x: (.5 + horizontal) * 100, y: (.5 + vertical) * 100, rotation: Math.sin(tangent * 2) * 11, distance: 0 };
});

for (let index = 1; index < samples.length; index++) {
  const previous = samples[index - 1];
  const point = samples[index];
  point.distance = previous.distance + Math.hypot((point.x - previous.x) * stageAspect, point.y - previous.y);
}

const length = samples[segments].distance;
const track = samples.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${(x * 10).toFixed(2)} ${(y * 5.35).toFixed(2)}`).join(' ') + 'Z';

function wrap(value: number, max: number) {
  return ((value % max) + max) % max;
}

function positionOnTrack(progress: number) {
  const distance = wrap(progress, 1) * length;
  let low = 0;
  let high = segments;

  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (samples[middle].distance < distance) low = middle;
    else high = middle;
  }

  const start = samples[low];
  const end = samples[high];
  const fraction = (distance - start.distance) / (end.distance - start.distance);
  const x = start.x + (end.x - start.x) * fraction;
  const y = start.y + (end.y - start.y) * fraction;
  const rotation = start.rotation + (end.rotation - start.rotation) * fraction;
  return {
    '--pf-orbit-transform': `translate3d(${x.toFixed(3)}cqw, ${y.toFixed(3)}cqh, 0) translate(-50%, -50%) rotate(${rotation.toFixed(2)}deg)`,
    '--pf-orbit-depth': String(Math.round(y)),
  };
}

function DirectionArrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" width="32" height="22" viewBox="0 0 32 22" fill="none">
      <path d="M1 11H29M19 1.5 29 11 19 20.5" stroke="currentColor" strokeWidth="2.6"
        transform={back ? 'rotate(180 16 11)' : undefined} />
    </svg>
  );
}

export function ProjectOrbit({ projects }: { projects: readonly OrbitProject[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const tiles = useRef<Array<HTMLLIElement | null>>([]);
  const phase = useRef(0);
  const current = useRef(0);
  const touching = useRef(false);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [layout, setLayout] = useState<'compact' | 'wide' | null>(null);
  const [viewable, setViewable] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [target, setTarget] = useState<number | null>(null);
  const compact = layout === 'compact';
  const count = projects.length;
  const selected = projects[active];
  const previous = wrap(active - 1, count);
  const next = wrap(active + 1, count);

  const paint = useCallback((value: number) => {
    phase.current = value;
    if (!compact) {
      tiles.current.forEach((tile, index) => {
        if (!tile) return;
        const style = positionOnTrack(spotlight + (value - index) / count);
        tile.style.setProperty('--pf-orbit-transform', style['--pf-orbit-transform']);
        tile.style.setProperty('--pf-orbit-depth', style['--pf-orbit-depth']);
      });
    }

    const index = wrap(Math.round(value), count);
    if (current.current !== index) {
      current.current = index;
      setActive(index);
    }
  }, [compact, count]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactMedia = window.matchMedia(compactOrbitQuery);
    const updatePreference = () => setReduced(media.matches);
    const updateLayout = () => setLayout(compactMedia.matches ? 'compact' : 'wide');
    const updateVisibility = () => setTabVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setViewable(entry.isIntersecting), { threshold: .15 });
    observer.observe(element);
    media.addEventListener('change', updatePreference);
    compactMedia.addEventListener('change', updateLayout);
    document.addEventListener('visibilitychange', updateVisibility);
    updatePreference();
    updateLayout();
    updateVisibility();

    return () => {
      observer.disconnect();
      media.removeEventListener('change', updatePreference);
      compactMedia.removeEventListener('change', updateLayout);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const autoplay = !reduced && viewable && tabVisible && !hovered && !focused;

  useEffect(() => {
    paint(phase.current);
  }, [paint]);

  useEffect(() => {
    if (!autoplay && target === null) return;

    if (compact && target === null) {
      const timer = window.setInterval(() => {
        if (!touching.current) paint(Math.round(phase.current) + 1);
      }, slideDuration);
      return () => window.clearInterval(timer);
    }

    const start = performance.now();
    const origin = phase.current;
    let previous = start;
    let nextPaint = start;
    let frame = 0;

    function tick(now: number) {
      const interval = 1000 / (target === null ? 30 : 60);
      if(now < nextPaint - 1){
        frame=requestAnimationFrame(tick);
        return;
      }
      nextPaint=Math.max(now, nextPaint + interval);
      if (target === null) {
        paint(phase.current + Math.min(48, Math.max(0, now - previous)) / slideDuration);
        previous = now;
      } else {
        const fraction = reduced || compact ? 1 : Math.max(0, Math.min(1, (now - start) / stepDuration));
        paint(origin + (target - origin) * (1 - Math.pow(1 - fraction, 3)));
        if (fraction === 1) {
          setTarget(null);
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [autoplay, compact, paint, reduced, target]);

  function step(direction: -1 | 1) {
    const next = Math.round(target ?? phase.current) + direction;
    if (reduced || compact) {
      setTarget(null);
      paint(next);
    } else setTarget(next);
  }

  return (
    <section
      className="pf-orbit"
      aria-label="Carrossel dos projetos"
      onPointerDown={event => { if (event.pointerType === 'touch') touching.current = true; }}
      onPointerUp={event => { if (event.pointerType === 'touch') touching.current = false; }}
      onPointerCancel={event => { if (event.pointerType === 'touch') touching.current = false; }}
    >
      <div className="edy-orbit-progress" aria-hidden="true">
        <span>Carrossel de projetos</span>
        <i><b style={{transform:'scaleX('+((active+1)/count)+')'}}/></i>
      </div>
      <div
        ref={stage}
        className="pf-orbit-stage"
        onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
        onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      >
        <svg className="pf-orbit-track" viewBox="0 0 1000 535" aria-hidden="true" focusable="false">
          <path className="pf-orbit-track-shadow" d={track} />
          <path d={track} />
        </svg>
        <ul className="pf-orbit-tiles">
          {projects.map(({ slug, title, image }, index) => (
            <li
              className="pf-orbit-tile"
              key={slug}
              ref={element => { tiles.current[index] = element; }}
              style={positionOnTrack(spotlight - index / count) as CSSProperties}
              data-current={index === active}
              data-slot={index === active ? 'current' : index === previous ? 'previous' : index === next ? 'next' : undefined}
            >
              <Link
                className="pf-orbit-link"
                href={`/work/${slug}`}
                aria-label={`Abrir case de ${title}`}
                title={title}
                prefetch={false}
                data-cover-src={image.src}
              >
                <ResponsiveImage
                  {...image}
                  variants={coverSources[image.src] ? { webp: coverSources[image.src] } : undefined}
                  sizes={coverSizes}
                  alt=""
                  priority={index === 0}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="pf-orbit-bar">
        <div className="pf-orbit-selection"
          onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          aria-live={reduced || focused ? 'polite' : 'off'} aria-atomic="true">
          <strong>{selected.title}</strong>
          <div className="pf-orbit-selection-meta">
            <span>{String(active+1).padStart(2,'0')} / {count}</span>
            {selected.siteHref && (
              <a href={selected.siteHref} target="_blank" rel="noreferrer" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
                Visitar site
              </a>
            )}
          </div>
          <Link
            className="pf-orbit-case"
            href={`/work/${selected.slug}`}
            prefetch={false}
            data-cover-src={selected.image.src}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            Abrir projeto <DirectionArrow />
          </Link>
        </div>
        <div
          className="pf-orbit-buttons"
          onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))}
          onKeyDownCapture={() => setFocused(true)}
          onBlurCapture={() => setFocused(false)}
          onPointerDown={() => setFocused(false)}
        >
          <button type="button" aria-label="Projeto anterior" disabled={layout === null} onClick={() => step(-1)}>
            <DirectionArrow back />
          </button>
          <button type="button" aria-label="Próximo projeto" disabled={layout === null} onClick={() => step(1)}>
            <DirectionArrow />
          </button>
        </div>
      </div>
    </section>
  );
}
