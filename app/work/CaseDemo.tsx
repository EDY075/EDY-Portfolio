import type { CaseDemo as CaseDemoContent } from '@/data/projects';
import './case-demo.css';

// O tipo do React ainda não declara loading para vídeo.
const deferredVideo = { loading: 'lazy' };

export function CaseDemo({ demo, id = 'demonstracao', heading = 'Demonstração' }: {
  demo: CaseDemoContent;
  id?: string;
  heading?: string;
}) {
  const titleId = id + '-title';
  return (
    <section id={id} className="pf-section pf-section-dark pf-case-demo" aria-labelledby={titleId}>
      <div className="pf-case-demo-heading">
        <p className="pf-case-demo-label">Vídeo do projeto</p>
        <h2 id={titleId} className="pf-heading">{heading}</h2>
        <p>{demo.description}</p>
      </div>
      <video
        {...deferredVideo}
        className="pf-case-demo-video"
        aria-label={demo.title}
        controls
        playsInline
        preload="none"
        poster={demo.poster}
        width={1920}
        height={1080}
      >
        <source src={demo.src} type="video/mp4" />
        <track kind="captions" src={demo.captions} srcLang="pt-BR" label="Português (Brasil)" />
        Seu navegador não conseguiu reproduzir o vídeo. <a href={demo.src}>Abrir o vídeo</a>.
      </video>
      {demo.music && (
        <p className="pf-case-demo-credit">
          Música: {demo.music.title}, {demo.music.artist} (<a href={demo.music.licenseHref} target="_blank" rel="noopener noreferrer">CC BY 4.0</a>).
        </p>
      )}
    </section>
  );
}
