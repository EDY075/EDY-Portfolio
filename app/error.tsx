'use client';

import Link from 'next/link';
import './error-page.css';

export default function ErrorPage() {
  return (
    <div className="site-frame eg-preview eg-site">
      <main className="pf-page pf-error">
        <section className="pf-hero pf-error-hero" data-portfolio-theme="dark" aria-labelledby="pf-error-title">
          <div className="pf-hero-copy">
            <p className="pf-label">EDY GOMES</p>
            <h1 id="pf-error-title" className="pf-title"><em>Algo</em> deu errado</h1>
            <p className="pf-lead">A página não conseguiu carregar. Você pode tentar de novo ou voltar ao início.</p>
            <div className="pf-error-actions">
              <button className="pf-action" type="button" onClick={() => window.location.reload()}>Tentar novamente</button>
              <Link href="/" className="pf-error-link" prefetch={false}>Voltar ao início</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
