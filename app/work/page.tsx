import Link from 'next/link';
import { List } from 'lucide-react';
import './gallery.css';
import type { Metadata } from 'next';
import { SiteFrame } from '@/components/SiteFrame';
import { ProjectExplorer, GalleryLaunch } from '@/components/ProjectExplorer';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectPreviewProvider } from '@/components/ProjectPreviewProvider';
import { ProjectSearch } from './ProjectSearch';
import { ProjectOrbit } from './ProjectOrbit';
import { type Project, clientProjects, featuredProjects, projects, technicalProjects } from '@/data/projects';
import { absoluteSiteUrl, pageSocialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Projetos',
  description: 'Uma seleção de projetos de suporte, segurança, sistemas, automação e análise.',
  ...pageSocialMetadata('/work', 'Projetos — EDY GOMES', 'Uma seleção de projetos de suporte, segurança, sistemas, automação e análise.'),
};

const sections = [
  { id: 'destaques', title: 'Em destaque', intro: 'Uma seleção de sites, sistemas e ferramentas.', items: featuredProjects },
  { id: 'pesquisa', title: 'Segurança e operação', intro: 'Verificação, análise, proteção de endpoints e suporte, com escopo e estágio de validação descritos em cada case.', items: technicalProjects },
  { id: 'trabalhos-reais', title: 'Projetos de clientes', intro: 'Sites, aplicativos e automações desenvolvidos para clientes.', items: clientProjects },
] as const;

const galleryCovers = ['cr-fitness', 'war-room', 'edy-energy'].flatMap(slug => {
  const project = projects.find(item => item.slug === slug);
  return project ? [project.image] : [];
});

const sites = new Set([
  'pizzaria-do-edy', 'edy-jardins', 'edy-suite', 'edy-enterprise', 'edy-closet', 'edy-games',
  'colmeia-office', 'edy-energy', 'war-room', 'edy-appsec-workbench',
  'edy-scanurl-family', 'cr-fitness', 'andrea-tur',
]);
function previewScreens({ image, caseImage, caseGallery = [] }: Project) {
  const frames = caseGallery.map(slide => slide.image);
  if (caseImage) frames.unshift(caseImage);
  const unique = new Map(frames.map(frame => [frame.src, frame]));
  unique.delete(image.src);
  return [...unique.values()].slice(0, 2);
}

function WorkCard({ project, index }: { project: Project; index: number }) {
  const { slug, title, subtitle, keywords, image, previewVideo } = project;
  return (
    <ProjectCard
      project={{ slug, title, subtitle, keywords, image, previewVideo, screens: previewScreens(project) }}
      index={index}
      sequence
    />
  );
}

const withDemo = projects.filter(p => p.demo || sites.has(p.slug));

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ filtro?: string | string[]; selecao?: string | string[] }> }) {
  const { filtro, selecao } = await searchParams;
  const demo = filtro === 'demo';
  if (typeof selecao === 'string') {
    const requested = [...new Set(selecao.split(',', 6))];
    const picked = requested.flatMap(slug => {
      const item = projects.find(p => p.slug === slug);
      return item ? [item] : [];
    });
    return (
      <SiteFrame>
        <main className="pf-page pf-work">
          <section className="pf-section pf-section-dark pf-work-section pf-selection" data-portfolio-theme="dark">
            <div className="pf-section-intro">
              <h1 className="pf-heading">Projetos selecionados</h1>
              <p>{picked.length ? 'Compartilhe esta página pelo endereço do navegador.' : 'Nenhum dos projetos deste link está disponível.'}</p>
              <Link prefetch={false} className="edy-launch" href="/work">Ver catálogo completo</Link>
            </div>
            <ProjectPreviewProvider>
              <div className="project-grid pf-project-grid">
                {picked.map((project, index) => (
                  <WorkCard key={project.slug} project={project} index={index} />
                ))}
              </div>
            </ProjectPreviewProvider>
          </section>
        </main>
      </SiteFrame>
    );
  }
  const visible = demo ? withDemo : projects;
  const orbitProjects = visible.map(({ slug, title, image, links }) => ({
    slug, title, image, siteHref: sites.has(slug) ? links[0]?.href : undefined,
  }));
  const gallery = visible.map(({slug, title, displayTitle, subtitle, image, comparison}) => ({
    slug, title, displayTitle, subtitle, image, comparison: Boolean(comparison),
  }));
  return (
    <SiteFrame key={demo ? 'demo' : 'all'}>
      <main className="pf-page pf-work">
        <section className="pf-hero pf-work-hero pf-work-hero-orbit" data-portfolio-theme="dark" aria-labelledby="pf-work-title">
          <div className="pf-hero-copy">
            <h1 id="pf-work-title" className="pf-title"><em>Projetos</em> <span>em contexto</span></h1>
            <p className="pf-lead">{demo ? 'Experimente o site ou assista à demonstração na página do projeto.' : 'Escolha uma capa ou percorra os ' + projects.length + ' projetos na galeria 3D.'}</p>
            <nav className="edy-filter" aria-label="Filtrar projetos">
              <Link prefetch={false} href="/work" aria-current={!demo ? 'page' : undefined}>Todos <span>{projects.length}</span></Link>
              <Link prefetch={false} href="/work?filtro=demo" aria-current={demo ? 'page' : undefined}>Com demonstração <span>{withDemo.length}</span></Link>
            </nav>
            <div className="edy-launch-row">
              <GalleryLaunch/>
              <a className="edy-list" href="#destaques"><List aria-hidden="true" size={21}/>Ver lista</a>
              <ProjectSearch demo={demo} entries={visible.map(({slug, title, subtitle, keywords, stack}) => ({
                slug, title, subtitle, terms: [...keywords, ...stack].join(' · '),
              }))} />
            </div>
          </div>
          <ProjectOrbit projects={orbitProjects} />
        </section>

        <nav className="pf-internal-nav" aria-label="Ir para uma área dos projetos">
          <a href="#destaques">Destaques</a>
          <a href="#pesquisa">Segurança e operação</a>
          <a href="#trabalhos-reais">Projetos de clientes</a>
          <a href={absoluteSiteUrl('/demonstracoes/') ?? '/demonstracoes/'}>Simuladores</a>
          <GalleryLaunch compact/>
        </nav>

        <ProjectPreviewProvider>
          {sections.map(({ id, title, intro, items }, sectionIndex) => (
            <section id={id} className="pf-section pf-section-dark pf-work-section" key={id} aria-labelledby={`pf-${id}-title`}>
              <div className="pf-section-intro">
                <h2 id={`pf-${id}-title`} className="pf-heading">{title}</h2>
                <p>{intro}</p>
              </div>
              <div className="project-grid pf-project-grid">
                {items.filter(p => visible.includes(p)).map((project, index) => (
                  <WorkCard key={project.slug} project={project} index={index + sectionIndex * 3} />
                ))}
              </div>
            </section>
          ))}
        </ProjectPreviewProvider>

        <ProjectExplorer projects={gallery} covers={galleryCovers} />
      </main>
    </SiteFrame>
  );
}
