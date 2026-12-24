'use client';

import { MoveHorizontal } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { ResponsiveImage } from '@/components/ResponsiveImage';
import './about-portrait.css';

const photo = {
  src: '/images/edy-portrait-suit.jpg',
  width: 1023,
  height: 1537,
  sizes: '(max-width: 760px) 94vw, min(42vw, 544px)',
  priority: true,
};

export function AboutPortrait() {
  const [split, setSplit] = useState(65);
  const [touched, setTouched] = useState(false);
  return (
    <figure
      className="pf-portrait"
      style={{ '--cut': split + '%' } as CSSProperties}
      data-adjusted={touched}
    >
      <div className="pf-portrait-crop">
        <ResponsiveImage {...photo} alt="Retrato de Edmilson Gomes" />
        <div className="edy-monochrome" aria-hidden="true">
          <ResponsiveImage {...photo} alt="" />
        </div>
        <div className="edy-seam" aria-hidden="true">
          <i>
            <MoveHorizontal size={23} />
          </i>
        </div>
        <input
          type="range"
          value={split}
          min="0"
          max="100"
          aria-label="Cor no retrato"
          aria-valuetext={split + '% da foto em cores'}
          onPointerDown={() => setTouched(true)}
          onChange={(e) => {
            setTouched(true);
            setSplit(e.currentTarget.valueAsNumber);
          }}
        />
      </div>
      <figcaption>
        <MoveHorizontal size={16} aria-hidden="true" />
        Arraste para revelar a cor
      </figcaption>
    </figure>
  );
}
