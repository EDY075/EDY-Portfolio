'use client';

import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Entry = { slug: string; title: string; subtitle: string; terms: string };
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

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
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = entries.filter((entry) => {
    const text = normalize(
      [entry.title, entry.subtitle, entry.terms].join(' '),
    );
    return words.every((word) => text.includes(word));
  });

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
        <input
          ref={field}
          type="search"
          autoComplete="off"
          maxLength={120}
          aria-controls="find-list"
          aria-label="Nome, assunto ou tecnologia"
          placeholder="Nome, assunto ou tecnologia"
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
                <ArrowUpRight aria-hidden="true" size={20} />
                <small>{entry.subtitle}</small>
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
