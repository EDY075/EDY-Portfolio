import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFrame } from '@/components/SiteFrame';
import { AboutPortrait } from './AboutPortrait';
import { ArrowDown } from 'lucide-react';
import { Story } from './Story';
import { getProject } from '@/data/projects';
import { about } from '@/data/about';
import { site } from '@/data/site';
import { pageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Sobre Edy',
  description: 'Conheça Edmilson Gomes, sua abordagem prática e sua visão sobre tecnologia útil.',
  ...pageSocialMetadata('/about', 'Sobre Edy — EDY GOMES', 'Conheça Edmilson Gomes, sua abordagem prática e sua visão sobre tecnologia útil.'),
};

const entries = about.story.map(({slug, text}) => {
  const project = getProject(slug);
  if (!project) throw new Error('Projeto ausente ' + slug);
  return { slug: project.slug, title: project.title, image: project.image, text };
});

export default function AboutPage() {
  return (
    <SiteFrame>
      <main className="pf-page pf-about">
        <section className="pf-hero pf-hero-split pf-about-hero" data-portfolio-theme="light" aria-labelledby="pf-about-title">
          <div className="pf-hero-copy">
            <p className="pf-label">Edmilson Gomes · {site.location}</p>
            <h1 id="pf-about-title" className="pf-title"><em>Sobre</em> <span>Edy<svg aria-hidden="true" viewBox="0 0 320 36" preserveAspectRatio="none"><path pathLength="1" d="M5 26Q107 5 312 9Q170 15 125 31" /></svg></span></h1>
            <p className="pf-lead">{about.intro}</p>
            <a className="pf-action" href="#trajetoria">Conheça minha trajetória <ArrowDown size={18} aria-hidden="true"/></a>
          </div>
          <AboutPortrait />
          <svg className="pf-about-edge" viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 55C223 72 359 49 503 45C664 41 789 63 947 54C1119 44 1277 15 1440 31V72H0Z" />
          </svg>
        </section>

        <Story entries={entries}/>

        <section id="principios" className="pf-section pf-section-paper" aria-labelledby="pf-principles-title">
          <h2 id="pf-principles-title" className="pf-heading">Princípios</h2>
          <div className="pf-editorial-grid pf-editorial-grid-four pf-principles">
            {about.values.map(({ title, text, example, project }) => (
              <details className="pf-panel pf-principle" key={title}>
                <summary>
                  <span className="pf-principle-title">{title}</span>
                  <span className="pf-principle-icon" aria-hidden="true" />
                  <span className="pf-principle-description">{text}</span>
                </summary>
                <div className="pf-principle-example">
                  <p>{example}</p>
                  <Link prefetch={false} href={project.href}>Ver {project.title}</Link>
                </div>
              </details>
            ))}
          </div>
        </section>

        <ul className="pf-identity" aria-label="Áreas de atuação">
          {site.disciplines.map(item => <li key={item}>{item}</li>)}
        </ul>
      </main>
    </SiteFrame>
  );
}
