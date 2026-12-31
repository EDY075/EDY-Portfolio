'use client';

import { Check, Plus, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Entry = { slug: string; title: string; subtitle: string; terms: string };
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

function advise(entries: Entry[], query: string) {
  const topics = [
    ['seguranca', 'ciberseguranca', 'cybersecurity', 'soc', 'appsec'],
    ['automacao', 'automatizar', 'automacoes', 'automation'],
    ['gestao', 'empresarial', 'erp'],
    ['vendas', 'comercial', 'crm'],
    ['dados', 'analytics', 'bi'],
    ['academia', 'fitness', 'treinos'],
    ['ia', 'ai', 'inteligencia artificial'],
    ['frontend', 'front-end', 'interface'],
    ['suporte', 'helpdesk', 'support'],
  ];
  const tokens = (text: string): string[] => normalize(text).match(/[a-z0-9+#-]+/g) ?? [];
  const ignored = new Set(tokens('com dos das por para que um uma meu quero busco mostre preciso voce projeto projetos experiencia tem quais de do da na em ou os as me'));
  const requested = new Set(tokens(query).filter(word => word.length > 1 && !ignored.has(word)));
  const results = new Map<string, string[]>();
  for (const entry of entries) {
    const reasons = new Set<string>();
    for (const word of requested) {
      const group = topics.find(items => items.includes(word)) ?? [word];
      const tag = entry.terms.split(' · ').find(tag =>
        group.some(term => tokens(tag).includes(term) || normalize(tag) === term));
      if (tag) reasons.add(tag);
    }
    if (reasons.size) results.set(entry.slug, [...reasons]);
  }
  return results;
}

export function ProjectSearch({
  entries,
  demo,
}: {
  entries: Entry[];
  demo: boolean;
}) {
  const panel = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [guide, setGuide] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [onlyPicked, setOnlyPicked] = useState(false);
  const selection = '/work?selecao=' + picked.join(',');
  function toggle(slug: string) {
    const next = picked.includes(slug)
      ? picked.filter((id) => id !== slug)
      : [...picked, slug];
    if (next.length > 6) return;
    setPicked(next);
    if (!next.length) setOnlyPicked(false);
  }
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = guide ? advise(entries, query) : new Map<string, string[]>();
  const results = entries.filter((entry) => {
    if (onlyPicked && !picked.includes(entry.slug)) return false;
    if (guide) return !query.trim() || matches.has(entry.slug);
    const text = normalize(
      [entry.title, entry.subtitle, entry.terms].join(' '),
    );
    return words.every((word) => text.includes(word));
  });

  if (guide) results.sort((a, b) =>
    (matches.get(b.slug)?.length ?? 0) - (matches.get(a.slug)?.length ?? 0));

  function open() {
    panel.current?.showModal();
    field.current?.focus();
    field.current?.select();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        !(event.ctrlKey || event.metaKey) ||
        event.key.toLowerCase() !== 'k' ||
        document.querySelector('dialog[open], .edy-gallery[open]') ||
        (event.target instanceof HTMLElement &&
          event.target.closest('input, textarea, select, [contenteditable]'))
      )
        return;
      event.preventDefault();
      open();
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  function update(value: string) {
    setQuery(value);
    list.current?.scrollTo(0, 0);
  }

  return (
    <>
      <button
        type="button"
        className="pf-find-open"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        title="Buscar projetos (Ctrl ou ⌘ + K)"
        onClick={open}
      >
        <Search size={18} aria-hidden="true" /> Buscar projetos
      </button>
      <dialog
        className="pf-find"
        ref={panel}
        aria-labelledby="find-title"
        data-lenis-prevent=""
      >
        <div className="pf-find-row">
          <h2 id="find-title">
            {demo ? 'Buscar nas demonstrações' : 'Buscar projetos'}
          </h2>
          <button
            type="button"
            aria-label="Fechar busca"
            onClick={() => panel.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="pf-picks">
          <button type="button" aria-pressed={guide} onClick={() => {
            setGuide(!guide);
            update('');
            setOnlyPicked(false);
            field.current?.focus();
          }}>{guide ? 'Voltar à busca' : 'Recomendar projetos'}</button>
          {guide && <span>Descreva o que procura. Vou comparar as tecnologias e áreas do catálogo neste navegador.</span>}
        </div>
        <input
          ref={field}
          type="search"
          autoComplete="off"
          maxLength={120}
          aria-controls="find-list"
          aria-label="Nome, assunto ou tecnologia"
          placeholder={guide ? 'Ex. Preciso automatizar vendas' : 'Nome, assunto ou tecnologia'}
          value={query}
          onChange={(event) => update(event.target.value)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === 'Escape') {
              event.preventDefault();
              panel.current?.close();
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              list.current?.querySelector('a')?.focus();
            }
            if (event.key === 'Enter' && results.length === 1)
              list.current?.querySelector('a')?.click();
          }}
        />
        <div className="pf-find-row">
          <output>
            {results.length === 0
              ? 'Nenhum projeto encontrado. Tente outro termo.'
              : results.length === 1
                ? '1 projeto'
                : results.length + ' projetos'}
          </output>
          {query && (
            <button
              type="button"
              onClick={() => {
                update('');
                field.current?.focus();
              }}
            >
              Limpar
            </button>
          )}
        </div>
        <div className="pf-picks">
          {picked.length ? (
            <>
              <button
                type="button"
                aria-pressed={onlyPicked}
                onClick={() => {
                  update('');
                  setOnlyPicked(!onlyPicked);
                }}
              >
                {onlyPicked ? 'Ver todos' : 'Selecionados'} ({picked.length}/6)
              </button>
              <a href={selection} target="_blank" rel="noopener noreferrer">
                Abrir seleção
              </a>
            </>
          ) : (
            <span>Use + para reunir até 6 projetos em um link.</span>
          )}
        </div>
        <ul id="find-list" ref={list}>
          {results.map((entry) => (
            <li key={entry.slug}>
              <a
                href={'/work/' + entry.slug}
                onKeyDown={(event) => {
                  if (
                    !(event.currentTarget instanceof HTMLAnchorElement) ||
                    !['ArrowDown', 'ArrowUp'].includes(event.key)
                  )
                    return;
                  event.preventDefault();
                  const row = event.currentTarget.parentElement;
                  if (event.key === 'ArrowDown')
                    row?.nextElementSibling?.querySelector('a')?.focus();
                  else if (row?.previousElementSibling)
                    row.previousElementSibling.querySelector('a')?.focus();
                  else field.current?.focus();
                }}
                onClick={(event) => {
                  if (
                    !event.ctrlKey &&
                    !event.metaKey &&
                    !event.shiftKey &&
                    !event.altKey
                  )
                    panel.current?.close();
                }}
              >
                <strong>{entry.title}</strong>
                <small>{entry.subtitle}</small>
                {guide && matches.has(entry.slug) && (
                  <small className="pf-reason">Em comum · {matches.get(entry.slug)?.slice(0, 3).join(' · ')}</small>
                )}
              </a>
              <button
                type="button"
                aria-label={'Selecionar ' + entry.title}
                aria-pressed={picked.includes(entry.slug)}
                disabled={picked.length >= 6 && !picked.includes(entry.slug)}
                onClick={() => toggle(entry.slug)}
              >
                {picked.includes(entry.slug) ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
