'use client';

import { ChevronsLeftRight } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { ProjectVisual } from '@/components/ProjectVisual';
import type { Project } from '@/data/projects';
import './case-comparison.css';

type Props = { comparison: NonNullable<Project['comparison']> };

export function CaseComparison({ comparison: { label, left, right, initialSplit } }: Props) {
  const [split, setSplit] = useState(initialSplit);
  const sizes = '(max-width: 900px) 94vw, 53vw';

  return (
    <div className="pf-compare" style={{ '--split': split + '%' } as CSSProperties}>
      <div className="pf-compare-stage">
        <ProjectVisual image={right.image} sizes={sizes} priority />
        <div className="pf-compare-reveal">
          <ProjectVisual image={left.image} sizes={sizes} priority />
        </div>
        <input
          type="range" min="0" max="100" value={split} aria-label={label}
          aria-valuetext={`${left.name} ${split}%, ${right.name} ${100 - split}%`}
          onChange={event => setSplit(event.currentTarget.valueAsNumber)}
        />
        <span className="pf-compare-line" aria-hidden="true">
          <ChevronsLeftRight size={22} />
        </span>
      </div>
      <div className="pf-compare-controls">
        <button type="button" onClick={() => setSplit(100)} aria-pressed={split === 100}>{left.name}</button>
        <span>Arraste para comparar</span>
        <button type="button" onClick={() => setSplit(0)} aria-pressed={split === 0}>{right.name}</button>
      </div>
    </div>
  );
}
