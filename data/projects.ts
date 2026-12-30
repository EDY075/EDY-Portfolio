import { recentProjects } from './recent-projects';
import { decemberProjects } from './portfolio-2026';
import type { CaseIdentitySlug } from './case-identity';

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  fit?: 'cover' | 'contain';
};

export type CaseSlide = {
  image: ProjectImage;
  title: string;
  caption: string;
};

export type CaseDemo = {
  title: string;
  description: string;
  src: string;
  poster: string;
  captions: string;
  music?: { title: string; artist: string; licenseHref: string };
};

export type Project = {
  slug: CaseIdentitySlug;
  title: string;
  displayTitle: string;
  subtitle: string;
  summary: string;
  noIndex?: boolean;
  origin?: string;
  coverNote?: string;
  status: string;
  keywords: string[];
  features: string[];
  stack: string[];
  problem: string;
  solution: string;
  outcome: string;
  links: { label: string; href: string }[];
  image: ProjectImage;
  previewVideo?: string;
  caseImage?: ProjectImage;
  caseImageTitle?: string;
  caseImageContext?: string;
  caseGallery?: CaseSlide[];
  heroImage?: ProjectImage;
  comparison?: {
    initialSplit: number;
    label: string;
    left: { name: string; image: ProjectImage };
    right: { name: string; image: ProjectImage };
  };
  demo?: CaseDemo;
  extraDemos?: (CaseDemo & { id: string })[];
};

export const crmProject: Project = {
  previewVideo: '/media/project-previews/edy-crm.mp4?v=2',
  slug: 'edy-crm', title: 'EDY CRM', displayTitle: 'CRM',
  origin: 'O CRM parte do trabalho de pesquisar uma empresa e transformar as informações em uma proposta visual. A base ProspectOS foi adaptada para manter briefs, materiais, escolhas e versões no mesmo fluxo, com a atribuição MIT preservada. O case público demonstra essa jornada com empresas fictícias.',
  subtitle: 'Da pesquisa de uma empresa à prévia versionada.',
  summary: 'Ambiente de trabalho local para organizar empresas, fontes e materiais, revisar briefs, compor propostas visuais e construir prévias versionadas. Desenvolvido por EDY GOMES a partir do ProspectOS, com atribuição MIT preservada. O case público inclui código executável e demonstração isolada com dados fictícios.',
  status: 'Código público e demonstração local com dados fictícios.',
  keywords: ['Prospecção', 'Composição visual', 'Prévias locais'],
  features: ['Empresas, contatos, funil e tarefas no workspace', 'Briefs adaptativos com histórico de versões', 'Estúdio visual e montagem por seção', 'Prévia local com criação e refinamento por texto', 'Voz e Codex como integrações opcionais configuráveis', 'Exportação ZIP com caminhos portáteis'],
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Flask', 'SQLite', 'Codex app-server (opcional)'],
  problem: 'Pesquisa, decisões visuais, materiais e versões de uma proposta precisam manter o contexto entre etapas, sem confundir uma composição escolhida com uma página pronta.',
  solution: 'O CRM reúne revisão de brief, seleção de materiais, composição por seção, fila persistente e prévias vinculadas à empresa e à versão. Estados explícitos distinguem composição, execução e página disponível.',
  outcome: 'Código e demonstração públicos para execução local. O exemplo constrói prévias determinísticas com empresas fictícias; Codex, modelos de voz e provedores externos dependem de configuração e acesso próprios. A aplicação não publica páginas nem envia prospecção automaticamente.',
  links: [{ label: 'Ver código e demonstração', href: 'https://github.com/EDY075/EDY-CRM' }],
  image: { src: '/images/projects/covers/edy-crm-1600.webp', alt: 'Capa do EDY CRM com captura real do dashboard e dados de demonstração fictícios', width: 1600, height: 1000 },
  caseImage: { src: '/images/projects/cases/edy-crm-dashboard.webp', alt: 'Dashboard real do EDY CRM com empresas e oportunidades fictícias', width: 1295, height: 863, fit: 'contain' },
  caseImageTitle: 'Visão do trabalho',
  caseImageContext: 'Captura do aplicativo local com dados fictícios do case público. Indicadores descrevem a demonstração, sem estimar vendas ou resultados comerciais.',
  caseGallery: [
    { title: 'Composição por seção', caption: 'Montagem real de uma proposta na demonstração pública. A composição guarda escolhas por seção, separadas da execução da prévia e da aprovação para publicar.', image: { src: '/images/projects/cases/edy-crm-montagem.webp', alt: 'Estúdio de montagem por seção do EDY CRM com materiais fictícios', width: 1574, height: 1762, fit: 'contain' } },
    { title: 'Prévia versionada', caption: 'Prévia real do modelo de demonstração Casa Aurora. Mostra a passagem da proposta para um HTML local associado à versão; este exemplo é determinístico e não comprova geração por um modelo externo.', image: { src: '/images/projects/cases/crm-preview-20261006.webp', alt: 'Prévia HTML local do exemplo fictício Casa Aurora no EDY CRM', width: 1732, height: 809, fit: 'contain' } },
    { title: 'Materiais e escolhas', caption: 'Galeria real da demonstração. Reúne materiais visuais para seleção e composição, mantendo o contexto da proposta em vez de espalhar arquivos entre etapas.', image: { src: '/images/projects/cases/crm-gallery-20261006.webp', alt: 'Galeria de materiais da demonstração pública do EDY CRM', width: 1574, height: 1973, fit: 'contain' } },
  ],
};

