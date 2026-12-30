import type { Project } from './projects';
import type { CaseIdentity } from './case-identity';

export const decemberIdentities = {
  'edy-jardins': {
    description:
      'A fachada iluminada contrasta com o azul do céu. As áreas claras marcam os atalhos de visita.',
    typography:
      'Uma serifada de alto contraste acompanha a fachada. Os controles têm letras sem serifa.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Azul do céu',
        value: '#112345',
      },
      {
        name: 'Crepúsculo',
        value: '#DB8661',
      },
      {
        name: 'Luz da fachada',
        value: '#F8E3B8',
      },
    ],
  },
  'edy-suite': {
    description:
      'A base em grafite separa as etapas do documento e o coral chama atenção para as ações.',
    typography:
      'Títulos em negrito e rótulos compactos acompanham os valores dos documentos.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Grafite',
        value: '#151619',
      },
      {
        name: 'Operação',
        value: '#242529',
      },
      {
        name: 'Aviso',
        value: '#FF7876',
      },
    ],
  },
  'edy-assist': {
    description:
      'Violeta e turquesa distinguem foco e estudo sobre um fundo escuro.',
    typography:
      'Títulos sem serifa organizam o dia e deixam os indicadores em primeiro plano.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Noite',
        value: '#0B0A1C',
      },
      {
        name: 'Foco',
        value: '#835CFF',
      },
      {
        name: 'Estudos',
        value: '#2EC9CE',
      },
    ],
  },
  'decepticon-local-studio': {
    description:
      'Linhas vermelhas na capa acompanham o fluxo entre os componentes. A interface mantém o fundo grafite.',
    typography:
      'Rótulos curtos no menu e texto monoespaçado na área de registros.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Painel',
        value: '#101218',
      },
      {
        name: 'Sinal',
        value: '#FC4152',
      },
      {
        name: 'Texto',
        value: '#EBEBEF',
      },
    ],
  },
  'edy-appsec-workbench': {
    description:
      'A superfície clara e o verde das seleções ajudam a seguir o mapa da esquerda para a direita.',
    typography:
      'Títulos em negrito e rótulos pequenos diferenciam os níveis do mapa.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Papel',
        value: '#F5F0E6',
      },
      {
        name: 'Seleção',
        value: '#286557',
      },
      {
        name: 'Texto',
        value: '#1F231F',
      },
    ],
  },
  'edy-games': {
    description:
      'O tema escuro dá espaço às capas. O tema claro usa uma base de areia.',
    typography:
      'Títulos condensados nas chamadas e letras sem serifa nos filtros.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Catálogo',
        value: '#0E0F12',
      },
      {
        name: 'Nebulosa',
        value: '#6F376D',
      },
      {
        name: 'Areia',
        value: '#F4EAD4',
      },
    ],
  },
  'edy-sentinel': {
    description:
      'O azul identifica os indicadores sobre o painel escuro. O verde acompanha os estados ativos.',
    typography:
      'Títulos claros, números em destaque e textos menores para os critérios.',
    paletteNote: 'Cores de referência aproximadas da apresentação visual.',
    colors: [
      {
        name: 'Windows',
        value: '#0B1422',
      },
      {
        name: 'Indicador',
        value: '#4488EF',
      },
      {
        name: 'Ativo',
        value: '#35C6B0',
      },
    ],
  },
} satisfies Record<string, CaseIdentity>;

