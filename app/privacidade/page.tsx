import type { Metadata } from 'next';
import { SiteFrame } from '@/components/SiteFrame';
import { site } from '@/data/site';
import { pageSocialMetadata } from '@/lib/seo';
import './privacy.css';

const title = 'Privacidade e cookies';
const description = 'Saiba o que o portfólio guarda no navegador e como entrar em contato sobre seus dados.';

export const metadata: Metadata = {
  title,
  description,
  ...pageSocialMetadata('/privacidade', title, description),
};

export default function PrivacyPage() {
  return (
    <SiteFrame>
      <main className="pf-page pf-privacy">
        <section className="pf-hero pf-privacy-hero" data-portfolio-theme="dark" aria-labelledby="pf-privacy-title">
          <div className="pf-hero-copy">
            <h1 id="pf-privacy-title" className="pf-title"><em>Privacidade</em> e cookies</h1>
            <p className="pf-lead">Como o portfólio de {site.name} usa informações do seu navegador.</p>
          </div>
        </section>

        <div className="pf-section pf-section-paper pf-privacy-content">
          <section aria-labelledby="pf-privacy-storage">
            <h2 id="pf-privacy-storage">O que fica no navegador</h2>
            <p>O portfólio não usa cookies de publicidade, pixels de rastreamento nem ferramentas de análise de audiência inseridas nas páginas. Para a navegação, usa dois registros temporários na sessão da aba.</p>
            <dl>
              <div>
                <dt>Posição na navegação</dt>
                <dd>Indica ao site se deve abrir uma página no topo ou em uma seção específica. O registro é removido depois da navegação.</dd>
              </div>
              <div>
                <dt>Animação de abertura</dt>
                <dd>Indica se a apresentação inicial já foi reproduzida. Fica no navegador durante a sessão da aba.</dd>
              </div>
            </dl>
            <p>Você pode limpar o armazenamento da sessão nas configurações do navegador. A animação de abertura pode voltar a aparecer.</p>
          </section>

          <section aria-labelledby="pf-privacy-host">
            <h2 id="pf-privacy-host">Hospedagem e links externos</h2>
            <p>A Cloudflare recebe dados técnicos da conexão, como o endereço IP e informações da requisição, para entregar as páginas e proteger o site. Vídeos, imagens e fontes do portfólio são servidos pelo próprio site.</p>
            <p>Ao abrir um projeto ou perfil externo, você passa a usar o site de destino. Consulte a política desse serviço para conhecer suas práticas.</p>
          </section>

          <section aria-labelledby="pf-privacy-contact">
            <h2 id="pf-privacy-contact">Contato sobre seus dados</h2>
            <p>A página de contato prepara uma mensagem no seu aplicativo de e-mail. Caso você envie a mensagem, os dados fornecidos serão usados para responder à sua solicitação.</p>
            <p>Para dúvidas sobre privacidade ou para exercer seus direitos, escreva para <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
          </section>
        </div>
      </main>
    </SiteFrame>
  );
}
