'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowDown,
  Headphones,
  ShieldCheck,
  CodeXml,
  Workflow,
  ChartColumn,
  FileText,
} from 'lucide-react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import type { Project } from '@/data/projects';

const icons = [
  Headphones,
  ShieldCheck,
  CodeXml,
  Workflow,
  ChartColumn,
  FileText,
];

type Area = {
  id: string;
  title: string;
  example: Pick<Project, 'title' | 'image' | 'slug' | 'subtitle'>;
};

export function SkillsExplorer({ areas }: { areas: Area[] }) {
  const [current, choose] = useState(0);
  const { example, id } = areas[current];
  return (
    <div className="edy-skills">
      <fieldset className="edy-area-list" aria-label="Escolha uma competência">
        {areas.map((area, i) => {
          const Icon = icons[i];
          return (
            <button
              type="button"
              key={area.id}
              onClick={() => choose(i)}
              aria-controls="edy-application"
              aria-pressed={current === i}
            >
              <Icon size={21} aria-hidden="true" />
              {area.title}
            </button>
          );
        })}
      </fieldset>
      <div id="edy-application" aria-live="polite" aria-atomic="true">
        <div key={id} className="edy-application-in">
          <Link
            href={'/work/' + example.slug}
            prefetch={false}
            aria-label={'Abrir ' + example.title}
          >
            <ResponsiveImage
              {...example.image}
              alt=""
              sizes="(max-width:760px) 92vw, 38vw"
            />
            <span>
              <b>{example.title}</b>
              <ArrowUpRight size={23} aria-hidden="true" />
            </span>
          </Link>
          <p>{example.subtitle}</p>
          <a href={'#' + id}>
            Ver habilidades <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
