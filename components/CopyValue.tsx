'use client';

import { useState, useRef, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyValue({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'select'>('idle');
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state === 'select') field.current?.select();
    if (state !== 'done') return;
    const timer = setTimeout(() => setState('idle'), 2300);
    return () => clearTimeout(timer);
  }, [state]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState('done');
    } catch {
      setState('select');
    }
  }
  return (
    <div className="edy-copy">
      <button
        type="button"
        onClick={copy}
        aria-label={state === 'done' ? 'Copiado' : label}
        title={label}
      >
        {state === 'done' ? (
          <Check aria-hidden="true" size={16} />
        ) : (
          <Copy aria-hidden="true" size={16} />
        )}
        <span aria-live="polite">{state === 'done' ? 'Copiado' : label}</span>
      </button>
      {state === 'select' && (
        <input
          aria-label="Selecione e copie"
          readOnly
          value={value}
          ref={field}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
