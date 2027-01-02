import { DrawText, Pointer } from './LiveBuild';
import Link from 'next/link';
import { NextChapter } from '@/components/NextChapter';
import { site } from '@/data/site';
import './preview-home-end.css';

export function PortfolioHomeEnd() {
  return (
    <div className="eg-home-end" data-build="end">
      <Pointer name="Edy" side="left" />
      <NextChapter
        eyebrow="Próximo capítulo"
        title={<DrawText agent="Edy">Sobre</DrawText>}
        subtitle="Conheça Edmilson Gomes."
        href="/about"
      />
      <footer className="eg-home-footer">
        <p className="eg-home-footer-name">Edy Gomes</p>
        <nav aria-label="Páginas do portfólio">
          <ul>
            {site.navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} prefetch={false}>{label}</Link>
              </li>
            ))}
            <li><Link href="/privacidade" prefetch={false}>Privacidade e cookies</Link></li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}
