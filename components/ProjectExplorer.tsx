'use client';

import { ArrowUpRight, Box, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useHydratedReducedMotion } from './motion/useHydratedReducedMotion';
import { ResponsiveImage } from './ResponsiveImage';
import type { Project } from '@/data/projects';
import type { GalleryProject } from './ProjectCollection';

const loadGallery = () => import('./ProjectCollection');
const ProjectCollection = lazy(() =>
  loadGallery().then((module) => ({ default: module.ProjectCollection })),
);
const anchor = '#explorar-3d';

export function GalleryLaunch({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={anchor}
      className={compact ? 'edy-quick' : 'edy-launch'}
      aria-controls="explorar-3d"
      onPointerEnter={() => void loadGallery()}
      onFocus={() => void loadGallery()}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
          return;
        const panel = document.querySelector<HTMLDetailsElement>(anchor);
        if (!panel) return;
        e.preventDefault();
        panel.dispatchEvent(
          new CustomEvent('edy:open-gallery', { detail: e.currentTarget }),
        );
      }}
    >
      <Box aria-hidden="true" size={compact ? 17 : 24} strokeWidth={1.8} />
      {compact ? 'Galeria 3D' : 'Explorar em 3D'}
      {!compact && <ArrowUpRight size={21} aria-hidden="true" />}
    </a>
  );
}

export function ProjectExplorer({
  projects,
  covers,
}: {
  projects: GalleryProject[];
  covers: Project['image'][];
}) {
  const [open, setOpen] = useState(false);
  const reduced = useHydratedReducedMotion();
  const frame = useRef<HTMLDetailsElement>(null);
  const origin = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const panel = frame.current!;
    const summary = panel.querySelector('summary')!;
    const show = (event?: Event) => {
      if (event instanceof CustomEvent) origin.current = event.detail;
      else if (location.hash !== anchor) return;
      panel.open = true;
      setOpen(true);
      summary.focus({ preventScroll: true });
      window.dispatchEvent(
        new CustomEvent('edy:align-project-gallery', { detail: panel }),
      );
    };
    const escape = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        panel.open &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        panel.open = false;
      }
    };
    show();
    panel.addEventListener('edy:open-gallery', show);
    window.addEventListener('hashchange', show);
    window.addEventListener('keydown', escape);
    return () => {
      panel.removeEventListener('edy:open-gallery', show);
      window.removeEventListener('hashchange', show);
      window.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <details
      id="explorar-3d"
      ref={frame}
      className="project-explorer edy-gallery"
      data-lenis-prevent-wheel={open && !reduced ? '' : undefined}
      onToggle={(e) => {
        const panel = e.currentTarget;
        setOpen(panel.open);
        if (!panel.open) {
          if (location.hash === anchor)
            history.replaceState(
              history.state,
              '',
              location.pathname + location.search,
            );
          const back = origin.current?.isConnected
            ? origin.current
            : panel.querySelector('summary')!;
          origin.current = null;
          back.focus({ preventScroll: true });
          window.dispatchEvent(
            new CustomEvent('edy:align-project-gallery', {
              detail: back.closest('.pf-work-hero,.pf-internal-nav') ?? panel,
            }),
          );
        }
      }}
    >
      <summary
        onPointerEnter={() => void loadGallery()}
        onFocus={() => void loadGallery()}
      >
        <span className="edy-gallery-invite">
          <span className="edy-count">
            <Box size={20} aria-hidden="true" /> {projects.length} projetos
          </span>
          <strong>
            Galeria <em>3D</em>
          </strong>
          <span className="edy-launch">
            Entrar na galeria <ArrowUpRight size={22} aria-hidden="true" />
          </span>
        </span>
        <span className="edy-deck" aria-hidden="true">
          {covers.map((image) => (
            <ResponsiveImage
              key={image.src}
              {...image}
              sizes="(max-width:700px) 48vw, 25vw"
              alt=""
            />
          ))}
        </span>
        <span className="edy-gallery-open">
          <Box size={23} aria-hidden="true" />
          Galeria 3D{' '}
          <b>
            Fechar <X size={18} aria-hidden="true" />
          </b>
        </span>
      </summary>
      {open && (
        <Suspense
          fallback={
            <output className="project-explorer-pending">
              Abrindo galeria…
            </output>
          }
        >
          <ProjectCollection projects={projects} />
        </Suspense>
      )}
    </details>
  );
}
