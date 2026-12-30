import type { Project } from './projects';
import type { CaseIdentity } from './case-identity';

export const recentIdentities = {
  'pizzaria-do-edy': {
    description:
      'No fundo creme, o laranja destaca os botões de escolha e acompanha a marca da pizzaria.',
    typography: 'Lobster na marca e DM Sans nos sabores, preços e controles.',
    colors: [
      { name: 'Molho', value: '#F4511E' },
      { name: 'Creme', value: '#FFFBF6' },
      { name: 'Texto', value: '#241D19' },
    ],
  },
  'central-t3': {
    description:
      'Verde-menta nos controles e azul-petróleo no cabeçalho e no filtro ativo.',
    typography: 'Segoe UI nos registros e títulos do painel.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#132F39',
      },
      {
        name: 'Destaque',
        value: '#92ECD1',
      },
    ],
  },
  buscafit: {
    description: 'Azul identifica filtros e ações sobre o fundo claro do mapa.',
    typography:
      'Manrope e DM Sans organizam nomes de unidades e informações de acesso.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#122348',
      },
      {
        name: 'Destaque',
        value: '#93BCFF',
      },
    ],
  },
  estudos: {
    description:
      'Vinho e dourado destacam as ações de estudo sobre um fundo de papel.',
    typography: 'Lora nos títulos e Plus Jakarta Sans nos controles.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#391725',
      },
      {
        name: 'Destaque',
        value: '#FFCD95',
      },
    ],
  },
  viagens: {
    description:
      'O verde profundo atravessa os temas claro e noturno e deixa a paisagem em evidência.',
    typography: 'Títulos com serifa e rótulos sem serifa nos campos de busca.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#093736',
      },
      {
        name: 'Destaque',
        value: '#FDD798',
      },
    ],
  },
  'memorias-edy': {
    description:
      'Azul e branco diferenciam os pontos e suas conexões sobre o céu escuro.',
    typography:
      'Rótulos compactos sem serifa deixam espaço para a visualização.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#0B1631',
      },
      {
        name: 'Destaque',
        value: '#9ED2FF',
      },
    ],
  },
  'edy-fx': {
    description:
      'Verde-lima sinaliza os controles ativos e o fundo escuro preserva o contraste dos efeitos.',
    typography: 'Space Grotesk e Inter organizam títulos e ajustes.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#141714',
      },
      {
        name: 'Destaque',
        value: '#CBFB62',
      },
    ],
  },
  lumen: {
    description:
      'Lilás destaca a linha do tempo e os controles de uma área de trabalho escura.',
    typography: 'Textos sem serifa e rótulos curtos acompanham os ajustes.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#191522',
      },
      {
        name: 'Destaque',
        value: '#D0B5FF',
      },
    ],
  },
  limiar: {
    description:
      'O azul destaca a ferramenta selecionada sobre a área de trabalho clara ou escura.',
    typography: 'Space Grotesk e IBM Plex Mono distinguem comandos e valores.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#101E36',
      },
      {
        name: 'Destaque',
        value: '#8ACBFF',
      },
    ],
  },
  edflow: {
    description:
      'Verde destaca os controles e a atividade nos dois temas do painel.',
    typography:
      'Títulos e controles sem serifa mantêm o foco na ação registrada.',
    paletteNote: 'Tons de referência da apresentação.',
    colors: [
      {
        name: 'Fundo',
        value: '#111C17',
      },
      {
        name: 'Destaque',
        value: '#C0EA89',
      },
    ],
  },
  'edy-wallpapers': {
    description:
      'A edição Noite une A Queda e Fio do Eclipse em prata e violeta. As versões originais usam vermelho nas asas e cobre no eclipse.',
    typography:
      'As figuras são desenhadas com caracteres. Fio do Eclipse combina Cormorant Garamond e IBM Plex Mono.',
    paletteNote: 'Tons das edições Noite e original.',
    colors: [
      { name: 'Noite', value: '#1B1228' },
      { name: 'Violeta', value: '#E4BEFF' },
      { name: 'Sombra', value: '#270F10' },
      { name: 'Cobre', value: '#FFAB84' },
    ],
  },
} satisfies Record<string, CaseIdentity>;

