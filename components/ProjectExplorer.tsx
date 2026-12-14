'use client';

import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useHydratedReducedMotion } from './motion/useHydratedReducedMotion';

const ProjectCollection = lazy(() => import('./ProjectCollection').then(module => ({ default: module.ProjectCollection })));

const subscribe = () => () => undefined;
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ProjectExplorer() {
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const [open, setOpen] = useState(false);
  const reduceMotion = useHydratedReducedMotion();
  const explorerRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const openGallery = () => {
      if (window.location.hash === '#explorar-3d') setOpen(true);
    };
    openGallery();
    window.addEventListener('hashchange', openGallery);
    return () => window.removeEventListener('hashchange', openGallery);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      if (explorerRef.current) explorerRef.current.open = false;
      explorerRef.current?.querySelector('summary')?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!ready) {
    return <div id="explorar-3d" className="project-explorer project-explorer-pending" aria-hidden="true">Explorar todos os projetos em 3D</div>;
  }

  return (
    <details id="explorar-3d" ref={explorerRef} className="project-explorer" open={open} data-lenis-prevent-wheel={open && !reduceMotion ? '' : undefined} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Explorar todos os projetos em 3D</summary>
      {open && (
        <Suspense fallback={<output className="project-explorer-pending">Carregando galeria 3D…</output>}>
          <ProjectCollection />
        </Suspense>
      )}
    </details>
  );
}