const operationalProjects: Project[] = [
  {
    slug: 'edy-enterprise', title: 'EDY Enterprise', displayTitle: 'Enterprise',
    subtitle: 'Uma fatura de 100 unidades. Uma entrega de 95.',
    summary: 'ERP de distribuição que conecta compras, conferência física, estoque e financeiro. Na demonstração, você assume cada perfil e decide como tratar uma entrega parcial.',
    origin: 'Escolhi o pedido PC-1048 como fio condutor. A diferença de cinco mouses entre a nota e a entrega afeta tanto o saldo do depósito quanto o valor que o financeiro pode liberar.',
    status: 'Demonstração interativa',
    keywords: ['ERP', 'Gestão empresarial', 'Estoque', 'Financeiro'],
    features: ['Conferência e aprovação de entregas parciais', 'Conciliação entre pedido, nota e estoque', 'Pedidos de venda e recebimentos parciais', 'Orçamento por centro de custo e relatórios em PDF e Excel'],
    stack: ['TypeScript', 'React', 'PostgreSQL', 'Fastify', 'Docker', 'Playwright'],
    problem: 'Um fornecedor faturou 100 unidades a R$ 79,90. Se apenas 95 chegaram, como registrar a entrada sem liberar o valor inteiro da fatura?',
    solution: 'Separei a conferência, o aceite e a liberação financeira. O gestor aprova a quantidade recebida e o sistema compara o acumulado com a nota. A cada ação, a versão de servidor registra o perfil responsável e a filial.',
    outcome: 'No cenário de teste, o estoque recebe 95 unidades e a fatura de R$ 7.990,00 permanece bloqueada. Após a entrega das cinco restantes, o título fica disponível para liberação. A versão pública usa dados fictícios isolados na aba. Os conectores Protheus e Fluig aguardam homologação externa.',
    links: [
      { label: 'Testar o ERP', href: 'https://edy075.github.io/EDY-Enterprise/' },
      { label: 'Ver código no GitHub', href: 'https://github.com/EDY075/EDY-Enterprise' },
    ],
    image: { src: '/media/edy-enterprise/dashboard.webp', alt: 'Visão executiva com vendas, movimento de caixa e orçamento mensal', width: 1440, height: 900 },
    demo: {
      title: 'O pedido PC-1048 no EDY Enterprise',
      description: 'Acompanhe o aceite de 95 unidades, o bloqueio da fatura e a conciliação após a entrega complementar.',
      src: '/media/edy-enterprise/demo.mp4', poster: '/media/edy-enterprise/poster.webp', captions: '/media/edy-enterprise/demo-ptbr.vtt',
      music: { title: 'Business Moves Vol. 10, trecho editado', artist: 'Sascha Ende', licenseHref: 'https://creativecommons.org/licenses/by/4.0/' },
    },
    caseGallery: [
      { title: 'Entrada por XML', caption: 'O financeiro compara os itens do XML com a compra PC-1048 antes de registrar a fatura.', image: { src: '/media/edy-enterprise/xml.webp', alt: 'Conferência da nota fictícia de 100 mouses', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Pedidos de venda', caption: 'O faturamento baixa o estoque e gera um saldo que pode ser recebido em parcelas.', image: { src: '/media/edy-enterprise/sales.webp', alt: 'Tabela de pedidos de venda e saldos em aberto', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Orçamento por centro', caption: 'Cada área acompanha o limite mensal e o valor disponível para novos lançamentos.', image: { src: '/media/edy-enterprise/budgets.webp', alt: 'Orçamentos de logística, comercial e tecnologia', width: 1440, height: 900, fit: 'contain' } },
    ],
  },
{
    slug: 'edy-closet', title: 'EDY CLOSET 2.0', displayTitle: 'CLOSET',
    subtitle: 'Provador digital da coleção Código Sombrio III.',
    summary: 'Um provador de streetwear para combinar jaquetas, moletons e camisetas com calças e tênis. A Jaqueta Corvo de Aço abre a coleção. O giro revela a estampa das costas e o zoom aproxima os traços que mudam de contraste conforme a cor do tecido.',
    origin: 'O projeto começou como uma arara digital. Em Código Sombrio III, a mesma ideia virou um provador de corpo inteiro, com espaço para explorar o caimento, montar conjuntos e compartilhar uma combinação.',
    status: 'Provador interativo publicado. A sacola tem caráter demonstrativo.',
    keywords: ['Streetwear', 'Provador digital', 'Design de interação'],
    features: [
      '27 peças de cima, 27 calças e 27 pares de tênis',
      'Seis cores nas partes de cima e quatro variações nos complementos',
      'Frente, costas e dois perfis com zoom por região',
      'Doze sugestões de look editáveis',
      'Links que preservam a combinação escolhida',
      'Favoritos, sugestão de tamanho e sacola demonstrativa',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas 2D', 'SVG', 'Service Worker', 'Cloudflare Workers'],
    problem: 'A estampa, o caimento e o encaixe das peças mudam conforme a cor e o ângulo. A interface precisava manter essas escolhas juntas enquanto a pessoa experimentava o look.',
    solution: 'O provador compõe blusa, calça e tênis em camadas. As peças são alinhadas nas quatro vistas e a renderização adapta a tinta ao tecido. O link compartilhável guarda as escolhas e abre o look no mesmo ângulo.',
    outcome: 'A coleção pode ser explorada no navegador em computador ou celular. A experiência inclui filtros, zoom, montagem de looks e uma sacola demonstrativa.',
    links: [
      { label: 'Abrir o provador', href: 'https://edy-closet-360.edy-scanurl-family-worker.workers.dev/' },
      { label: 'Experimentar o Corvo de Aço', href: 'https://edy-closet-360.edy-scanurl-family-worker.workers.dev/?peca=1&cor=offwhite&lado=costas&look=1-8&giro=6&aba=pecas&zoom=1' },
    ],
    image: { src: '/images/projects/covers/edy-closet-2-1600.webp', alt: 'Jaqueta Corvo de Aço em off-white, de costas, no provador Código Sombrio III', width: 1600, height: 1000 },
    previewVideo: '/media/project-previews/edy-closet-2.mp4',
    comparison: {
      initialSplit: 50,
      label: 'Comparar duas cores da Jaqueta Corvo de Aço',
      left: { name: 'Preto e carmim', image: { src: '/images/projects/cases/edy-closet-2-corvo-original.webp', alt: 'Corvo de Aço de costas em preto e carmim, com traços claros', width: 1440, height: 900 } },
      right: { name: 'Off-white', image: { src: '/images/projects/cases/edy-closet-2-corvo-offwhite.webp', alt: 'Corvo de Aço de costas em off-white, com a estampa em grafite', width: 1440, height: 900 } },
    },
    demo: {
      title: 'Demonstração do provador EDY CLOSET 2.0',
      description: 'Gravação do provador em computador e celular. Veja a peça girar, acompanhe a troca de cor e explore como a blusa, a calça e o tênis formam um look.',
      src: '/media/edy-closet/demo.mp4',
      poster: '/media/edy-closet/poster.webp',
      captions: '/media/edy-closet/demo-ptbr.vtt',
    },
    caseImage: { src: '/images/projects/cases/edy-closet-2-vitrine.webp', alt: 'Tela inicial da coleção Código Sombrio III com filtros e a Jaqueta Corvo de Aço', width: 1440, height: 900, fit: 'contain' },
    caseImageTitle: 'Código Sombrio III',
    caseImageContext: 'A vitrine abre na Jaqueta Corvo de Aço. O catálogo permite alternar entre jaquetas, moletons e camisetas.',
    caseGallery: [
      { title: 'Montar look', caption: 'As sugestões de conjunto já combinam três peças. Cada item pode ser trocado separadamente.', image: { src: '/images/projects/cases/edy-closet-2-outfits.webp', alt: 'Montar look com o corpo inteiro e as opções de conjunto na lateral', width: 1440, height: 900, fit: 'contain' } },
      { title: 'O corvo em off-white', caption: 'A tinta em grafite separa as penas do tecido claro e mantém os detalhes em vermelho.', image: { src: '/images/projects/cases/edy-closet-2-estampa.webp', alt: 'Zoom na estampa do Corvo de Aço em off-white', width: 1440, height: 900, fit: 'contain' } },
      { title: 'A coleção em quatro vistas', caption: 'O giro permite comparar frente, costas e perfis da mesma peça sem sair do provador.', image: { src: '/images/projects/cases/edy-closet-2-giro.webp', alt: 'Jaqueta Corvo de Aço de perfil, com o controle das quatro vistas', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Provador no celular', caption: 'O look continua aberto enquanto a pessoa gira a peça, escolhe uma cor e aproxima a estampa.', image: { src: '/images/projects/cases/edy-closet-2-celular.webp', alt: 'Corvo de Aço off-white no provador em tela de celular', width: 390, height: 844, fit: 'contain' } },
    ],
  },
  {
    previewVideo: '/media/project-previews/zarah.mp4?v=2',
    slug: 'zarah', title: 'ZARAH', displayTitle: 'ZARAH',
    subtitle: 'Uma assistente para Windows que ouve em português e entrega arquivos na conversa.',
    summary: '“Transforme essa planilha em PDF.” Na ZARAH, o pedido e o arquivo pronto ficam na mesma conversa. Dá para ditar a próxima tarefa, compartilhar uma janela para pedir ajuda e retomar o projeto com outro perfil de IA.',
    origin: 'A personalidade da assistente veio da Zara, minha gata. Até a saudação “Oi, pai Ed” nasceu dessa relação. O avatar em 3D divide a tela com uma esfera de partículas que reage à fala.',
    status: 'Windows 10 e 11 · Apresentação interativa',
    keywords: ['Voz e visão', 'Inteligência artificial'],
    features: ['Ditado em português brasileiro e conversa por voz', 'Esfera de partículas e avatar da Zara em 3D', 'Leitura de uma janela escolhida pelo usuário', 'Criação de planilhas e conversão para PDF', 'Histórico local e troca de perfil de IA no mesmo projeto'],
    stack: ['C#', 'WebGL 2', 'JavaScript', '.NET Framework', 'Node.js', 'IndexedDB'],
    problem: 'Uma tarefa que começa por voz pode depender de uma janela aberta, de uma planilha e de uma conversa anterior. Como manter esse contexto ao mudar de ferramenta?',
    solution: 'O projeto reúne anexos e conversas no dispositivo. A pessoa escolhe a janela que deseja compartilhar, revisa a ação proposta e recebe os arquivos no próprio chat.',
    outcome: 'A apresentação mostra o aplicativo para Windows com dados de demonstração. O código e o instalador são privados. Recursos de IA dependem do provedor configurado.',
    links: [],
    image: { src: '/images/projects/covers/zarah-1120.webp', alt: 'Esfera violeta de partículas da ZARAH em fundo escuro', width: 1120, height: 700 },
    comparison: {
      initialSplit: 24,
      label: 'Comparar os modos visuais da ZARAH',
      left: { name: 'Esfera', image: { src: '/images/projects/covers/zarah-1120.webp', alt: 'Esfera de partículas em modo ampliado', width: 1120, height: 700 } },
      right: { name: 'Zara 3D', image: { src: '/images/projects/cases/zarah-avatar.webp', alt: 'Avatar da gata Zara dentro do círculo violeta', width: 1056, height: 660 } },
    },
    caseImage: { src: '/images/projects/cases/zarah-conversa.webp', alt: 'Tela inicial da ZARAH com a saudação Oi, pai Ed', width: 1366, height: 768 },
    caseImageTitle: 'Uma voz familiar',
    caseImageContext: 'O campo de conversa reúne texto, voz e anexos. Acima dele, a esfera pulsa em repouso e reage à fala.',
    caseGallery: [
      { title: 'Da planilha ao PDF', caption: 'Depois de criar a planilha, basta pedir a conversão. O PDF de despesas aparece na conversa, pronto para abrir ou salvar.', image: { src: '/images/projects/cases/zarah-pdf.webp', alt: 'Pedido de conversão da planilha e resposta com o arquivo Despesas mensais.pdf', width: 950, height: 640 } },
      { title: 'Chamar pelo nome', caption: 'A escuta por nome tem duração definida pelo usuário. A tela mostra quando o microfone está ativo e como interromper a escuta.', image: { src: '/images/projects/cases/zarah-voz.webp', alt: 'Configuração do reconhecimento de voz em português por tempo limitado', width: 1137, height: 738 } },
      { title: 'A Zara que inspirou o projeto', caption: 'A foto da Zara na apresentação original da assistente. A gata também ganhou uma versão em 3D no modo ampliado.', image: { src: '/images/projects/cases/zarah-origem.webp', alt: 'Capa da ZARAH com a fotografia da gata Zara', width: 1600, height: 576 } },
    ],
  },
  {
    slug: 'colmeia-office', title: 'Colmeia Office', displayTitle: 'Colmeia Office',
    origin: 'O projeto nasceu para reunir equipes de agentes de IA em um escritório visual, com papéis definidos, revisão das entregas e acompanhamento dos gastos de modelos.',
    subtitle: 'Escritório 3D para acompanhar equipes, aprovações e custos de agentes de IA.',
    summary: 'Na Colmeia Office, cada equipe ocupa um grupo na constelação 3D. É possível aproximar o mapa para identificar os agentes, abrir o painel de tarefas e acompanhar a revisão de uma entrega. A demonstração pública roda no navegador com agentes e tarefas fictícios.',
    status: 'Projeto autoral com código público e demonstração interativa.',
    keywords: ['Orquestração de agentes', 'Experiência web 3D', 'FinOps'],
    features: [
      'Constelação 3D com equipes, conexões e níveis de zoom que revelam nomes e estados',
      'Cadeia de aprovação com execução, revisão, validação técnica e aprovação final',
      'Caixa de entregas aprovadas com exportação em Markdown',
      'Política de seleção de modelos, limite diário de gastos e modo de economia',
      'Playbooks editáveis para tarefas recorrentes e interface instalável como PWA',
    ],
    stack: ['TypeScript', 'JavaScript', 'Three.js', 'WebSocket', 'Cloudflare Workers', 'Durable Objects', 'SQLite'],
    problem: 'Quando várias equipes de agentes trabalham em paralelo, fica difícil identificar quem cuida de cada tarefa, o que falta revisar e quanto a operação está consumindo.',
    solution: 'A constelação organiza equipes e responsáveis. O painel mostra as etapas de aprovação e o controle de custos. Na instância operacional, um Durable Object guarda o estado em SQLite e sincroniza as mudanças por WebSocket.',
    outcome: 'Na demonstração pública, o visitante pode navegar pela constelação, acompanhar uma revisão fictícia e abrir uma entrega de exemplo. A experiência roda no navegador com dados fictícios e dispensa cadastro.',
    links: [
      { label: 'Abrir demonstração interativa', href: 'https://openbot-colmeia.edy-scanurl-family-worker.workers.dev/?demo=1' },
      { label: 'Ver código no GitHub', href: 'https://github.com/EDY075/openbot-colmeia' },
      { label: 'Ver release v1.1.0', href: 'https://github.com/EDY075/openbot-colmeia/releases/tag/v1.1.0' },
    ],
    image: { src: '/images/projects/covers/colmeia-office-1024.webp', alt: 'Mapa 3D da Colmeia Office com equipes fictícias conectadas ao orquestrador', width: 1024, height: 640 },
    caseImage: { src: '/images/projects/cases/colmeia-office-focus.webp', alt: 'Zoom no mapa 3D mostrando os quatro agentes fictícios da equipe Dev', width: 1015, height: 922, fit: 'contain' },
    caseImageTitle: 'Foco em uma equipe',
    caseImageContext: 'Aproximar o mapa revela o nome, a posição e o estado de cada agente da equipe fictícia.',
    caseGallery: [
      { title: 'Aprovação e FinOps', caption: 'O painel de tarefas mostra as etapas de revisão e a política FinOps selecionada. A captura usa tarefas e entregas da demonstração.', image: { src: '/images/projects/cases/colmeia-office-finops.webp', alt: 'Painel da Colmeia com cadeia de aprovação, política FinOps e uma entrega fictícia aprovada', width: 1015, height: 922, fit: 'contain' } },
    ],
  },
  {
    previewVideo: '/media/project-previews/edy-energy.mp4?v=2',
    slug: 'edy-energy', title: 'EDY Energy', displayTitle: 'Energy',
    origin: 'O projeto partiu da ideia de usar uma lata como fio condutor de uma vitrine para uma marca conceito de energético. Cada sabor recebeu uma combinação própria de rótulo, cor e partículas, aplicada também às transições do site.',
    subtitle: 'Loja 3D e operação demonstrativa para uma marca conceito de energético.',
    summary: 'Explore seis sabores em 3D, monte um pack e acompanhe o pedido no painel. A demonstração conecta a vitrine ao estoque e permite testar o preparo, o envio simulado, o cancelamento e o lançamento de novos sabores.',
    status: 'Projeto autoral com loja e painel de demonstração.',
    keywords: ['Experiência web 3D', 'Comércio eletrônico', 'Operação de loja'],
    features: [
      'Três animações de abertura com opção de pular',
      'Carrossel de seis sabores com controle por arraste, toque ou teclado',
      'Lata 3D que muda de posição, escala e rotação durante a rolagem',
      'Montador de pack com até seis latas e total atualizado durante a seleção',
      'Checkout simulado com confirmação de pedido e baixa de estoque',
      'Painel de pedidos com preparo, envio simulado e cancelamento com devolução ao estoque',
      'Reposição de estoque e lançamento de novos sabores com status Em breve',
      'Controle de som e suporte à preferência por movimento reduzido',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'WebGL', 'Canvas 2D', 'Web Audio API', 'Cloudflare Workers', 'Durable Objects', 'SQLite'],
    problem: 'Dar personalidade a cada sabor e conectar a descoberta dos produtos à compra e ao controle de estoque.',
    solution: 'Uma cena WebGL compartilhada acompanha a lata do carrossel ao montador de pack. A loja e o painel consultam a mesma sessão demonstrativa, e o Worker registra o pedido e atualiza o estoque em uma única operação.',
    outcome: 'O visitante pode simular a compra, abrir o pedido no painel, avançar o preparo ou cancelar e conferir a devolução das latas ao estoque. A demonstração usa pagamentos e envios simulados, com pedidos e estoque isolados por sessão.',
    links: [
      { label: 'Abrir loja 3D', href: 'https://edy-energy.edy-scanurl-family-worker.workers.dev/' },
      { label: 'Abrir painel de operação', href: 'https://edy-energy.edy-scanurl-family-worker.workers.dev/operacao' },
      { label: 'Ver código no GitHub', href: 'https://github.com/EDY075/edy-energy' },
    ],
    image: { src: '/images/projects/covers/edy-energy-1600.webp', alt: 'Carrossel 3D do EDY Energy com a lata Original Nitro em destaque sobre fundo verde', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/cases/edy-energy-flavors.webp', alt: 'Carrossel 3D com a lata Ultra Rosa em destaque sobre fundo rosa', width: 1400, height: 875, fit: 'contain' },
    caseImageTitle: 'Carrossel de sabores',
    caseImageContext: 'A cor, o rótulo e os elementos do fundo mudam junto com a lata em destaque.',
    caseGallery: [
      { title: 'Montador de pack', caption: 'A vitrine permite combinar até seis latas e atualizar o total exibido na compra demonstrativa.', image: { src: '/images/projects/cases/edy-energy-pack.webp', alt: 'Montador de pack com seis latas selecionadas e o total da compra simulada', width: 1400, height: 875, fit: 'contain' } },
      { title: 'Operação da loja', caption: 'Captura real do painel com dois pedidos de demonstração. O estoque acompanha compras, reposições e cancelamentos, e novos sabores podem ser anunciados como Em breve.', image: { src: '/images/projects/cases/edy-energy-operations.webp', alt: 'Painel do EDY Energy com dois pedidos de demonstração, um deles em preparo, e o estoque dos seis sabores', width: 1294, height: 993, fit: 'contain' } },
    ],
  },
  {
    previewVideo: '/media/project-previews/andrea-tur.mp4?v=2',
    slug: 'andrea-tur', title: 'Andréa Tur', displayTitle: 'Andréa Tur',
    origin: 'O ponto de partida foi organizar viagens e destinos em um site que a responsável pudesse manter atualizado. A apresentação pública conecta descoberta, informações e contato; a confirmação de uma reserva continua sendo feita diretamente com Andréa.',
    subtitle: 'Viagens e destinos em uma experiência editorial.',
    summary: 'Site responsivo de turismo com viagens, agenda, destinos, galeria e perguntas frequentes. O conteúdo é gerenciado por um painel privado; reservas são combinadas e confirmadas com Andréa pelo WhatsApp.',
    status: 'Site de turismo desenvolvido para cliente.',
    keywords: ['Turismo', 'Site de cliente', 'Design editorial'],
    features: ['Viagens e agenda públicas', 'Páginas de destinos e detalhes', 'Galeria e perguntas frequentes', 'Contato para reserva pelo WhatsApp'],
    stack: ['Next.js', 'TypeScript', 'Vinext', 'Vite', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers'],
    problem: 'As informações de viagens precisavam ser fáceis de explorar e atualizar, com um caminho claro para falar com a responsável.',
    solution: 'O site organiza a descoberta de viagens e destinos em páginas responsivas, enquanto um painel privado mantém o conteúdo público atualizado.',
    outcome: 'A experiência está implementada para a cliente. A reserva é combinada e confirmada diretamente com Andréa.',
    links: [{ label: 'Endereço do site', href: 'https://andrea-tur.edy-scanurl-family-worker.workers.dev/' }],
    image: { src: '/images/projects/covers/andrea-tur-1600.webp', alt: 'Capa editorial com captura real da página inicial do site Andréa Tur', width: 1600, height: 1000, position: 'center' },
    caseImage: { src: '/images/projects/covers/andrea-tur-site.webp', alt: 'Captura da página inicial do site Andréa Tur, com sua identidade visual de viagens', width: 1440, height: 480, fit: 'contain' },
    caseImageTitle: 'Página inicial',
    caseImageContext: 'Página inicial da experiência de viagens, em captura do projeto.',
    caseGallery: [{ title: 'Destinos', caption: 'Página de destinos em captura de verificação do site. A agenda e a disponibilidade devem ser consultadas com Andréa.', image: { src: '/images/projects/cases/andrea-destinos.webp', alt: 'Página de destinos do site Andréa Tur', width: 1440, height: 900, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-scanurl-family.mp4?v=2',
    slug: 'edy-scanurl-family', title: 'EDY ScanURL Family', displayTitle: 'ScanURL Family',
    origin: 'A proposta parte da dificuldade de interpretar sinais técnicos antes de comprar em uma loja online. O projeto traduz verificações públicas em motivos, cobertura e recomendações compreensíveis, sem transformar uma análise em promessa de segurança.',
    subtitle: 'Sinais públicos para avaliar um link antes de comprar.',
    summary: 'Aplicação defensiva em português: analisa sinais públicos de uma loja e apresenta conclusão, motivos, recomendações e cobertura da verificação. Uma análise reduz riscos, mas não garante a segurança da compra.',
    status: 'Versão web/PWA publicada. Falta concluir a verificação em um dispositivo Android.',
    keywords: ['Segurança web', 'Web/PWA', 'Análise de URLs'],
    features: ['Conclusão em linguagem simples', 'Risco separado da cobertura da análise', 'Motivos e fontes explicados', 'Histórico opcional no dispositivo'],
    stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Pages', 'Cloudflare Workers'],
    problem: 'Sinais técnicos de risco são difíceis de interpretar antes de uma compra online.',
    solution: 'A interface separa sinais positivos, alertas, riscos e verificações sem dados suficientes, sem tratar ausência de informação como prova de risco.',
    outcome: 'A versão web pode ser acessada publicamente. Falta concluir a verificação do aplicativo Android em um dispositivo físico.',
    links: [
      { label: 'Acessar versão web', href: 'https://edy-scanurl-family.pages.dev/' },
      { label: 'Ver código', href: 'https://github.com/EDY075/edy-scanurl-family' },
    ],
    image: { src: '/images/projects/covers/edy-scanurl-family-1600.webp', alt: 'Capa editorial com a interface pública do EDY ScanURL Family', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/scanurl-result.jpg', alt: 'Resultado do EDY ScanURL Family com sinais encontrados, cobertura e recomendação', width: 1905, height: 946, fit: 'contain' },
    caseImageTitle: 'Resultado da análise',
    caseImageContext: 'Resultado de análise: sinais, cobertura e recomendação são apresentados separadamente.',
    caseGallery: [{ title: 'Versão web publicada', caption: 'Captura recente da página pública. A análise orienta a decisão, sem prometer segurança absoluta.', image: { src: '/images/projects/cases/scanurl-public.webp', alt: 'Página pública atual do EDY ScanURL Family', width: 1440, height: 900, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-helpdesk.mp4?v=2',
    slug: 'edy-helpdesk', title: 'EDY HelpDesk', displayTitle: 'HelpDesk',
    origin: 'O projeto reúne necessidades recorrentes de suporte: chamados, histórico, SLA, ativos e conhecimento. A demonstração local organiza esses elementos em um fluxo operacional comum, com registros sintéticos para apresentar o trabalho sem expor um ambiente de atendimento real.',
    subtitle: 'Service Desk local para chamados, SLA e ativos.',
    summary: 'Aplicação local para gestão de chamados, SLA, ativos e suporte a endpoints Windows. A demonstração de portfólio usa dados sintéticos e é iniciada no computador do usuário; não há demo hospedada.',
    status: 'Release pública v1.0.1; demonstração local.',
    keywords: ['Suporte de TI', 'Service Desk', 'Aplicação local'],
    features: ['Ciclo de vida e histórico de chamados', 'SLA e inventário de ativos', 'Diagnósticos no Windows em modo somente leitura', 'Base de conhecimento versionada'],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Prisma', 'SQLite'],
    problem: 'Chamados, ativos e contexto de atendimento exigem um histórico operacional comum.',
    solution: 'O HelpDesk reúne fluxos de atendimento, SLA, inventário, diagnósticos controlados e documentação em uma aplicação local.',
    outcome: 'Código e release v1.0.1 estão públicos; a demonstração pode ser iniciada localmente com dados sintéticos.',
    links: [{ label: 'Ver repositório e instalação', href: 'https://github.com/EDY075/EDY-HelpDesk' }],
    image: { src: '/images/projects/covers/edy-helpdesk-1600.webp', alt: 'Capa editorial do EDY HelpDesk com captura da área de atendimento', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/helpdesk-ticket-workspace.png', alt: 'Área completa de atendimento do EDY HelpDesk com dados sintéticos', width: 1425, height: 891, fit: 'contain' },
    caseImageTitle: 'Área de atendimento',
    caseImageContext: 'Área de atendimento da demonstração local, com chamados e dados sintéticos.',
    caseGallery: [{ title: 'Base de conhecimento', caption: 'Vista da base de conhecimento da demonstração local; os registros exibidos são sintéticos.', image: { src: '/images/projects/cases/helpdesk-knowledge.webp', alt: 'Base de conhecimento do EDY HelpDesk com dados de demonstração', width: 1425, height: 891, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-shield.mp4?v=2',
    slug: 'edy-shield', title: 'EDY Shield', displayTitle: 'Shield',
    origin: 'A proposta parte da necessidade de acompanhar a integridade de arquivos e reunir evidências locais de alteração. O Shield organiza essa verificação em um endpoint e documenta uma integração opcional com o SIEM, sem exigir uma plataforma hospedada.',
    subtitle: 'Integridade de arquivos e investigação local de alertas.',
    summary: 'Ferramenta defensiva local em Python para estabelecer baselines, detectar alterações em arquivos, analisar hashes e investigar alertas. A entrega de eventos ao EDY SIEM é opcional e mantém uma fila local durável.',
    status: 'Release pública v2.3.0; execução local.',
    keywords: ['Endpoint', 'Integridade', 'Blue Team'],
    features: ['Monitoramento de integridade de arquivos', 'Comparação de hashes e evidências', 'Triagem de alertas', 'Envio opcional ao EDY SIEM'],
    stack: ['Python', 'SQLite', 'HTML/CSS/JavaScript', 'REST API'],
    problem: 'Mudanças em arquivos críticos precisam de contexto e evidências para serem avaliadas sem depender de um serviço externo.',
    solution: 'O Shield mantém baseline, varredura, alertas e investigação no endpoint, com integração opcional para o SIEM.',
    outcome: 'Ferramenta e release públicas para execução local, com fluxo de integridade e investigação documentado.',
    links: [
      { label: 'Ver repositório', href: 'https://github.com/EDY075/edy-shield' },
      { label: 'Ver release v2.3.0', href: 'https://github.com/EDY075/edy-shield/releases/tag/v2.3.0' },
    ],
    image: { src: '/images/projects/covers/edy-shield-1600.webp', alt: 'Capa editorial do EDY Shield com captura do centro de integridade', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/shield-endpoint-integrity.png', alt: 'Centro de integridade de endpoint do EDY Shield em captura da release', width: 1920, height: 820, fit: 'contain' },
    caseImageTitle: 'Integridade do endpoint',
    caseImageContext: 'Centro de integridade de arquivos na release pública do aplicativo local.',
    caseGallery: [{ title: 'Fluxo com o SIEM', caption: 'Captura do fluxo de entrega opcional de eventos ao EDY SIEM, com fila local durável.', image: { src: '/images/projects/cases/shield-siem-handoff.webp', alt: 'Fluxo de entrega de eventos do EDY Shield ao EDY SIEM', width: 1600, height: 900, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-siem.mp4?v=2',
    slug: 'edy-siem', title: 'EDY SIEM', displayTitle: 'SIEM',
    origin: 'O ponto de partida é transformar eventos e alertas dispersos em decisões que tenham prioridade, responsável e evidência. A aplicação local conecta ingestão, investigação e casos, preservando o estado de cada etapa da operação.',
    subtitle: 'Detecção, investigação e resposta para operações de SOC.',
    summary: 'Workspace SOC com backend Python e interface React. A versão documentada organiza eventos, fila de decisões, investigação com evidências, responsáveis, SLA e casos; pode ser iniciada localmente com dados de demonstração.',
    status: 'Release pública v0.3.0; aplicação local.',
    keywords: ['SOC', 'SIEM', 'Investigação'],
    features: ['Fila de decisões operacionais', 'Investigação com evidências', 'Alertas, incidentes e casos', 'Recebimento de eventos do EDY Shield'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'SQLite'],
    problem: 'Eventos e alertas isolados não mostram com clareza o que exige decisão, quem é responsável e quais evidências sustentam a ação.',
    solution: 'O workspace conecta ingestão, priorização, investigação e casos em um fluxo SOC com estado persistido.',
    outcome: 'A versão v0.3.0 documenta o fluxo do Shield ao SIEM. A demonstração pública é executada localmente.',
    links: [
      { label: 'Ver repositório', href: 'https://github.com/EDY075/EDYSIEM' },
      { label: 'Ver release v0.3.0', href: 'https://github.com/EDY075/EDYSIEM/releases/tag/v0.3.0' },
    ],
    image: { src: '/images/projects/covers/edy-siem-1600.webp', alt: 'Capa editorial do EDY SIEM com captura do centro de decisões SOC', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/siem-decision-center.png', alt: 'SOC Decision Center do EDY SIEM em captura da release', width: 1920, height: 1080, fit: 'contain' },
    caseImageTitle: 'Decisões SOC',
    caseImageContext: 'Fila de decisões operacionais da release, com prioridades e responsáveis.',
    caseGallery: [{ title: 'Casos em investigação', caption: 'Espaço de casos da release pública. A aplicação é iniciada localmente, sem demo hospedada.', image: { src: '/images/projects/cases/siem-case-center.webp', alt: 'Centro de casos do EDY SIEM', width: 1600, height: 1066, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-soc-analytics.mp4?v=2',
    slug: 'edy-soc-analytics', title: 'EDY SOC Analytics', displayTitle: 'SOC Analytics',
    origin: 'O relatório foi estruturado para ir além da contagem de alertas: a proposta é compreender prioridade, backlog, SLA e o ciclo de vida de um incidente. As dez páginas do Power BI usam um modelo dimensional e dados inteiramente sintéticos, permitindo estudar a operação e a qualidade das fontes sem expor um SOC real.',
    coverNote: 'Arte conceitual de divulgação',
    subtitle: 'Análise de operações de segurança em Power BI.',
    summary: 'Relatório Power BI de dez páginas com dados inteiramente sintéticos. Organiza a jornada de evento, alerta e incidente com backlog, SLA, contexto MITRE ATT&CK e qualidade das fontes.',
    status: 'Release pública v1.1.0; sem publicação no Power BI Service.',
    keywords: ['Power BI', 'Blue Team', 'Dados sintéticos'],
    features: ['Command Center e fila de prioridade', 'Backlog e indicadores de SLA', 'Contexto MITRE ATT&CK', 'Versão do relatório para celular'],
    stack: ['Power BI', 'DAX', 'Power Query', 'Python'],
    problem: 'Um SOC precisa enxergar prioridades e limites dos dados, além de contar eventos e alertas.',
    solution: 'O relatório usa um modelo dimensional e páginas analíticas para dar contexto a incidentes, tempos de resposta e qualidade das fontes.',
    outcome: 'Projeto e release disponíveis no GitHub para reprodução no Power BI Desktop; a versão não foi publicada no Power BI Service.',
    links: [
      { label: 'Ver repositório', href: 'https://github.com/EDY075/EDY-SOC-Analytics' },
      { label: 'Ver release v1.1.0', href: 'https://github.com/EDY075/EDY-SOC-Analytics/releases/tag/v1.1.0' },
    ],
    image: { src: '/images/projects/covers/edy-soc-analytics-1600.webp', alt: 'Arte conceitual identificada do EDY SOC Analytics; o relatório real está no case', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/soc-operations.png', alt: 'Visão de operações do EDY SOC Analytics com dados sintéticos', width: 2672, height: 1640, fit: 'contain' },
    caseImageTitle: 'Visão de operações',
    caseImageContext: 'Visão de operações do relatório Power BI com dados inteiramente sintéticos.',
    caseGallery: [
      { title: 'Detalhe de incidente', caption: 'Página real de investigação do relatório. Conecta o incidente ao contexto da análise; valores e ocorrências exibidos são inteiramente sintéticos.', image: { src: '/images/projects/cases/soc-incident.webp', alt: 'Página de detalhe de incidente do EDY SOC Analytics com dados sintéticos', width: 1600, height: 1201, fit: 'contain' } },
      { title: 'Command Center', caption: 'Visão real do Power BI para priorizar a leitura da operação, relacionando alertas, incidentes e estado da fila. Não representa uma central monitorando um ambiente real.', image: { src: '/images/projects/cases/soc-command-20261006.webp', alt: 'Command Center real do relatório Power BI com conjunto de dados sintéticos', width: 1800, height: 1105, fit: 'contain' } },
      { title: 'Qualidade das fontes', caption: 'Página real dedicada à qualidade dos dados. Expõe a cobertura e as limitações das fontes para que a leitura dos indicadores não seja confundida com certeza operacional.', image: { src: '/images/projects/cases/soc-quality-20261006.webp', alt: 'Página Data Quality do EDY SOC Analytics com dados sintéticos', width: 1800, height: 1105, fit: 'contain' } },
    ],
  },
  crmProject,
];

const researchProjects: Project[] = [
  {
    previewVideo: '/media/project-previews/war-room.mp4?v=2',
    slug: 'war-room', title: 'WAR ROOM', displayTitle: 'WAR ROOM',
    origin: 'O WAR ROOM organiza incidentes históricos em uma investigação documental, conectando contexto, fontes e consequências. A coleção reúne 17 dossiês com seis capítulos cada, cartografia e narração autorizada, em vez de apresentar cada evento como uma notícia isolada.',
    subtitle: 'Investigação histórica em uma experiência documental.',
    summary: 'Experiência cinematográfica sobre incidentes e conflitos cibernéticos. Reúne 17 dossiês com seis capítulos cada, cartografia, análise, referências públicas e cerca de 42 minutos de narração baseada na voz do autor, com síntese autorizada.',
    status: 'Publicado no GitHub Pages; 17 dossiês e 102 capítulos com leitura e áudio.',
    keywords: ['Documentário', 'Threat Intelligence', 'Web'],
    features: ['17 dossiês e 102 capítulos documentais', 'Abas de resumo, história, análise, mídia e fontes', 'Busca, filtros, mapa e cronologia sincronizados', 'Links diretos e contexto restaurado no histórico', 'Narração autorizada por episódio ou capítulo', 'Leitura sem áudio e opção de reduzir efeitos visuais'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas', 'GitHub Pages'],
    problem: 'Uma coleção de incidentes precisa conectar contexto, fontes e consequências sem fragmentar a leitura ou perder a clareza sobre atribuições e estimativas.',
    solution: 'Um dossiê com cinco abas organiza a investigação. Os seis capítulos têm avanço manual, imagens creditadas e mapas de contexto; a navegação preserva seleção, filtros e histórico.',
    outcome: 'Os 17 casos têm leitura completa e narração prolongada com síntese autorizada da voz do autor. A mídia carrega por escolha, e efeitos reduzidos interrompem os loops decorativos. É um arquivo histórico e educacional, sem telemetria ao vivo.',
    links: [
      { label: 'Explorar WAR ROOM', href: 'https://edy075.github.io/WAR_ROOM/' },
      { label: 'Ouvir os 17 casos', href: 'https://edy075.github.io/WAR_ROOM/assets/media/narrations/' },
      { label: 'Ver código', href: 'https://github.com/EDY075/WAR_ROOM' },
    ],
    image: { src: '/images/projects/covers/war-room-galaxy-1600.webp', alt: 'Hero real do WAR ROOM com galáxia ilustrativa e rede de investigação interativa', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/cases/war-room-map.webp', alt: 'Mapa investigativo do WAR ROOM com cartografia e seleção de dossiês', width: 1440, height: 900, fit: 'contain' },
    caseImageTitle: 'Cartografia e investigação',
    caseImageContext: 'Captura da interface. Os pontos situam o contexto geográfico dos casos; não representam telemetria nem rotas comprovadas de propagação.',
    caseGallery: [{ title: 'Episódios narrados', caption: 'Player real do dossiê NotPetya. Todos os 17 casos têm áudio prolongado e por capítulo, com síntese autorizada baseada na voz do autor e referências para leitura.', image: { src: '/images/projects/cases/war-room-narration.webp', alt: 'Player de narração prolongada do NotPetya na aba Mídia', width: 1440, height: 900, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-verdict.mp4?v=2',
    slug: 'edy-verdict', title: 'EDY VERDICT', displayTitle: 'VERDICT',
    origin: 'A proposta parte de uma distinção essencial: não ter verificado algo não significa que esse item esteja seguro. O workbench registra cobertura, evidência e proveniência em verificações locais, para que uma conclusão possa ser revisada com contexto.',
    subtitle: 'Verificação de segurança local para Windows.',
    summary: 'Workbench local para verificar repositórios, arquivos, binários, aplicativos instalados e URLs de forma passiva. Os resultados registram evidência, cobertura, risco, confiança e proveniência.',
    status: 'Código público em release candidate 1.0.0-rc.1; sem instalador distribuído.',
    keywords: ['Verificação', 'Windows', 'Release candidate'],
    features: ['Verificação de repositórios e arquivos', 'Inventário de aplicativos instalados', 'Análise passiva de URLs', 'Relatórios locais com evidências'],
    stack: ['Rust', 'Tauri', 'React', 'TypeScript', 'Vite', 'SQLite'],
    problem: 'Uma análise perde confiabilidade quando ausência de verificação é confundida com ausência de risco.',
    solution: 'O VERDICT registra a cobertura e a proveniência de cada evidência antes de apresentar uma conclusão.',
    outcome: 'O candidato atual é distribuído como código-fonte para build local; não há instalador público da RC.',
    links: [{ label: 'Ver código e instruções', href: 'https://github.com/EDY075/EDY-VERDICT' }],
    image: { src: '/images/projects/covers/edy-verdict-1600.webp', alt: 'Capa oficial do EDY VERDICT com recorte da interface real', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/verdict-investigations.png', alt: 'Área completa de investigações do EDY VERDICT com dados sintéticos', width: 1920, height: 1080, fit: 'contain' },
    caseImageTitle: 'Investigações',
    caseImageContext: 'Área de investigações da versão candidata, com registros de demonstração.',
    caseGallery: [{ title: 'Verificação de URL', caption: 'Interface de verificação passiva de URL. O candidato é distribuído como código-fonte para build local.', image: { src: '/images/projects/cases/verdict-url.webp', alt: 'Verificação passiva de URL no EDY VERDICT', width: 1600, height: 900, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-recon.mp4?v=2',
    slug: 'edy-recon', title: 'EDY RECON', displayTitle: 'RECON',
    origin: 'O toolkit organiza consultas OSINT e relatórios que, sem uma sessão comum, ficam dispersos entre fontes e ferramentas. A proposta é reunir fluxos em um terminal local com orientação explícita de escopo e autorização. A distribuição pública demonstra os menus e os fluxos offline; integrações de rede ainda dependem de validação real.',
    coverNote: 'Arte de capa ilustrativa',
    subtitle: 'OSINT e reconhecimento para uso autorizado.',
    summary: 'Ferramenta Python de OSINT e reconhecimento para profissionais com escopo e autorização formal. A release pública valida inicialização e fluxos offline; integrações externas e operações de rede ainda aguardam validação real.',
    status: 'Release pública v1.1.0; validação pública offline.',
    keywords: ['OSINT', 'Python', 'Uso autorizado'],
    features: ['Menu de fluxos OSINT', 'Relatórios TXT e HTML com sessão sintética', 'Inicialização local no Windows', 'Módulos externos sujeitos a validação real'],
    stack: ['Python', 'Colorama', 'CLI', 'HTML'],
    problem: 'Fontes abertas e saídas de reconhecimento ficam dispersas e exigem controle de escopo e proveniência.',
    solution: 'A ferramenta reúne fluxos de consulta e relatórios em uma interface de terminal, com orientação explícita para uso autorizado.',
    outcome: 'A versão pública tem testes offline; não atribui resultados reais a integrações externas ou módulos de rede.',
    links: [{ label: 'Ver repositório e limites', href: 'https://github.com/EDY075/EDY-RECON' }],
    image: { src: '/images/projects/covers/edy-recon-cinematic-20261006-1600.webp', alt: 'Arte cinematográfica do EDY RECON com uma lupa sobre um mapa; não é captura da aplicação', width: 1600, height: 1000, fit: 'contain' },
    caseImage: { src: '/images/projects/recon-menu.png', alt: 'Menu principal do EDY RECON em demonstração offline', width: 1400, height: 820, fit: 'contain' },
    caseImageTitle: 'Menu offline',
    caseImageContext: 'Menu principal demonstrado offline. Módulos externos ainda aguardam validação real.',
    caseGallery: [{ title: 'Terminal do projeto', caption: 'Captura fornecida pelo criador. Os números exibidos pertencem ao ambiente capturado e não representam métricas da release pública.', image: { src: '/images/projects/cases/recon-terminal.webp', alt: 'Terminal verde do EDY RECON na captura fornecida pelo criador', width: 964, height: 848, fit: 'contain' } }],
  },
  {
    previewVideo: '/media/project-previews/edy-shadowcat.mp4?v=2',
    slug: 'edy-shadowcat', title: 'EDY SHADOWCAT', displayTitle: 'SHADOWCAT',
    origin: 'A proposta do SHADOWCAT é coordenar uma investigação sem perder a origem de cada descoberta. O pipeline local reúne 13 etapas, evidências com hash, entidades e relatórios para revisão em contextos autorizados. O case utiliza somente a demonstração sintética aprovada; a aplicação e o repositório continuam privados.',
    subtitle: 'Investigação autorizada com evidências e contexto.',
    summary: 'Plataforma local de investigação autorizada. Organiza um pipeline de 13 etapas, preserva a origem das evidências, correlaciona entidades e reúne descobertas em relatórios locais. O repositório e a aplicação não são públicos.',
    status: 'Projeto local e privado; sem demonstração pública.',
    keywords: ['Investigação', 'Evidências', 'Projeto privado'],
    features: ['Pipeline de investigação com 13 etapas', 'Evidências com hash e proveniência', 'Correlação de entidades', 'Relatórios locais TXT e HTML', 'Consultas de IA ancoradas nas evidências disponíveis'],
    stack: ['Python', 'FastAPI', 'Streamlit', 'SQLite'],
    problem: 'Descobertas de diferentes fontes exigem escopo, origem verificável e uma forma de relacionar evidências sem perder contexto.',
    solution: 'O SHADOWCAT coordena etapas de investigação local, registra evidências e entidades e oferece um espaço para revisão e relatório.',
    outcome: 'Funciona localmente em contextos autorizados. Os resultados dependem das ferramentas, credenciais e fontes disponíveis; não há acesso público à aplicação.',
    links: [],
    image: { src: '/images/projects/covers/edy-shadowcat-1600.webp', alt: 'Capa aprovada do EDY SHADOWCAT com a identidade do projeto e as gatas Lilith e Zarah', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/covers/shadowcat-dashboard.webp', alt: 'Interface real do SHADOWCAT com investigação de demonstração e dados sintéticos', width: 1800, height: 942, fit: 'contain' },
    caseImageTitle: 'Ambiente de investigação',
    caseImageContext: 'Interface de demonstração com banco e dados sintéticos; a aplicação permanece privada.',
    caseGallery: [
      { title: 'Etapas da investigação', caption: 'Composição de divulgação aprovada com uma investigação sintética. Organiza as etapas e o estado do pipeline; não representa acesso público à aplicação.', image: { src: '/images/projects/cases/shadowcat-pipeline.webp', alt: 'Etapas do pipeline do EDY SHADOWCAT em demonstração sintética', width: 1600, height: 837, fit: 'contain' } },
      { title: 'IA e evidências', caption: 'Composição aprovada de duas telas reais do banco independente de demonstração. Mostra consultas ancoradas nas evidências disponíveis, sem expor investigações ou credenciais reais.', image: { src: '/images/projects/cases/shadowcat-evidence-20261006.webp', alt: 'Composição de duas telas reais do SHADOWCAT com IA e evidências sintéticas', width: 1800, height: 942, fit: 'contain' } },
      { title: 'Ferramentas e relatórios', caption: 'Composição aprovada de duas telas reais da demonstração sintética. Apresenta o contexto das ferramentas e a organização de relatórios locais; a aplicação continua privada.', image: { src: '/images/projects/cases/shadowcat-reports-20261006.webp', alt: 'Composição de duas telas reais de ferramentas e relatórios do SHADOWCAT com dados sintéticos', width: 1800, height: 942, fit: 'contain' } },
    ],
  },
];

const commissionedProjects: Project[] = [
  {
    previewVideo: '/media/project-previews/raquel-web.mp4?v=2',
    slug: 'raquel-web', title: 'Raquel Web', displayTitle: 'Raquel Web',
    origin: 'O aplicativo Raquel Web foi desenvolvido para a Raquel Oliveira Personal Trainer. O projeto organiza a preparação e o acompanhamento dos treinos. Na área da personal, informações de alunas e prescrições ficam no mesmo fluxo. Na área da aluna, a navegação leva à própria ficha no celular.',
    subtitle: 'Plataforma de acompanhamento e prescrição de treinos para personal trainer.',
    summary: 'Aplicativo web privado com uma área de trabalho para a personal e uma experiência de treino para a aluna. O case apresenta a identidade visual, o fluxo de acompanhamento e a leitura da ficha, com telas gravadas em ambiente de demonstração.',
    status: 'Projeto de cliente privado. Demonstração com dados fictícios.',
    keywords: ['Projeto de cliente', 'Plataforma de treino', 'Aplicativo web'],
    features: ['Painel da personal com visão do acompanhamento', 'Cadastro e organização de alunas', 'Prescrição de treinos com versões', 'Área da aluna com acesso à própria ficha pelo celular'],
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'PostgreSQL'],
    problem: 'A personal precisa encontrar a ficha de cada aluna no contexto do acompanhamento. Do outro lado, a aluna precisa localizar o próprio treino no celular durante a sessão.',
    solution: 'A área da personal reúne a lista de alunas e as prescrições. A experiência da aluna organiza a leitura da ficha e dos exercícios em uma navegação adequada ao celular.',
    outcome: 'O acesso ao aplicativo e ao repositório é privado. A gravação e a galeria deste case mostram a interface preenchida exclusivamente com dados fictícios.',
    links: [],
    image: { src: '/images/projects/covers/raquel-web-1600.webp', alt: 'Capa do case Raquel Web com a identidade visual e uma captura do aplicativo de demonstração', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/cases/raquel-web-dashboard.webp', alt: 'Painel da personal no Raquel Web com indicadores e cartões de acompanhamento fictícios', width: 1440, height: 900, fit: 'contain' },
    caseImageTitle: 'Painel da personal',
    caseImageContext: 'Visão inicial da área de trabalho. Indicadores e cartões de acompanhamento usam dados fictícios.',
    caseGallery: [
      { title: 'Lista de alunas', caption: 'A lista organiza os perfis para abrir as fichas de treino. Todas as pessoas exibidas são fictícias.', image: { src: '/images/projects/cases/raquel-web-alunas.webp', alt: 'Listagem de alunas fictícias no Raquel Web', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Ficha de treino', caption: 'A personal abre a ficha de uma aluna e consulta a prescrição versionada. Os dados desta ficha são fictícios.', image: { src: '/images/projects/cases/raquel-web-prescricao.webp', alt: 'Tela de prescrição versionada de uma aluna fictícia', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Treino no celular', caption: 'A área da aluna apresenta a própria ficha e os exercícios em um layout móvel. O exemplo usa uma aluna e uma ficha fictícias.', image: { src: '/images/projects/cases/raquel-web-aluna.webp', alt: 'Ficha de treino fictícia aberta na área móvel da aluna', width: 390, height: 844, fit: 'contain' } },
    ],
    demo: {
      title: 'Demonstração do aplicativo Raquel Web',
      description: 'Telas reais da aplicação em um ambiente de demonstração com dados fictícios. O vídeo percorre a área da personal e a experiência de treino da aluna no celular.',
      src: '/media/raquel-web/demo.mp4',
      poster: '/media/raquel-web/poster.webp',
      captions: '/media/raquel-web/demo-ptbr.vtt',
      music: { title: 'Happy Beats — Business Moves Vol. 11', artist: 'Sascha Ende', licenseHref: 'https://ende.app/en/standard-license' },
    },
  },

  {
    previewVideo: '/media/project-previews/cr-fitness.mp4?v=2',
    slug: 'cr-fitness', title: 'CR Fitness', displayTitle: 'CR Fitness',
    origin: 'O site reúne as informações que uma pessoa precisa para conhecer a academia: modalidades, planos, horários e localização. A identidade visual em preto e amarelo conecta essa apresentação ao posicionamento da CR Fitness, com composições próprias para desktop e celular. As imagens da galeria são capturas do site, não fotografias documentais da unidade.',
    coverNote: 'Arte de capa ilustrativa',
    subtitle: 'Site institucional responsivo para uma academia.',
    summary: 'Site institucional que apresenta a unidade, modalidades, planos, horários e localização em uma experiência responsiva.',
    status: 'Site de cliente publicado em Cloudflare Pages.',
    keywords: ['Site institucional', 'Academia', 'Projeto de cliente'],
    features: ['Identidade visual em preto e amarelo', 'Navegação em computadores e celulares', 'Seções de modalidades, planos e localização'],
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    problem: 'Reunir informações essenciais da academia em uma apresentação clara para quem está conhecendo a unidade.',
    solution: 'Página institucional responsiva com navegação por seções e identidade visual consistente.',
    outcome: 'Site institucional publicado para acesso público. A galeria inclui capturas da versão online verificada em 29/09/2026.',
    links: [{ label: 'Acessar site da academia', href: 'https://cr-fitness-academia.pages.dev/' }],
    image: { src: '/images/projects/covers/cr-fitness-cinematic-20261006-1600.webp', alt: 'Arte cinematográfica CR Fitness com halteres e luz amarela; não é fotografia da academia', width: 1600, height: 1000 },
    caseImage: { src: '/images/projects/covers/cr-fitness-mobile.webp', alt: 'Captura da versão atual do site CR Fitness no celular', width: 390, height: 844, fit: 'contain' },
    caseImageTitle: 'Site no celular',
    caseImageContext: 'Versão para celular do site público verificada em 29/09/2026.',
    caseGallery: [
      { title: 'Página inicial no desktop', caption: 'Captura da versão pública do site feita em 29/09/2026. Apresenta a identidade e o caminho para conhecer a academia; as imagens de divulgação do site não são fotografias documentais da unidade.', image: { src: '/images/projects/cases/cr-fitness-public.webp', alt: 'Página inicial do site CR Fitness no desktop capturada em 29/09/2026', width: 1440, height: 900, fit: 'contain' } },
      { title: 'Modalidades', caption: 'Seção do site público capturada em 06/10/2026. Organiza as opções de treino com descrição e acesso ao contato. As imagens de divulgação são ilustrativas.', image: { src: '/images/projects/cases/fitness-modalities-20261006.webp', alt: 'Seção Nossas modalidades do site público CR Fitness', width: 1440, height: 877, fit: 'contain' } },
      { title: 'Planos e condições', caption: 'Seção do site público capturada em 06/10/2026. Facilita a comparação dos planos apresentados naquela data; condições e valores devem ser confirmados diretamente com a academia.', image: { src: '/images/projects/cases/fitness-plans-20261006.webp', alt: 'Seção Nossos planos do site público CR Fitness capturada em 06/10/2026', width: 1440, height: 686, fit: 'contain' } },
    ],
  },
  {
    previewVideo: '/media/project-previews/assistente-personalizado.mp4?v=2',
    slug: 'assistente-personalizado', title: 'Assistente Personalizado', displayTitle: 'Assistente Personalizado',
    origin: 'O assistente parte das rotinas de uma profissional de treinos: consultar registros autorizados, encontrar o último treino e preparar documentos com contexto. O PostgreSQL mantém a fonte dos registros e o Telegram oferece o canal privado de acesso. As imagens públicas são demonstrações ilustrativas com dados fictícios, não capturas de conversas ou fichas reais.',
    coverNote: 'Arte de capa ilustrativa',
    subtitle: 'Assistente privado para as rotinas de uma personal trainer.',
    summary: 'Caso real de assistente privado pelo Telegram para uma profissional de treinos. Consulta fichas e o último treino registrado, gera documentos a partir de dados autorizados e organiza lembretes confirmados. O PostgreSQL é a fonte dos registros.',
    status: 'Em uso privado; sem demonstração pública.',
    keywords: ['Caso real', 'Assistente privado', 'Telegram'],
    features: ['Consulta controlada de fichas', 'Último treino registrado', 'Documentos nos formatos PDF, XLSX e DOCX', 'Lembretes com confirmação', 'Acesso restrito à profissional'],
    stack: ['Python', 'Telegram', 'PostgreSQL', 'Docker'],
    problem: 'Encontrar registros e documentos autorizados com contexto sem depender apenas de texto livre.',
    solution: 'Canal privado no Telegram ligado a consultas e geração de documentos com regras de acesso.',
    outcome: 'Assistente em uso privado pelo Telegram; não há demonstração pública para visitantes. As interfaces ilustrativas das postagens usam somente dados fictícios.',
    links: [],
    image: { src: '/images/projects/covers/assistente-personalizado-cinematic-20261006-1600.webp', alt: 'Arte cinematográfica do Assistente Personalizado com uma atleta fictícia e materiais de organização; não é foto da cliente nem captura da aplicação', width: 1600, height: 1000, position: 'center' },
    caseGallery: [
      { title: 'Consulta de fichas', caption: 'Interface fictícia para explicar a consulta controlada de fichas. Nenhum registro real da profissional aparece nesta imagem.', image: { src: '/images/projects/cases/assistant-fichas-illustration.webp', alt: 'Ilustração fictícia de uma consulta de ficha no Assistente Personalizado', width: 900, height: 1125, fit: 'contain' } },
      { title: 'Geração de documentos', caption: 'Visualização ilustrativa da preparação de documentos a partir de dados autorizados; não é captura da conversa privada.', image: { src: '/images/projects/cases/assistant-documents-illustration.webp', alt: 'Ilustração fictícia de geração de documentos no Assistente Personalizado', width: 900, height: 1125, fit: 'contain' } },
    ],
  },
];

const catalog = [...recentProjects, ...decemberProjects, ...operationalProjects, ...researchProjects, ...commissionedProjects];
const selectProjects = (slugs: string[]): Project[] => slugs.map((slug) => {
  const project = catalog.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project in portfolio selection: ${slug}`);
  return project;
});

export const featuredProjects = selectProjects([
  'buscafit', 'memorias-edy', 'central-t3',
  'edy-fx', 'lumen', 'limiar', 'edflow', 'edy-wallpapers',
  'edy-suite', 'edy-enterprise', 'edy-assist', 'edy-games',
  'edy-closet', 'zarah', 'edy-energy', 'colmeia-office', 'edy-crm', 'edy-soc-analytics',
  'edy-shadowcat', 'edy-recon', 'war-room',
]);
export const technicalProjects = selectProjects([
  'decepticon-local-studio', 'edy-appsec-workbench', 'edy-sentinel',
  'edy-verdict', 'edy-siem', 'edy-shield', 'edy-scanurl-family', 'edy-helpdesk',
]);
export const clientProjects = selectProjects([
  'pizzaria-do-edy', 'estudos', 'viagens', 'edy-jardins',
  'raquel-web', 'cr-fitness', 'assistente-personalizado', 'andrea-tur',
]);
export const projects: Project[] = [...featuredProjects, ...technicalProjects, ...clientProjects];
export const demoVideoPaths = projects.flatMap(({ demo, extraDemos = [] }) => [
  ...(demo ? [demo.src] : []),
  ...extraDemos.map(video => video.src),
]);

export function isIndexableProject(project: Project) {
  return !project.noIndex && !['zarah', 'assistente-personalizado', 'edy-shadowcat'].includes(project.slug);
}

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