export const recentProjects: Project[] = [
  {
    slug: 'pizzaria-do-edy',
    title: 'Pizzaria do Edy',
    displayTitle: 'Pizzaria do Edy',
    subtitle: 'Dois sabores, uma pizza. Veja cada metade antes de pedir.',
    summary:
      'No cardápio da Pizzaria do Edy, a pessoa escolhe o tamanho, combina sabores e vê a pizza montada antes de colocar o pedido na sacola.',
    problem:
      'Quando duas pessoas dividem uma pizza, como conferir o sabor de cada metade e o preço da combinação no celular?',
    solution:
      'A lista permite buscar os sabores. Na montagem, cada metade ganha seus próprios ingredientes e o preço acompanha as escolhas.',
    outcome:
      'O cliente pode conferir a combinação e o total na mesma tela. Para pedidos em grupo, a calculadora sugere quantas pizzas pedir.',
    keywords: ['Gastronomia', 'Cardápio digital'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Workers'],
    features: ['Busca por sabor', 'Pizza meio a meio', 'Calculadora de porções'],
    status: 'Cardápio online',
    links: [
      { label: 'Ver cardápio', href: 'https://pizzaria-do-edy.liliudao98.workers.dev/' },
    ],
    image: {
      src: '/images/projects/covers/pizzaria-do-edy-1366.webp',
      width: 1366,
      height: 768,
      alt: 'Pizzaria do Edy ao lado de uma pizza de pepperoni na abertura do cardápio.',
      fit: 'cover',
    },
    caseGallery: [
      {
        title: 'Escolha dos sabores',
        caption: 'A lista lateral reúne busca, categorias e preços ao lado da vitrine.',
        image: {
          src: '/images/projects/cases/pizzaria-do-edy-lista-1366.webp',
          width: 1366,
          height: 850,
          alt: 'Cardápio aberto com campo de busca e lista de pizzas.',
          fit: 'contain',
        },
      },
      {
        title: 'Meio a meio',
        caption: 'Pepperoni de um lado e marguerita do outro. A montagem mostra o tamanho e o preço da combinação.',
        image: {
          src: '/images/projects/cases/pizzaria-do-edy-metades-390.webp',
          width: 390,
          height: 844,
          alt: 'No celular, pizza de dois sabores com opções de tamanho e ingredientes.',
          fit: 'contain',
        },
      },
    ],
  },
  {
    slug: 'central-t3',
    title: 'Central T3',
    displayTitle: 'Central T3',
    subtitle: 'Retome um projeto pelo último registro.',
    summary:
      'Um painel para Windows reúne o inventário de projetos, os alertas e o histórico de decisões. A demonstração usa oito projetos fictícios.',
    problem:
      'Ao voltar a uma pasta depois de alguns dias, é fácil perder a decisão que motivou a última alteração.',
    solution:
      'A Central salva a etapa, a decisão e a próxima ação. A rotina selecionada transforma essas informações em um pedido que a pessoa revisa antes de copiar.',
    outcome:
      'É possível consultar versões anteriores e preparar a retomada sem enviar nada automaticamente ao T3 Code.',
    keywords: ['Windows', 'Automação'],
    stack: ['Python 3.12', 'Tkinter', 'HTML', 'CSS', 'JavaScript'],
    features: ['Inventário', 'Pendências', 'Memória do projeto'],
    status: 'Aplicativo local',
    links: [
      {
        label: 'Ver projeto no GitHub',
        href: 'https://github.com/EDY075/Central-T3',
      },
    ],
    image: {
      src: '/images/projects/covers/central-t3-1600.webp',
      alt: 'O painel separa os projetos em andamento, com alertas ou com próximo passo definido.',
      width: 1600,
      height: 1067,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Pendências',
        caption:
          'O filtro mostra dois projetos fictícios. Bosque Café está sem README na raiz.',
        image: {
          src: '/images/projects/cases/central-t3-2-1600.webp',
          alt: 'O filtro mostra dois projetos fictícios. Bosque Café está sem README na raiz.',
          width: 1600,
          height: 1067,
          fit: 'contain',
        },
      },
      {
        title: 'Memória do projeto',
        caption:
          'O histórico da Aurora Agenda registra o ajuste no calendário e a próxima verificação em telas pequenas.',
        image: {
          src: '/images/projects/cases/central-t3-3-1600.webp',
          alt: 'O histórico da Aurora Agenda registra o ajuste no calendário e a próxima verificação em telas pequenas.',
          width: 1600,
          height: 1122,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Central T3',
      description:
        'Inventário, pendências e memória do projeto em 16 segundos.',
      src: '/media/central-t3/demo.mp4',
      poster: '/media/central-t3/poster.webp',
      captions: '/media/central-t3/pt-BR.vtt',
    },
  },
  {
    slug: 'buscafit',
    title: 'EDY BuscaFit',
    displayTitle: 'BuscaFit',
    subtitle: 'Qual academia próxima aceita o seu plano?',
    summary:
      'O EDY BuscaFit organiza academias de São Paulo por localização, benefício e plano. A consulta começa pelo mapa ou por uma lista ordenada por distância.',
    problem:
      'A unidade mais próxima pode ficar fora da faixa de acesso do plano ou exigir um trajeto mais longo.',
    solution:
      'Filtros de Wellhub e TotalPass reduzem a lista. A ficha da unidade permite comparar a ida e a volta antes de decidir.',
    outcome:
      'O mapa e a lista mostram o mesmo recorte. A distância em linha reta serve de referência inicial. A unidade confirma as condições de acesso.',
    keywords: ['Mapas', 'Mobilidade'],
    stack: ['JavaScript', 'Leaflet', 'Python', 'Cloudflare Workers'],
    features: ['Mapa de São Paulo', 'Plano de acesso', 'Lista por distância'],
    status: 'Versão 1.6 · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/buscafit-1600.webp',
      alt: 'Mapa, filtros e lista em três telas do EDY BuscaFit',
      width: 1600,
      height: 900,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Mapa de São Paulo',
        caption:
          'Marcadores agrupam unidades próximas e dão acesso às fichas das academias.',
        image: {
          src: '/images/projects/cases/buscafit-1-1080.webp',
          alt: 'Marcadores agrupam unidades próximas e dão acesso às fichas das academias.',
          width: 1080,
          height: 1920,
          fit: 'contain',
        },
      },
      {
        title: 'Plano de acesso',
        caption:
          'Os filtros combinam benefício, plano e características da academia.',
        image: {
          src: '/images/projects/cases/buscafit-2-1080.webp',
          alt: 'Os filtros combinam benefício, plano e características da academia.',
          width: 1080,
          height: 1920,
          fit: 'contain',
        },
      },
      {
        title: 'Lista por distância',
        caption:
          'Os cartões reúnem as opções encontradas e a distância de cada unidade.',
        image: {
          src: '/images/projects/cases/buscafit-3-1080.webp',
          alt: 'Os cartões reúnem as opções encontradas e a distância de cada unidade.',
          width: 1080,
          height: 1920,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de EDY BuscaFit',
      description:
        'Mapa de São Paulo, plano de acesso e lista por distância em 16 segundos.',
      src: '/media/buscafit/demo.mp4',
      poster: '/media/buscafit/poster.webp',
      captions: '/media/buscafit/pt-BR.vtt',
    },
  },
  {
    slug: 'estudos',
    title: 'Estudos da Galega',
    displayTitle: 'Estudos da Galega',
    subtitle: 'Do primeiro simulado à revisão dos erros.',
    summary:
      'Estudos da Galega organiza seis meses de preparação para a área administrativa do MPPE. As telas mostram o primeiro acesso, sem histórico pessoal.',
    problem:
      'Uma lista extensa de matérias deixa duas decisões para cada dia. O que estudar agora e quando voltar ao assunto?',
    solution:
      'O simulado inicial orienta a prática. O cronograma distribui as matérias e o caderno de erros reúne questões para revisar.',
    outcome:
      'A pessoa alterna entre o plano semanal, os exercícios por tema e o acompanhamento do desempenho. O conteúdo é autoral e provisório até a conferência do edital.',
    keywords: ['Educação', 'Web'],
    stack: ['JavaScript', 'Node.js', 'Cloudflare Workers', 'Playwright'],
    features: ['Primeiro acesso', 'Plano semanal', 'Banco de questões'],
    status: 'Aplicativo de estudo · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/estudos-1440.webp',
      alt: 'O painel convida a iniciar o diagnóstico e mostra a rotina antes do primeiro simulado.',
      width: 1440,
      height: 900,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Plano semanal',
        caption:
          'Cada linha relaciona o dia de estudo às matérias previstas para o período.',
        image: {
          src: '/images/projects/cases/estudos-2-1440.webp',
          alt: 'Cada linha relaciona o dia de estudo às matérias previstas para o período.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
      {
        title: 'Banco de questões',
        caption:
          'Os assuntos ficam agrupados em cartões para escolher o próximo exercício.',
        image: {
          src: '/images/projects/cases/estudos-3-1440.webp',
          alt: 'Os assuntos ficam agrupados em cartões para escolher o próximo exercício.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Estudos da Galega',
      description:
        'Primeiro acesso, plano semanal e banco de questões em 16 segundos.',
      src: '/media/estudos/demo.mp4',
      poster: '/media/estudos/poster.webp',
      captions: '/media/estudos/pt-BR.vtt',
    },
  },
  {
    slug: 'viagens',
    title: 'Planejador de viagens',
    displayTitle: 'Planejador de viagens',
    subtitle: 'Do calendário ao roteiro que cabe no celular.',
    summary:
      'A prévia reúne escolha do destino, período, roteiro e despesas. O viajante pode levar o guia salvo para consultar durante a viagem.',
    problem:
      'Datas, lugares e gastos costumam ficar em aplicativos diferentes. Durante o passeio, a conexão pode falhar.',
    solution:
      'O planejamento reúne essas escolhas em uma viagem e permite consultar o guia offline na versão instalável.',
    outcome:
      'A prévia demonstra o planejamento em computador e celular. A marca ainda está em definição e o fluxo apresentado não emite bilhetes.',
    keywords: ['Viagens', 'PWA'],
    stack: ['JavaScript', 'Node.js 24', 'Service Worker', 'PWA'],
    features: ['Destino', 'Datas', 'Modo noturno'],
    status: 'Prévia 0.15 · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/viagens-1440.webp',
      alt: 'A tela inicial reúne origem, destino e período da viagem.',
      width: 1440,
      height: 926,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Datas',
        caption:
          'O calendário apresenta as datas selecionadas antes da confirmação.',
        image: {
          src: '/images/projects/cases/viagens-2-1440.webp',
          alt: 'O calendário apresenta as datas selecionadas antes da confirmação.',
          width: 1440,
          height: 926,
          fit: 'contain',
        },
      },
      {
        title: 'Modo noturno',
        caption:
          'No celular, o formulário ocupa uma coluna e mantém os atalhos na base.',
        image: {
          src: '/images/projects/cases/viagens-3-780.webp',
          alt: 'No celular, o formulário ocupa uma coluna e mantém os atalhos na base.',
          width: 780,
          height: 1688,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Planejador de viagens',
      description: 'Destino, datas e modo noturno em 16 segundos.',
      src: '/media/viagens/demo.mp4',
      poster: '/media/viagens/poster.webp',
      captions: '/media/viagens/pt-BR.vtt',
    },
  },
  {
    slug: 'memorias-edy',
    title: 'Memórias EDY',
    displayTitle: 'Memórias EDY',
    subtitle: 'Uma conversa, cinco formas de encontrá-la no espaço.',
    summary:
      'Memórias EDY apresenta conversas em um mapa 3D. A demonstração reúne 623 conversas fictícias de quatro assistentes.',
    problem:
      'Uma decisão pode estar distribuída em várias conversas, cada uma em uma ferramenta diferente.',
    solution:
      'A busca destaca pontos associados ao termo. Ao mudar a forma do mapa, a pessoa continua explorando o mesmo conjunto de conversas.',
    outcome:
      'O modo de demonstração permite explorar o mapa, a busca e o passeio guiado sem importar históricos pessoais.',
    keywords: ['Visualização', 'Web 3D'],
    stack: ['Three.js', 'WebGL 2', 'JavaScript', 'HTML'],
    features: ['Córtex', 'Passeio guiado', 'Andrômeda'],
    status: 'Demonstração com dados fictícios',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/memorias-edy-1440.webp',
      alt: 'Os pontos formam um cérebro e a legenda separa os quatro assistentes.',
      width: 1440,
      height: 900,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Passeio guiado',
        caption:
          'O passeio aproxima a câmera dos agrupamentos e permite retomar o controle.',
        image: {
          src: '/images/projects/cases/memorias-edy-2-1440.webp',
          alt: 'O passeio aproxima a câmera dos agrupamentos e permite retomar o controle.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
      {
        title: 'Andrômeda',
        caption:
          'Os mesmos registros fictícios se distribuem pelos braços de uma galáxia.',
        image: {
          src: '/images/projects/cases/memorias-edy-3-1440.webp',
          alt: 'Os mesmos registros fictícios se distribuem pelos braços de uma galáxia.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Memórias EDY',
      description: 'Córtex, passeio guiado e Andrômeda em 16 segundos.',
      src: '/media/memorias-edy/demo.mp4',
      poster: '/media/memorias-edy/poster.webp',
      captions: '/media/memorias-edy/pt-BR.vtt',
    },
  },
  {
    slug: 'edy-fx',
    title: 'EDY FX',
    displayTitle: 'FX',
    subtitle: 'Combine dois efeitos com um gesto.',
    summary:
      'O EDY FX acompanha as mãos para posicionar efeitos de luz em uma imagem ou vídeo. As capturas usam a imagem gerada para a demonstração.',
    problem:
      'Quando o efeito acompanha uma mão, ajustar a posição quadro a quadro torna cada ensaio demorado.',
    solution:
      'O rastreamento local posiciona os efeitos. O modo Dupla combina dois poderes e o editor permite rever o enquadramento.',
    outcome:
      'A demonstração funciona com uma foto e sem câmera. Também é possível editar vídeos locais e exportar a composição.',
    keywords: ['Vídeo', 'Gestos'],
    stack: ['React', 'TypeScript', 'MediaPipe', 'Three.js', 'WebGL'],
    features: ['Modo Dupla', 'Editor', 'Batalha'],
    status: 'Estúdio 2.0 · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/edy-fx-1440.webp',
      alt: 'A imagem de demonstração mostra efeitos de cores diferentes em cada mão.',
      width: 1440,
      height: 1062,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Editor',
        caption:
          'A prévia e os controles permitem ajustar o efeito e comparar o resultado.',
        image: {
          src: '/images/projects/cases/edy-fx-2-1440.webp',
          alt: 'A prévia e os controles permitem ajustar o efeito e comparar o resultado.',
          width: 1440,
          height: 1114,
          fit: 'contain',
        },
      },
      {
        title: 'Batalha',
        caption:
          'O modo combina efeitos na cena e mantém a escolha de poderes à direita.',
        image: {
          src: '/images/projects/cases/edy-fx-3-1440.webp',
          alt: 'O modo combina efeitos na cena e mantém a escolha de poderes à direita.',
          width: 1440,
          height: 1062,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de EDY FX',
      description: 'Modo Dupla, editor e Batalha em 16 segundos.',
      src: '/media/edy-fx/demo.mp4',
      poster: '/media/edy-fx/poster.webp',
      captions: '/media/edy-fx/pt-BR.vtt',
    },
  },
  {
    slug: 'lumen',
    title: 'Lúmen 3',
    displayTitle: 'Lúmen 3',
    subtitle: 'Como uma borboleta vira uma nuvem de pontos?',
    summary:
      'O Lúmen 3 transforma imagens em partículas. O editor controla o movimento dos pontos e a passagem entre duas formas.',
    problem:
      'Animar a passagem entre duas imagens exige controlar o que desaparece e o que se forma no lugar.',
    solution:
      'O recorte local isola a figura e a linha do tempo orienta a transformação entre as camadas.',
    outcome:
      'O editor reúne até quatro camadas e permite exportar a animação no navegador. O processamento ocorre no dispositivo.',
    keywords: ['Animação', 'Web'],
    stack: ['Canvas', 'WebCodecs', 'ONNX Runtime Web', 'WebAssembly'],
    features: ['Imagem formada', 'Formação', 'Camadas'],
    status: 'Editor local · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/lumen-1600.webp',
      alt: 'As partículas desenham as asas da borboleta no centro da área de edição.',
      width: 1600,
      height: 1000,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Formação',
        caption:
          'O quadro intermediário revela como a nuvem se aproxima da silhueta.',
        image: {
          src: '/images/projects/cases/lumen-2-1600.webp',
          alt: 'O quadro intermediário revela como a nuvem se aproxima da silhueta.',
          width: 1600,
          height: 1000,
          fit: 'contain',
        },
      },
      {
        title: 'Camadas',
        caption:
          'Uma flor ocupa a área de trabalho enquanto a lateral organiza os elementos da cena.',
        image: {
          src: '/images/projects/cases/lumen-3-1600.webp',
          alt: 'Uma flor ocupa a área de trabalho enquanto a lateral organiza os elementos da cena.',
          width: 1600,
          height: 1000,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Lúmen 3',
      description: 'Veja a borboleta se formar e as camadas de uma flor em 16 segundos.',
      src: '/media/lumen/demo.mp4',
      poster: '/media/lumen/poster.webp',
      captions: '/media/lumen/pt-BR.vtt',
    },
  },
  {
    slug: 'limiar',
    title: 'Limiar',
    displayTitle: 'Limiar',
    subtitle: 'Desenhe no ar e dê volume ao traço.',
    summary:
      'O Limiar é um estúdio espacial para desenhar com as mãos, modelar formas e combinar efeitos em tempo real.',
    problem:
      'É difícil perceber o volume de um desenho enquanto se trabalha em uma superfície plana.',
    solution:
      'O estúdio permite extrudar o desenho, mover elementos em camadas e observar a cena através de portais.',
    outcome:
      'A versão 4.1 reúne fogo, água e gelo em uma cena pronta para experimentar. A câmera é opcional e o reconhecimento de gestos é local.',
    keywords: ['Gestos', 'Web 3D'],
    stack: ['Three.js', 'WebGL 2', 'MediaPipe', 'Node.js'],
    features: ['Elementos', 'Construção', 'Portais'],
    status: 'Estúdio 4.1 · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/limiar-1440.webp',
      alt: 'Fogo, água e gelo aparecem em camadas independentes na mesma cena.',
      width: 1440,
      height: 900,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Construção',
        caption:
          'A vista espacial mostra um cubo com partículas e os controles de criação.',
        image: {
          src: '/images/projects/cases/limiar-2-1440.webp',
          alt: 'A vista espacial mostra um cubo com partículas e os controles de criação.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
      {
        title: 'Portais',
        caption:
          'Dois portais enquadram a forma central durante a exploração da cena.',
        image: {
          src: '/images/projects/cases/limiar-3-1440.webp',
          alt: 'Dois portais enquadram a forma central durante a exploração da cena.',
          width: 1440,
          height: 900,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de Limiar',
      description: 'Elementos, construção e portais em 16 segundos.',
      src: '/media/limiar/demo.mp4',
      poster: '/media/limiar/poster.webp',
      captions: '/media/limiar/pt-BR.vtt',
    },
  },
  {
    slug: 'edflow',
    title: 'EdFlow',
    displayTitle: 'EdFlow',
    subtitle: 'O que acontece depois de dizer “pode executar”?',
    summary:
      'O EdFlow explorou uma interface para acompanhar tarefas no Chrome a partir de um atalho de voz no Windows.',
    problem:
      'Depois de emitir um comando, a pessoa precisa saber se a ação chegou ao navegador e qual foi o resultado.',
    solution:
      'Um painel mostra o comando e o histórico. No ensaio, uma entrada de texto simulou o ditado e o navegador preencheu um formulário fictício.',
    outcome:
      'O protótipo demonstrou a confirmação visual da tarefa. A execução por voz não atingiu a confiabilidade necessária para uso diário e o desenvolvimento foi encerrado.',
    keywords: ['Automação', 'Windows'],
    stack: ['Python', 'Tkinter', 'Playwright', 'JavaScript'],
    features: ['Painel escuro', 'Tema claro', 'Janela estreita'],
    status: 'Protótipo encerrado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/edflow-1410.webp',
      alt: 'O comando, o monitor e a conversa dividem a mesma janela.',
      width: 1410,
      height: 1064,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'Tema claro',
        caption:
          'A versão clara mantém o histórico ao lado da área de comando.',
        image: {
          src: '/images/projects/cases/edflow-2-1410.webp',
          alt: 'A versão clara mantém o histórico ao lado da área de comando.',
          width: 1410,
          height: 1064,
          fit: 'contain',
        },
      },
      {
        title: 'Janela estreita',
        caption:
          'Os módulos passam para uma coluna quando o espaço disponível diminui.',
        image: {
          src: '/images/projects/cases/edflow-3-390.webp',
          alt: 'Os módulos passam para uma coluna quando o espaço disponível diminui.',
          width: 390,
          height: 1614,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de EdFlow',
      description:
        'Painel escuro, tema claro e janela estreita em 16 segundos.',
      src: '/media/edflow/demo.mp4',
      poster: '/media/edflow/poster.webp',
      captions: '/media/edflow/pt-BR.vtt',
    },
  },
  {
    slug: 'edy-wallpapers',
    title: 'EDY Wallpapers',
    displayTitle: 'Wallpapers',
    subtitle: 'A Queda e Fio do Eclipse em papéis de parede interativos.',
    summary:
      'Em A Queda, um clique abre as asas de uma figura e reinicia a descida da outra. Em Fio do Eclipse, o ponteiro desloca os caracteres e um clique rompe o fio entre as duas figuras.',
    problem:
      'Esticar uma cena horizontal em um monitor vertical corta partes importantes da composição.',
    solution:
      'Cada obra tem enquadramentos próprios para telas deitadas e em pé, com interações independentes em cada monitor.',
    outcome:
      'As duas obras estão disponíveis nas paletas original e Noite. Fio do Eclipse se recompõe em cerca de sete segundos e respeita a preferência por movimento reduzido.',
    keywords: ['Arte digital', 'Desktop'],
    stack: ['JavaScript', 'WebGL 2', 'Canvas 2D', 'Node.js', 'FFmpeg', 'Lively Wallpaper'],
    features: [
      'Interações independentes em cada monitor',
      'Composições horizontais e verticais',
      'Paletas original e Noite',
    ],
    status: 'Coleção local · Código fechado',
    noIndex: true,
    links: [],
    image: {
      src: '/images/projects/covers/edy-wallpapers-1600.webp',
      alt: 'A lua e as figuras em violeta ocupam a composição horizontal da edição Noite.',
      width: 1600,
      height: 900,
      fit: 'contain',
    },
    caseGallery: [
      {
        title: 'A Queda · Original',
        caption:
          'O vermelho das asas destaca a descida na primeira versão de A Queda.',
        image: {
          src: '/images/projects/cases/edy-wallpapers-2-960.webp',
          alt: 'O vermelho das asas destaca a descida na primeira versão de A Queda.',
          width: 960,
          height: 540,
          fit: 'contain',
        },
      },
      {
        title: 'Fio do Eclipse · Noite',
        caption: 'A segunda obra recebe a mesma paleta violeta da coleção.',
        image: {
          src: '/images/projects/cases/edy-wallpapers-3-1600.webp',
          alt: 'A segunda obra recebe a mesma paleta violeta da coleção.',
          width: 1600,
          height: 900,
          fit: 'contain',
        },
      },

      {
        title: 'Fio do Eclipse · Original',
        caption: 'O fio luminoso une as mãos das duas figuras abaixo do eclipse.',
        image: {
          src: '/images/projects/covers/fio-do-eclipse-1600.webp',
          alt: 'Duas figuras aladas sob um eclipse em tons de cobre.',
          width: 1600,
          height: 900,
          fit: 'contain',
        },
      },
      {
        title: 'Ruptura',
        caption:
          'Captura durante a dispersão das partículas após o clique no fio.',
        image: {
          src: '/images/projects/cases/fio-do-eclipse-2-1600.webp',
          alt: 'Captura durante a dispersão das partículas após o clique no fio.',
          width: 1600,
          height: 900,
          fit: 'contain',
        },
      },
      {
        title: 'Composição vertical',
        caption:
          'A distância entre as figuras muda para manter o eclipse e o fio visíveis em pé.',
        image: {
          src: '/images/projects/cases/fio-do-eclipse-3-1080.webp',
          alt: 'A distância entre as figuras muda para manter o eclipse e o fio visíveis em pé.',
          width: 1080,
          height: 1920,
          fit: 'contain',
        },
      },
    ],
    demo: {
      title: 'Demonstração de EDY Wallpapers',
      description:
        'Compare as duas versões de A Queda e veja Fio do Eclipse na edição Noite.',
      src: '/media/edy-wallpapers/demo.mp4',
      poster: '/media/edy-wallpapers/poster.webp',
      captions: '/media/edy-wallpapers/pt-BR.vtt',
    },
    extraDemos: [
      {
        id: 'fio-do-eclipse',
        title: 'Fio do Eclipse',
        description:
          'Veja o fio se romper, as figuras se dispersarem e a cena se adaptar a uma tela vertical.',
        src: '/media/fio-do-eclipse/demo.mp4',
        poster: '/media/fio-do-eclipse/poster.webp',
        captions: '/media/fio-do-eclipse/pt-BR.vtt',
      },
    ],
  },
];
