'use client';

import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '@/data/projects';
import { ResponsiveImage } from '@/components/ResponsiveImage';

type Entry = Pick<Project, 'slug' | 'title' | 'image'> & { text: string };

export function Story({ entries }: { entries: Entry[] }) {
  const [current, select] = useState(0);
  const item = entries[current];
  return (
    <section
      id="trajetoria"
      className="pf-section pf-section-dark pf-section-split pf-contour edy-story"
      aria-labelledby="pf-story-title"
    >
      <div>
        <h2 id="pf-story-title" className="pf-heading">
          <em>Tecnologia</em> útil
        </h2>
        <fieldset
          className="edy-choice"
          aria-label="Minha trajetória por projeto"
        >
          {entries.map(({ title, slug }, i) => (
            <button
              key={slug}
              type="button"
              aria-pressed={i === current}
              aria-controls="edy-example"
              onClick={() => select(i)}
            >
              <small>0{i + 1}</small>
              {title}
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          ))}
        </fieldset>
        <noscript>
          {entries.map(({ text, slug, title }) => (
            <p key={slug}>
              {text} <a href={'/work/' + slug}>Ver {title}</a>
            </p>
          ))}
        </noscript>
      </div>
      <div id="edy-example" aria-live="polite" aria-atomic="true">
        <div key={item.slug} className="edy-example-in">
          <Link
            href={'/work/' + item.slug}
            prefetch={false}
            aria-label={'Ver ' + item.title}
            className="edy-cover"
          >
            <ResponsiveImage
              {...item.image}
              alt=""
              sizes="(max-width:700px) 94vw, 47vw"
            />
            <span>
              Ver projeto <ArrowUpRight size={18} />
            </span>
          </Link>
          <p>{item.text}</p>
        </div>
      </div>
    </section>
  );
}
