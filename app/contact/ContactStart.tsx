'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CopyValue } from '@/components/CopyValue';

const topics = [
  ['Projeto', 'Tenho um projeto em mente'],
  ['Oportunidade', 'Gostaria de conversar sobre uma oportunidade'],
  ['Outro assunto', 'Vamos conversar?'],
];

export function ContactStart({
  email,
  project,
}: {
  email: string;
  project?: string;
}) {
  const [current, setCurrent] = useState(0);
  const subject =
    current === 0 && project
      ? 'Tenho interesse em um projeto como ' + project
      : topics[current][1];
  return (
    <div className="edy-message">
      <fieldset>
        <legend>Sobre o que vamos falar?</legend>
        {topics.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            {label}
          </button>
        ))}
      </fieldset>
      {project && current === 0 && (
        <p className="edy-subject" aria-live="polite">
          {subject}
        </p>
      )}
      <div className="edy-message-actions">
        <a href={'mailto:' + email + '?subject=' + encodeURIComponent(subject)}>
          Escrever e-mail <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <CopyValue value={email} label="Copiar e-mail" />
      </div>
    </div>
  );
}
