'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, List, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

const labels: Record<string, string> = {
  trajetoria: 'Trajetória',
  principios: 'Princípios',
  destaques: 'Destaques',
  pesquisa: 'Segurança e operação',
  'trabalhos-reais': 'Clientes',
  'explorar-3d': 'Galeria 3D',
  detalhes: 'O projeto',
  origem: 'Origem',
  demonstracao: 'Demonstração',
  identidade: 'Identidade visual',
  galeria: 'Imagens',
  desafio: 'Problema e solução',
  recursos: 'Recursos',
  tecnologias: 'Tecnologias',
};
type Entry = { id: string; title: string };

export function SectionGuide() {
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState('');
  const path = usePathname();
  useEffect(() => {
    const root = ref.current?.closest('.eg-site');
    const main = root?.querySelector('main');
    if (!root || !main) return;
    const sections = Array.from(
      main.querySelectorAll<HTMLElement>(
        'section[id],.pf-editorial-grid > div[id],details.edy-gallery',
      ),
    );
    const links = sections.map((el) => ({
      id: el.id,
      title: labels[el.id] ?? el.querySelector('h2')?.textContent ?? el.id,
    }));
    setEntries(links);
    const showing = new Set<Element>();
    const active = new IntersectionObserver(
      (items) => {
        for (const item of items) {
          if (item.isIntersecting) showing.add(item.target);
          else showing.delete(item.target);
        }
        setCurrent(sections.find((s) => showing.has(s))?.id ?? '');
      },
      { rootMargin: '-10% 0px -18% 0px' },
    );
    for (const el of sections) active.observe(el);
    const start = main.querySelector('.pf-hero');
    const visible = new IntersectionObserver((items) => {
      for (const item of items) {
        if (item.target === start)
          ref.current?.toggleAttribute(
            'data-show',
            item.boundingClientRect.bottom < 1,
          );
        item.target.toggleAttribute('data-offscreen', !item.isIntersecting);
      }
    });
    for (const el of root.querySelectorAll(
      '.pf-hero,.pf-contour,.ct-option-b,.ct-option-c,.next-chapter',
    ))
      visible.observe(el);
    return () => {
      visible.disconnect();
      active.disconnect();
    };
  }, [path]);

  function go(id: string) {
    dialog.current?.close();
    if (id === 'explorar-3d') {
      document.querySelector<HTMLElement>('.edy-quick')?.click();
      return;
    }
    const el = id
      ? document.getElementById(id)
      : document.querySelector('main');
    if (!el) return;
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    const hash = id ? '#' + id : '';
    window.history.replaceState(
      history.state,
      '',
      location.pathname + location.search + hash,
    );
    if (id)
      el.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
        block: 'start',
      });
    else window.dispatchEvent(new Event('edy:scroll-to-top'));
  }
  return (
    <div ref={ref} className="edy-guide">
      <i aria-hidden="true" className="edy-progress" />
      {entries.length > 0 && (
        <>
          <button
            type="button"
            className="edy-index"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <List size={18} aria-hidden="true" />
            Seções
          </button>
          <dialog ref={dialog} aria-label="Seções da página" data-lenis-prevent>
            <div className="edy-index-top">
              <strong>Nesta página</strong>
              <button
                type="button"
                aria-label="Fechar índice"
                onClick={() => dialog.current?.close()}
              >
                <X size={21} />
              </button>
            </div>
            {entries.map(({ id, title }, i) => (
              <button
                type="button"
                key={id}
                onClick={() => go(id)}
                aria-current={id === current ? 'location' : undefined}
              >
                <small>{String(i + 1).padStart(2, '0')}</small>
                {title}
              </button>
            ))}
            <button type="button" onClick={() => go('')}>
              <ArrowUp size={17} aria-hidden="true" />
              Voltar ao topo
            </button>
          </dialog>
        </>
      )}
    </div>
  );
}