export const decemberProjects: Project[] = [
  {
    slug: 'edy-jardins',
    title: 'EDY JARDINS',
    displayTitle: 'Jardins',
    keywords: ['Arquitetura', 'Web 3D'],
    subtitle: 'Como a luz muda o mesmo apartamento ao longo do dia?',
    summary:
      'Uma visita interativa a um edifício conceitual de 18 andares nos Jardins, em São Paulo. A pessoa escolhe o andar, consulta a planta e passeia pelos ambientes em 3D.',
    problem:
      'Uma planta baixa dá as dimensões, mas é difícil imaginar a vista e a iluminação de cada ambiente.',
    solution:
      'O visitante percorre as unidades e move o relógio das 7h às 19h para comparar a luz na mesma cena.',
    features: [
      'Escolha do andar na fachada',
      'Plantas e passeio em 3D',
      'Simulação de iluminação ao longo do dia',
    ],
    stack: ['Three.js', 'WebGL 2', 'Canvas', 'JavaScript'],
    outcome:
      'Projeto conceitual publicado. Localização, imagens e luz são ilustrativas.',
    status: 'Experiência online',
    links: [
      {
        label: 'Visitar o edifício',
        href: 'https://edy-jardins.edy-scanurl-family-worker.workers.dev/',
      },
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/EDY-JARDINS',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-jardins-1440.webp',
      width: 1440,
      height: 900,
      alt: 'Fachada do EDY JARDINS ao entardecer com seleção de andar',
    },
    caseGallery: [
      {
        title: 'Planta da cobertura',
        caption:
          'Vista da planta em perspectiva no celular, com área e informações da unidade.',
        image: {
          src: '/images/projects/cases/edy-jardins-view-1-750.webp',
          width: 750,
          height: 1624,
          alt: 'Vista da planta em perspectiva no celular, com área e informações da unidade.',
          fit: 'contain',
        },
      },
      {
        title: 'Vista ao anoitecer',
        caption:
          'O controle de horário permite acompanhar a mudança de luz no terraço.',
        image: {
          src: '/images/projects/cases/edy-jardins-view-2-750.webp',
          width: 750,
          height: 1624,
          alt: 'O controle de horário permite acompanhar a mudança de luz no terraço.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'edy-suite',
    title: 'EDY Suite',
    displayTitle: 'Suite',
    keywords: ['Gestão', 'Simulação'],
    subtitle: 'Uma compra de R$ 7.200 foi gravada. A conexão caiu. E agora?',
    summary:
      'A EDY Suite simula compras, produção e distribuição em uma empresa. Uma das experiências mostra o que acontece quando o sistema registra a compra e a confirmação se perde.',
    problem:
      'Reenviar uma operação sem consultar o histórico pode criar uma segunda compra para o mesmo pedido.',
    solution:
      'O cenário permite simular a falha, recuperar o envio e conferir o recibo e as tentativas.',
    features: [
      'Dez cenários com dados de exemplo',
      'Aprovações e histórico de tentativas',
      'Acompanhamento de estoque, entrega e caixa',
    ],
    stack: ['TypeScript', 'SQLite', 'Node.js', 'Playwright'],
    outcome: 'Simulação pública com uma base de exemplo na aba do navegador.',
    status: 'Experiência online',
    links: [
      {
        label: 'Testar a simulação',
        href: 'https://edy-suite.pages.dev/',
      },
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/EDY-Suite',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-suite-1440.webp',
      width: 1440,
      height: 900,
      alt: 'Central de operações da EDY Suite com indicadores e etapas do fluxo de compra',
    },
    caseGallery: [
      {
        title: 'Conferência fiscal',
        caption: 'A confirmação reúne o contexto da ação antes de prosseguir.',
        image: {
          src: '/images/projects/cases/edy-suite-view-1-1440.webp',
          width: 1440,
          height: 900,
          alt: 'A confirmação reúne o contexto da ação antes de prosseguir.',
          fit: 'contain',
        },
      },
      {
        title: 'Mapa da operação',
        caption: 'O mapa conecta as etapas da compra ao pagamento.',
        image: {
          src: '/images/projects/cases/edy-suite-view-2-1440.webp',
          width: 1440,
          height: 900,
          alt: 'O mapa conecta as etapas da compra ao pagamento.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'edy-assist',
    title: 'EDY Assist',
    displayTitle: 'Assist',
    keywords: ['Produtividade', 'Estudos'],
    subtitle: 'O que estudar hoje e quando voltar a revisar?',
    summary:
      'Assistente pessoal em português que reúne tarefas, lembretes e revisões espaçadas. A tela de hoje concentra o que precisa de atenção no celular.',
    problem:
      'Tarefas do dia, sessões de foco e datas de revisão costumam ficar em ferramentas separadas.',
    solution:
      'Uma agenda conecta mensagens, planejamento de estudos e sessões de foco. O WhatsApp é opcional.',
    features: [
      'Agenda com lembretes',
      'Sessões de foco e histórico de estudos',
      'Aplicativo web instalável',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'SQLite'],
    outcome:
      'Código público para instalação própria. A integração com o WhatsApp depende de configuração.',
    status: 'Aplicação local',
    links: [
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/EDY-Assist',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-assist-1600.webp',
      width: 1600,
      height: 533,
      alt: 'Arte do EDY Assist com cartões de rotina, estudos e foco',
    },
    caseGallery: [
      {
        title: 'Ritmo de estudo',
        caption:
          'O painel reúne indicadores e um calendário para acompanhar a constância.',
        image: {
          src: '/images/projects/cases/edy-assist-view-1-1394.webp',
          width: 1394,
          height: 990,
          alt: 'O painel reúne indicadores e um calendário para acompanhar a constância.',
          fit: 'contain',
        },
      },
      {
        title: 'Rotina no celular',
        caption:
          'A tela de hoje destaca a próxima ação e os compromissos do dia.',
        image: {
          src: '/images/projects/cases/edy-assist-view-2-375.webp',
          width: 375,
          height: 812,
          alt: 'A tela de hoje destaca a próxima ação e os compromissos do dia.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'decepticon-local-studio',
    title: 'Decepticon Local Studio',
    displayTitle: 'Decepticon Local Studio',
    keywords: ['Interface', 'Laboratório local'],
    subtitle: 'Uma visão dos serviços e das conversas de um laboratório local.',
    summary:
      'Interface bilíngue para acompanhar o Decepticon em um ambiente de laboratório. O projeto de interface reúne uma central web e uma opção de visualização no terminal.',
    problem:
      'Com a conversa e o estado dos serviços em janelas diferentes, é fácil perder o contexto de uma sessão.',
    solution:
      'Uma navegação lateral separa conversas e serviços. Cada serviço tem um indicador de estado e uma área para mensagens.',
    features: [
      'Central web bilíngue',
      'Visão dos serviços locais',
      'Alternativa de interface no terminal',
    ],
    stack: ['Docker', 'Interface web', 'Terminal'],
    outcome:
      'Projeto local para laboratórios autorizados. Aqui estão apenas as telas da interface.',
    status: 'Aplicação local',
    links: [
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/decepticon-local-studio',
      },
    ],
    image: {
      src: '/images/projects/covers/decepticon-local-studio-1344.webp',
      width: 1344,
      height: 756,
      alt: 'Arte do Decepticon Local Studio com um servidor conectado por linhas vermelhas',
    },
    caseGallery: [
      {
        title: 'Serviços locais',
        caption:
          'A área de serviços apresenta o estado de cada componente e o histórico da sessão.',
        image: {
          src: '/images/projects/cases/decepticon-local-studio-view-1-1024.webp',
          width: 1024,
          height: 640,
          alt: 'A área de serviços apresenta o estado de cada componente e o histórico da sessão.',
          fit: 'contain',
        },
      },
      {
        title: 'Conversas',
        caption: 'A central de conversas reúne os controles da sessão e o histórico em uma única tela.',
        image: {
          src: '/images/projects/cases/decepticon-local-studio-view-2.png',
          width: 1024,
          height: 640,
          alt: 'A central de conversas reúne os controles da sessão e o histórico em uma única tela.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'edy-appsec-workbench',
    title: 'EDY AppSec Workbench',
    displayTitle: 'AppSec Workbench',
    keywords: ['Segurança', 'Aplicações'],
    subtitle: 'Dois alertas, duas prioridades. Como explicar a diferença?',
    summary:
      'Uma bancada visual para organizar a revisão de segurança de aplicações. O painel reúne o mapa do fluxo, referências públicas e critérios de risco.',
    problem:
      'Uma fila de alertas sem contexto dificulta explicar por que um item merece atenção antes de outro.',
    solution:
      'A interface organiza os itens por etapa e relaciona a avaliação do risco a critérios documentados.',
    features: [
      'Mapa visual do fluxo',
      'Referências de risco CVSS e OWASP',
      'Histórico das avaliações',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers'],
    outcome:
      'Há uma interface pública e uma edição local. Os dados e as funções disponíveis variam entre os ambientes.',
    status: 'Experiência online',
    links: [
      {
        label: 'Ver painel público',
        href: 'https://edy-appsec-workbench.edy-scanurl-family-worker.workers.dev/',
      },
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/edy-appsec-workbench',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-appsec-workbench-1600.webp',
      width: 1600,
      height: 520,
      alt: 'Capa do EDY AppSec Workbench com painel claro e mapa de fluxo',
    },
    caseGallery: [
      {
        title: 'Mapa do fluxo',
        caption:
          'Visão geral das etapas de revisão em um painel com detalhes laterais.',
        image: {
          src: '/images/projects/cases/edy-appsec-workbench-view-1-1440.webp',
          width: 1440,
          height: 900,
          alt: 'Visão geral das etapas de revisão em um painel com detalhes laterais.',
          fit: 'contain',
        },
      },
      {
        title: 'Critérios de avaliação',
        caption: 'O painel organiza os critérios de risco e o resultado da avaliação.',
        image: {
          src: '/images/projects/cases/edy-appsec-workbench-view-2.png',
          width: 1440,
          height: 900,
          alt: 'O painel organiza os critérios de risco e o resultado da avaliação.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'edy-games',
    title: 'Edy Games',
    displayTitle: 'Edy Games',
    keywords: ['Catálogo', 'Experiência web'],
    subtitle: 'Encontre um jogo pela plataforma, categoria ou franquia.',
    summary:
      'Um catálogo de jogos para navegador que permite combinar filtros, consultar fichas e voltar aos favoritos.',
    problem:
      'Quem se lembra da plataforma ou da franquia nem sempre sabe o nome exato do jogo.',
    solution:
      'A busca funciona em conjunto com os filtros visuais e mantém a ficha a poucos passos do catálogo.',
    features: [
      'Filtros combinados por plataforma, categoria e franquia',
      'Fichas individuais e favoritos',
      'Temas de aparência',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare'],
    outcome:
      'Catálogo público. A disponibilidade de cada jogo depende da sua fonte.',
    status: 'Experiência online',
    links: [
      {
        label: 'Explorar o catálogo',
        href: 'https://edy-games.edy-scanurl-family-worker.workers.dev/',
      },
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/edy-games',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-games-1600.webp',
      width: 1600,
      height: 900,
      alt: 'Apresentação do catálogo Edy Games com busca e ficha em destaque',
    },
    caseGallery: [
      {
        title: 'Busca no catálogo',
        caption: 'Controles de pesquisa e filtros aparecem acima das capas.',
        image: {
          src: '/images/projects/cases/edy-games-view-1-1600.webp',
          width: 1600,
          height: 747,
          alt: 'Controles de pesquisa e filtros aparecem acima das capas.',
          fit: 'contain',
        },
      },
      {
        title: 'Tema claro',
        caption:
          'A opção de fundo bege conserva a hierarquia entre destaque, busca e resultados.',
        image: {
          src: '/images/projects/cases/edy-games-view-2-1600.webp',
          width: 1600,
          height: 747,
          alt: 'A opção de fundo bege conserva a hierarquia entre destaque, busca e resultados.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'edy-sentinel',
    title: 'EDY Sentinel',
    displayTitle: 'Sentinel',
    keywords: ['Windows', 'Segurança'],
    subtitle: 'O que explica a nota de segurança deste computador?',
    summary:
      'Um painel local para Windows que reúne inventário, eventos e uma pontuação de segurança explicada por critérios.',
    problem:
      'Uma nota isolada não mostra quais condições do computador pesaram na avaliação.',
    solution:
      'O painel aproxima a pontuação dos motivos e dos dados locais usados para calculá-la.',
    features: [
      'Resumo do dispositivo',
      'Inventário de software e eventos',
      'Detalhamento dos critérios da nota',
    ],
    stack: ['Tauri 2', 'React', 'Rust', 'SQLite'],
    outcome:
      'Aplicação para Windows com armazenamento local. As capturas vêm da documentação pública do projeto.',
    status: 'Aplicação local',
    links: [
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/EDY-Sentinel',
      },
    ],
    image: {
      src: '/images/projects/covers/edy-sentinel-1600.webp',
      width: 1600,
      height: 600,
      alt: 'Capa do EDY Sentinel com a visão geral de um dispositivo Windows',
    },
    caseGallery: [
      {
        title: 'Painel do dispositivo',
        caption:
          'Resumo da atividade e dos indicadores de segurança na interface para Windows.',
        image: {
          src: '/images/projects/cases/edy-sentinel-view-1-1440.webp',
          width: 1440,
          height: 620,
          alt: 'Resumo da atividade e dos indicadores de segurança na interface para Windows.',
          fit: 'contain',
        },
      },
      {
        title: 'Critérios de pontuação',
        caption:
          'A lista relaciona cada critério à sua contribuição para a nota.',
        image: {
          src: '/images/projects/cases/edy-sentinel-view-2-660.webp',
          width: 660,
          height: 900,
          alt: 'A lista relaciona cada critério à sua contribuição para a nota.',
          fit: 'contain',
        },
      },
    ],
  },
];
