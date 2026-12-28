/* =========================================================================
   CONFIGURAÇÃO GERAL
   -------------------------------------------------------------------------
   whatsapp      → número que recebe as conversas (só dígitos, com 55 + DDD)
   O CRM com todos os leads fica em /admin.
   ========================================================================= */
window.CONFIG = {
  marca: "JBI Imóveis",
  whatsapp: "5521996903909",   // número que recebe as conversas do botão de WhatsApp (Rafael)
  consultores: [
    { nome: "Carla Jansen", telefone: "5521983799691" },
    { nome: "Rafael Bodas", telefone: "5521996903909" }
  ]
};

/* =========================================================================
   FAIXAS DE PREÇO (valores em reais)
   ========================================================================= */
window.FAIXAS = [
  { id: "ate-600",   label: "Até R$ 600 mil",         min: 0,         max: 600000 },
  { id: "600-1m",    label: "R$ 600 mil a R$ 1 mi",   min: 600000,    max: 1000000 },
  { id: "1m-2m",     label: "R$ 1 mi a R$ 2 mi",      min: 1000000,   max: 2000000 },
  { id: "acima-2m",  label: "Acima de R$ 2 mi",       min: 2000000,   max: Infinity }
];

/* =========================================================================
   TIPOLOGIAS (filtro da home)
   ========================================================================= */
window.MOMENTOS = [
  { id: "pronto", label: "Pronto para morar" },
  { id: "planta", label: "Na planta" }
];

window.TIPOLOGIAS = [
  { id: "studio",    label: "Studio" },
  { id: "1q",        label: "1 quarto" },
  { id: "2q",        label: "2 quartos" },
  { id: "3q",        label: "3 quartos" },
  { id: "4q",        label: "4 quartos" },
  { id: "5q",        label: "5 quartos" },
  { id: "6q",        label: "6 quartos" },
  { id: "garden",    label: "Garden" },
  { id: "cobertura", label: "Cobertura" },
  { id: "casa",      label: "Casa" },
  { id: "loja",      label: "Loja" }
];

/* =========================================================================
   MOSAICO DA ENTRADA (fotos flutuantes no topo da home)
   Até 6 fotos de tipos diferentes; cada uma leva à página do empreendimento.
   "r" é a leve inclinação em graus.
   ========================================================================= */
window.HERO_MOSAICO = [
  { slug: "coupe-tower", src: "img/e/coupe-tower/00.webp", r: -2 },
  { slug: "woods", src: "img/e/woods/02.webp", r: 1.5 },
  { slug: "wave-by-yoo", src: "img/e/wave-by-yoo/15.webp", r: -1 },
  { slug: "endless", src: "img/e/endless/10.webp", r: 2.5 },
  { slug: "latitud", src: "img/e/latitud/09.webp", r: -2.5 },
  { slug: "orygem", src: "img/e/orygem/13.webp", r: 3 }
];

/* =========================================================================
   EMPREENDIMENTOS
   -------------------------------------------------------------------------
   ATENÇÃO: os campos "preco" das unidades são VALORES DE REFERÊNCIA PARA
   TESTE (os books não trazem preço). Ajuste com a tabela de vendas real.
   Para incluir um empreendimento novo, copie um bloco e troque os dados;
   as imagens ficam em /img.
   ========================================================================= */
window.EMPREENDIMENTOS = [
  {
    slug: "in-the-park",
    status: "lancamento",
    entrega: "Maio de 2029",
    nome: "In The Park",
    assinatura: "Cidade Jardim",
    incorporadora: "RJZ Cyrela e Leblon Realty",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Av. Vice-Presidente José Alencar, 1.245 – Barra Olímpica, Rio de Janeiro",
    chamada: "Studios, sala e quarto e 3 quartos dentro do bairro planejado Cidade Jardim, com pool houses debruçadas no Parque Linear.",
    descricao: "Dois edifícios (Boulevard e Park) num terreno de 14.664 m², com 6 mil m² de lazer e acesso a toda a estrutura do Cidade Jardim: parques, ciclovias, 5 quadras de tênis, campos society e a Jardineira que leva os moradores à praia todos os dias. Unidades compactas e eficientes, pensadas também para quem investe.",
    cor: "#2F6B4F",
    tema: {"escuro": "#1F3D2E", "acento": "#D2BC86"},
    pitch: {
          "titulo": "Acorde com o parque na porta de casa.",
          "desejos": [
                {
                      "t": "Um bairro inteiro como quintal",
                      "d": "Ciclovias, praças, quadras de tênis e campos society do Cidade Jardim fazem parte da sua rotina."
                },
                {
                      "t": "Pool houses de frente para o verde",
                      "d": "Lazer de 6 mil m² debruçado sobre o Parque Linear, para receber amigos sem sair do condomínio."
                },
                {
                      "t": "Compacto, eficiente e rentável",
                      "d": "Studios, opção sala e quarto e plantas de 3 quartos pensados para morar bem ou alugar com facilidade."
                }
          ],
          "escassez": "Apenas dois edifícios dentro do bairro planejado mais desejado da Barra Olímpica.",
          "urgencia": "Os studios são a tipologia mais procurada por investidores e costumam sair primeiro na tabela de lançamento.",
          "fomo": "Quem comprou no início do Cidade Jardim viu o bairro se valorizar a cada novo empreendimento. A próxima etapa começa agora.",
          "local": "No coração do Cidade Jardim, na Barra Olímpica: um bairro planejado com segurança, áreas verdes e transporte próprio para a praia, a poucos minutos do Shopping Metropolitano e do BarraShopping."
    },
    capa: "img/e/in-the-park/capa.webp",
    localFoto: "img/e/in-the-park/local.webp",
    plantas: [{"src": "img/e/in-the-park/planta-0.webp", "tipo": "Studio ou sala e quarto"}, {"src": "img/e/in-the-park/planta-1.webp", "tipo": "Studio ou sala e quarto"}],
    galeria: [
      {"src": "img/e/in-the-park/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/in-the-park/01.webp", "legenda": "Cidade Jardim ao entardecer", "cat": "vista"},
      {"src": "img/e/in-the-park/02.webp", "legenda": "Vista aérea do bairro", "cat": "vista"},
      {"src": "img/e/in-the-park/03.webp", "legenda": "Piscinas vistas de cima", "cat": "lazer"},
      {"src": "img/e/in-the-park/04.webp", "legenda": "Piscina", "cat": "lazer"},
      {"src": "img/e/in-the-park/05.webp", "legenda": "Pool house", "cat": "lazer"},
      {"src": "img/e/in-the-park/06.webp", "legenda": "Lounge", "cat": "lazer"},
      {"src": "img/e/in-the-park/07.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/in-the-park/08.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/in-the-park/09.webp", "legenda": "Espaço jogos", "cat": "lazer"},
      {"src": "img/e/in-the-park/10.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/in-the-park/11.webp", "legenda": "Quadra de areia", "cat": "lazer"},
      {"src": "img/e/in-the-park/12.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/in-the-park/13.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/in-the-park/14.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/in-the-park/15.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/in-the-park/16.webp", "legenda": "Sala e cozinha", "cat": "apto"},
      {"src": "img/e/in-the-park/17.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/in-the-park/18.webp", "legenda": "Quarto", "cat": "apto"}
    ],
    destaques: ["6 mil m² de lazer", "Bairro planejado", "Airbnb-friendly", "Transporte para metrô e praia"],
    unidades: [
      { tipo: "studio", nome: "Studio", area: "33 m²", preco: 455389 },
      { tipo: "1q", nome: "Sala e quarto", area: "36 m²", preco: 477068 },
      { tipo: "3q", nome: "3 quartos", area: "64 a 65 m²", preco: 770727 },
      { tipo: "2q", nome: "2 quartos", area: "54 a 55 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Pool houses no Parque Linear", "Piscinas com deck molhado", "Spa descoberto",
      "Lounge festas", "Espaço gourmet", "Churrasqueira", "Fitness", "Massagem",
      "Espaço jogos", "Brinquedoteca kids e baby", "Playground", "Quadra de areia",
      "Quadra poliesportiva", "Bicicletário"
    ],
    proximidades: [
      "Parque Linear e ciclovias do Cidade Jardim",
      "Complexo esportivo com 5 quadras de tênis e 2 campos society",
      "Jardineira Cidade Jardim até a Praia da Barra",
      "Shopping Metropolitano Barra",
      "BarraShopping",
      "Riocentro"
    ]
  },
  {
    slug: "we-barra-living",
    status: "lancamento",
    entrega: "Maio e agosto de 2029",
    nome: "WE",
    assinatura: "Barra Living",
    incorporadora: "Living (Grupo Cyrela) e Leblon Realty",
    bairro: "Barra da Tijuca · Av. das Américas",
    endereco: "Av. das Américas, 12.800 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos, gardens e coberturas inspirados nos hotéis W, a um minuto da Av. das Américas.",
    descricao: "Cinco edifícios (Miami, Roma, Maldivas, Dubai e Ibiza) com mais de 5 mil m² de lazer, rooftop com sky lounge e sky gourmet, wellness spa e piscina de raia de 25 m. Plantas de 83 m² a 232 m², com opções de garden com piscina e coberturas duplex e lineares.",
    cor: "#9A6A3A",
    tema: {"escuro": "#3A2A1C", "acento": "#D4A56A"},
    pitch: {
          "titulo": "A sofisticação dos hotéis W, todos os dias.",
          "desejos": [
                {
                      "t": "Rooftop com sky lounge",
                      "d": "Fim de tarde com vista da Barra, sky gourmet e piscina no alto do edifício."
                },
                {
                      "t": "Wellness de hotel cinco estrelas",
                      "d": "Spa, massagem, yoga e pilates para cuidar de você sem sair de casa."
                },
                {
                      "t": "Gardens com piscina privativa",
                      "d": "Plantas com terraço e piscina, ou coberturas duplex para quem quer espaço de verdade."
                }
          ],
          "escassez": "A tipologia de 2 quartos já esgotou. Restam opções de 3 e 4 quartos, gardens e coberturas.",
          "urgencia": "Quando uma tipologia esgota, a procura migra para as próximas. As melhores posições de 3 e 4 quartos estão saindo agora.",
          "fomo": "Quem deixou para depois perdeu os 2 quartos. Não deixe a planta que você quer ir pelo mesmo caminho.",
          "local": "Na Av. das Américas, 12.800, com estação do BRT a 1 minuto, supermercados a 2 minutos, escolas como Escola Parque e Pensi a 5 minutos e as praias da Reserva e da Barra a 10 minutos."
    },
    capa: "img/e/we-barra-living/capa.webp",
    localFoto: "img/e/we-barra-living/local.webp",
    plantas: [{"src": "img/e/we-barra-living/planta-0.webp", "tipo": "4 quartos"}, {"src": "img/e/we-barra-living/planta-1.webp", "tipo": "4 quartos e cobertura linear 3 suítes"}, {"src": "img/e/we-barra-living/planta-2.webp", "tipo": "Cobertura duplex 3 quartos"}, {"src": "img/e/we-barra-living/planta-3.webp", "tipo": "Cobertura duplex 4 quartos"}, {"src": "img/e/we-barra-living/planta-4.webp", "tipo": "2 quartos · 100% vendido"}],
    galeria: [
      {"src": "img/e/we-barra-living/00.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/we-barra-living/01.webp", "legenda": "Fachada ao anoitecer", "cat": "fachada"},
      {"src": "img/e/we-barra-living/02.webp", "legenda": "Piscina com deck molhado", "cat": "lazer"},
      {"src": "img/e/we-barra-living/03.webp", "legenda": "Pool bar", "cat": "lazer"},
      {"src": "img/e/we-barra-living/04.webp", "legenda": "Pool house", "cat": "lazer"},
      {"src": "img/e/we-barra-living/05.webp", "legenda": "Lounge WE", "cat": "lazer"},
      {"src": "img/e/we-barra-living/06.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/we-barra-living/07.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/we-barra-living/08.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/we-barra-living/09.webp", "legenda": "Alameda", "cat": "lazer"},
      {"src": "img/e/we-barra-living/10.webp", "legenda": "Sky lounge no rooftop", "cat": "vista"},
      {"src": "img/e/we-barra-living/11.webp", "legenda": "Sky gourmet", "cat": "vista"},
      {"src": "img/e/we-barra-living/12.webp", "legenda": "Vista aérea do lazer", "cat": "vista"},
      {"src": "img/e/we-barra-living/13.webp", "legenda": "Varanda com vista", "cat": "apto"},
      {"src": "img/e/we-barra-living/14.webp", "legenda": "Varanda à noite", "cat": "apto"},
      {"src": "img/e/we-barra-living/15.webp", "legenda": "Sala ampliada", "cat": "apto"},
      {"src": "img/e/we-barra-living/16.webp", "legenda": "Suíte", "cat": "apto"},
      {"src": "img/e/we-barra-living/17.webp", "legenda": "Garden com piscina", "cat": "apto"}
    ],
    destaques: ["5.254 m² de lazer", "Rooftop sky lounge", "Gardens e coberturas", "BRT a 1 min"],
    unidades: [
      { tipo: "2q", nome: "2 quartos", area: "63 a 70 m²", preco: null, vendido: true },
      { tipo: "3q", nome: "3 quartos", area: "83 a 84 m²", preco: 939904 },
      { tipo: "4q", nome: "4 quartos", area: "100 a 118 m²", preco: 1095263 },
      { tipo: "garden", nome: "Garden 2 suítes e 4 quartos", area: "106 a 184 m²", preco: 983755 },
      { tipo: "cobertura", nome: "Cobertura duplex", area: "126 a 199 m²", preco: 1479265 }
    ],
    lazer: [
      "Piscina adulto raia 25 m", "Piscina com deck molhado", "Piscina infantil", "Pool house",
      "Pool bar", "Lounge WE", "Salão de festas", "Espaço gourmet", "Space family",
      "Churrasqueira gourmet", "Jogos adulto", "Espaço games", "Brinquedoteca", "Playground",
      "Quadra recreativa", "Fitness", "Sala de pilates", "Wellness spa", "Massagem",
      "Espaço yoga", "Coworking", "Espaço blogger", "Sky lounge", "Sky gourmet",
      "Pet care", "Minimarket"
    ],
    proximidades: [
      "Av. das Américas e Estação BRT – 1 min",
      "Supermarket – 2 min · Hortifruti – 3 min",
      "Bodytech – 4 min · Campo de golfe – 5 min",
      "Escola Parque e Pensi – 5 min",
      "Vogue Square e Rio Design Barra – 8 min",
      "Praia da Reserva – 9 min · Praia da Barra – 10 min",
      "Hospital Rio Barra – 9 min · Barra D'Or – 12 min"
    ]
  },
  {
    slug: "ox-park",
    status: "obras",
    entrega: "Fevereiro de 2028",
    nome: "OX",
    assinatura: "Park Design by EDSA",
    incorporadora: "RJZ Cyrela e J. Safra Properties",
    bairro: "Barra da Tijuca · Park Design by EDSA",
    endereco: "Via 4 do PAA 8997, 1.500 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos, gardens e coberturas em 55 mil m² de terreno para apenas 152 unidades.",
    descricao: "Parque privativo de 7.700 m² assinado pela EDSA (Atlantis, Madinat Jumeirah), área preservada in natura com mais de 19 mil m² e 11 mil m² de lazer com piscina de raia de 50 m, aqua park e cabanas privativas. Quatro edifícios (Breeze, Sky, Air e Wind) com plantas de 132 m² a 345 m².",
    cor: "#3E5A4A",
    tema: {"escuro": "#24332B", "acento": "#CFA67C"},
    pitch: {
          "titulo": "Um parque privativo assinado por quem desenhou Atlantis e Dubai.",
          "desejos": [
                {
                      "t": "Parque de 7.700 m² by EDSA",
                      "d": "O mesmo escritório de Atlantis e Madinat Jumeirah desenhou o seu quintal."
                },
                {
                      "t": "Natureza preservada ao redor",
                      "d": "Mais de 19 mil m² de área in natura e 11 mil m² de lazer a céu aberto."
                },
                {
                      "t": "Piscina de 50 m e cabanas",
                      "d": "Raia olímpica, aqua park e cabanas privativas com piscina e churrasqueira."
                }
          ],
          "escassez": "Apenas 152 unidades em 55 mil m² de terreno. Exclusividade que não se repete.",
          "urgencia": "Gardens e coberturas são poucas por edifício e concentram a maior procura.",
          "fomo": "Projetos com essa densidade e esse paisagismo raramente voltam a ser lançados na Barra. Quem fica de fora não encontra outro igual.",
          "local": "Na Barra da Tijuca, com acesso pela Via 4 e transporte para o metrô Jardim Oceânico, perto das praias da Barra e da Reserva e dos principais colégios e shoppings."
    },
    capa: "img/e/ox-park/capa.webp",
    localFoto: "img/e/ox-park/local.webp",
    plantas: [{"src": "img/e/ox-park/planta-0.webp", "tipo": "Garden 3 quartos"}, {"src": "img/e/ox-park/planta-1.webp", "tipo": "Garden 3 quartos"}, {"src": "img/e/ox-park/planta-2.webp", "tipo": "Apartamento 3 quartos"}, {"src": "img/e/ox-park/planta-3.webp", "tipo": "Cobertura duplex 4 suítes"}],
    galeria: [
      {"src": "img/e/ox-park/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/ox-park/01.webp", "legenda": "Fachadas e lazer", "cat": "fachada"},
      {"src": "img/e/ox-park/02.webp", "legenda": "Parque by EDSA", "cat": "vista"},
      {"src": "img/e/ox-park/03.webp", "legenda": "Pôr do sol sobre o parque", "cat": "vista"},
      {"src": "img/e/ox-park/04.webp", "legenda": "Vista noturna do lazer", "cat": "vista"},
      {"src": "img/e/ox-park/05.webp", "legenda": "Piscina de raia de 50 m", "cat": "lazer"},
      {"src": "img/e/ox-park/06.webp", "legenda": "Piscina recreativa", "cat": "lazer"},
      {"src": "img/e/ox-park/07.webp", "legenda": "Aqua park", "cat": "lazer"},
      {"src": "img/e/ox-park/08.webp", "legenda": "Cabana OX", "cat": "lazer"},
      {"src": "img/e/ox-park/09.webp", "legenda": "Quadra de tênis", "cat": "lazer"},
      {"src": "img/e/ox-park/10.webp", "legenda": "Quadra de areia", "cat": "lazer"},
      {"src": "img/e/ox-park/11.webp", "legenda": "Churrasqueira ao ar livre", "cat": "lazer"},
      {"src": "img/e/ox-park/12.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/ox-park/13.webp", "legenda": "Espaço games", "cat": "lazer"},
      {"src": "img/e/ox-park/14.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/ox-park/15.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/ox-park/16.webp", "legenda": "Sala com vista", "cat": "apto"},
      {"src": "img/e/ox-park/17.webp", "legenda": "Sala integrada", "cat": "apto"},
      {"src": "img/e/ox-park/18.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/ox-park/19.webp", "legenda": "Cobertura com piscina", "cat": "apto"}
    ],
    destaques: ["Apenas 152 unidades", "Parque privativo de 7.700 m²", "Piscina de 50 m", "19 mil m² preservados"],
    unidades: [
      { tipo: "3q", nome: "3 quartos", area: "132 a 133 m²", preco: null, vendido: true },
      { tipo: "4q", nome: "4 quartos", area: "172 m²", preco: 3186151 },
      { tipo: "garden", nome: "Garden 3 e 4 quartos", area: "228 a 288 m²", preco: 2943430 },
      { tipo: "cobertura", nome: "Cobertura duplex 4 suítes", area: "311 m²", preco: 5350857 }
    ],
    lazer: [
      "Parque privativo by EDSA", "Área preservada in natura", "Piscina de raia 50 m",
      "Piscina recreativa", "Aqua park", "Piscina infantil", "Spa", "Cabanas OX",
      "OX bar", "Churrasqueira gourmet", "Churrasqueira ao ar livre", "Quadra de tênis",
      "Quadra de areia (beach tennis e futevôlei)", "Futmesa", "Academia ao ar livre",
      "Park track", "Parkinho", "Pet park", "Redário", "Praça de encontro",
      "Fitness", "Espaço gourmet", "Espaço games", "Coworking"
    ],
    proximidades: [
      "Transporte para a Estação de Metrô Jardim Oceânico",
      "Acesso pela Via 4, a poucos minutos da Av. das Américas",
      "Praias da Barra e da Reserva",
      "Shoppings e colégios da Barra da Tijuca"
    ]
  },
  {
    slug: "coupe-tower",
    status: "obras",
    entrega: "Janeiro de 2029",
    nome: "Coupé Tower",
    assinatura: "Barra da Tijuca",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Praia da Barra",
    endereco: "Av. Antônio Evaristo de Moraes – Barra da Tijuca, Rio de Janeiro",
    chamada: "Torre de 30 andares com vista para o mar: de 2 suítes a coberturas lineares de até 275 m².",
    descricao: "Dois edifícios (Coupé, com 30 pavimentos, e Cabriolet) somando 170 unidades, com consultoria de engenharia da Porsche Consulting e paisagismo de Benedito Abbud. Lazer com spa, Coupé Bar, Coupé Lounge no 18º andar, beach set, recarga para carros elétricos e bikes elétricas compartilhadas.",
    cor: "#8C6A4F",
    tema: {"escuro": "#1A1D22", "acento": "#C49268"},
    pitch: {
          "titulo": "Viva acima de tudo, de frente para o mar.",
          "desejos": [
                {
                      "t": "Vista para o mar da Barra",
                      "d": "Varandas amplas com o horizonte azul como paisagem permanente."
                },
                {
                      "t": "Engenharia com Porsche Consulting",
                      "d": "Precisão de quem entende de alta performance, aplicada à construção."
                },
                {
                      "t": "Coupé Lounge no 18º andar",
                      "d": "Spa, bar e lounge com vista, além de recarga para carros elétricos."
                }
          ],
          "escassez": "170 unidades em dois edifícios. As coberturas lineares são poucas e muito disputadas.",
          "urgencia": "Os andares altos com vista livre para o mar costumam ser os primeiros a sair.",
          "fomo": "Vista definitiva para o mar na Barra é cada vez mais rara. Quem espera acaba escolhendo o que sobrou.",
          "local": "Na Av. Antônio Evaristo de Moraes, Barra da Tijuca, perto da praia e da orla da Av. Lúcio Costa, com acesso rápido à Av. das Américas."
    },
    capa: "img/e/coupe-tower/capa.webp",
    localFoto: "img/e/coupe-tower/local.webp",
    plantas: [{"src": "img/e/coupe-tower/planta-0.webp", "tipo": "2 e 3 quartos"}, {"src": "img/e/coupe-tower/planta-1.webp", "tipo": "2 quartos"}, {"src": "img/e/coupe-tower/planta-2.webp", "tipo": "Cobertura linear 3 suítes"}, {"src": "img/e/coupe-tower/planta-3.webp", "tipo": "4 suítes"}],
    galeria: [
      {"src": "img/e/coupe-tower/00.webp", "legenda": "Coupé Tower", "cat": "fachada"},
      {"src": "img/e/coupe-tower/01.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/coupe-tower/02.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/coupe-tower/03.webp", "legenda": "Lounge com vista", "cat": "vista"},
      {"src": "img/e/coupe-tower/04.webp", "legenda": "Vista para o mar", "cat": "vista"},
      {"src": "img/e/coupe-tower/05.webp", "legenda": "Piscina", "cat": "lazer"},
      {"src": "img/e/coupe-tower/06.webp", "legenda": "Piscina e jardins", "cat": "lazer"},
      {"src": "img/e/coupe-tower/07.webp", "legenda": "Coupé Bar", "cat": "lazer"},
      {"src": "img/e/coupe-tower/08.webp", "legenda": "Coupé Lounge", "cat": "lazer"},
      {"src": "img/e/coupe-tower/09.webp", "legenda": "Jardim coberto", "cat": "lazer"},
      {"src": "img/e/coupe-tower/10.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/coupe-tower/11.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/coupe-tower/12.webp", "legenda": "Quadra", "cat": "lazer"},
      {"src": "img/e/coupe-tower/13.webp", "legenda": "Lounge externo à noite", "cat": "lazer"},
      {"src": "img/e/coupe-tower/14.webp", "legenda": "Varanda com vista para o mar", "cat": "apto"},
      {"src": "img/e/coupe-tower/15.webp", "legenda": "Sala com vista", "cat": "apto"},
      {"src": "img/e/coupe-tower/16.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/coupe-tower/17.webp", "legenda": "Suíte", "cat": "apto"},
      {"src": "img/e/coupe-tower/18.webp", "legenda": "Cobertura com piscina", "cat": "apto"},
      {"src": "img/e/coupe-tower/19.webp", "legenda": "Piscina da cobertura", "cat": "apto"}
    ],
    destaques: ["Vista para o mar", "170 unidades", "Engenharia com Porsche Consulting", "Recarga para carro elétrico"],
    unidades: [
      { tipo: "2q", nome: "2 quartos / 2 suítes", area: "84 a 88 m²", preco: 2314381 },
      { tipo: "3q", nome: "3 quartos e 3 suítes", area: "128 a 146 m²", preco: 3321273 },
      { tipo: "4q", nome: "4 quartos / 4 suítes", area: "225 a 246 m²", preco: 8165194 },
      { tipo: "cobertura", nome: "Cobertura linear", area: "186 m²", preco: 5498824 }
    ],
    lazer: [
      "Piscina adulto", "Piscina infantil", "Spa", "Massagem", "Fitness", "Coupé Bar",
      "Coupé Lounge (18º andar)", "Party space", "Game space", "Games outdoor", "Beach set",
      "Quadra", "Playground", "Jardins e espelhos d'água", "Lobby com pé-direito duplo",
      "Recarga para carros elétricos", "Bikes elétricas compartilhadas", "Wi-fi nas áreas comuns"
    ],
    proximidades: [
      "Praia da Barra da Tijuca",
      "Av. Lúcio Costa e orla",
      "Shoppings e serviços da Barra",
      "Acesso rápido à Av. das Américas"
    ]
  },
  {
    slug: "orygem",
    status: "pronto",
    entrega: "Pronto para morar",
    nome: "Orygem",
    assinatura: "Acqua Home",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Av. Cândido Portinari",
    endereco: "Av. Cândido Portinari, 170 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos e coberturas em um lazer de água inspirado nos beach clubs internacionais.",
    descricao: "Quatro edifícios (Navagio, Tulum, Sancho e Venice) com arquitetura de Carlos Rossi e paisagismo de Benedito Abbud. O coração do projeto são as piscinas que se espalham entre ilhas de vegetação: piscina de 50 m, prainha, acqua play e pool houses com piscina própria.",
    cor: "#2E7C8C",
    tema: {"escuro": "#1E2A2E", "acento": "#CDA86E"},
    pitch: {
          "titulo": "Um beach club particular no seu condomínio.",
          "desejos": [
                {
                      "t": "Piscina de 50 m e prainha",
                      "d": "Águas que se espalham entre ilhas de vegetação, como nos beach clubs internacionais."
                },
                {
                      "t": "Pool houses com piscina",
                      "d": "Espaços privativos para celebrar com quem você ama."
                },
                {
                      "t": "Assinatura de Carlos Rossi e Benedito Abbud",
                      "d": "Arquitetura e paisagismo de nomes que definem o alto padrão."
                }
          ],
          "escassez": "Quatro edifícios com plantas de 3 e 4 quartos e coberturas de até 378 m².",
          "urgencia": "As coberturas são poucas por edifício e são as primeiras a ser reservadas.",
          "fomo": "Um lazer de água desse tamanho não cabe em qualquer terreno. Quando ele for vendido, não haverá outro igual por perto.",
          "local": "Na Av. Cândido Portinari, 170, Barra da Tijuca, com acesso fácil à Av. das Américas, ao Parque Olímpico, a shoppings e colégios."
    },
    capa: "img/e/orygem/capa.webp",
    localFoto: "img/e/orygem/local.webp",
    plantas: [{"src": "img/e/orygem/planta-0.webp", "tipo": "3 quartos"}, {"src": "img/e/orygem/planta-1.webp", "tipo": "3 quartos"}, {"src": "img/e/orygem/planta-2.webp", "tipo": "3 suítes"}],
    galeria: [
      {"src": "img/e/orygem/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/orygem/01.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/orygem/02.webp", "legenda": "Vista aérea do lazer", "cat": "vista"},
      {"src": "img/e/orygem/03.webp", "legenda": "Lazer à noite", "cat": "vista"},
      {"src": "img/e/orygem/04.webp", "legenda": "Piscinas entre ilhas de vegetação", "cat": "lazer"},
      {"src": "img/e/orygem/05.webp", "legenda": "Prainha", "cat": "lazer"},
      {"src": "img/e/orygem/06.webp", "legenda": "Piscina vista de cima", "cat": "lazer"},
      {"src": "img/e/orygem/07.webp", "legenda": "Pool house", "cat": "lazer"},
      {"src": "img/e/orygem/08.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/orygem/09.webp", "legenda": "Quadra de tênis", "cat": "lazer"},
      {"src": "img/e/orygem/10.webp", "legenda": "Salão de jogos", "cat": "lazer"},
      {"src": "img/e/orygem/11.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/orygem/12.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/orygem/13.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/orygem/14.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/orygem/15.webp", "legenda": "Varanda", "cat": "apto"},
      {"src": "img/e/orygem/16.webp", "legenda": "Terraço da cobertura", "cat": "apto"},
      {"src": "img/e/orygem/17.webp", "legenda": "Sala integrada", "cat": "apto"},
      {"src": "img/e/orygem/18.webp", "legenda": "Living da cobertura", "cat": "apto"}
    ],
    destaques: ["Piscina de 50 m", "Pool houses com piscina", "Paisagismo Benedito Abbud", "Quadra de tênis"],
    unidades: [
      { tipo: "3q", nome: "3 quartos", area: "124 a 126 m²", preco: 1889652 },
      { tipo: "4q", nome: "4 quartos", area: "188 a 191 m²", preco: 2905295 },
      { tipo: "cobertura", nome: "Cobertura", area: "184 a 378 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Piscina de 50 m", "Prainha", "Deck molhado", "Solarium", "Piscina infantil", "Acqua play",
      "Pool houses com piscina", "Bar da piscina", "Gazebos", "Repouso", "Sauna úmida",
      "Sala de massagem", "Fitness", "Espaço crossfit", "Quadra de tênis", "Quadra poliesportiva",
      "Salões de festas", "Terraço festas", "Espaço gourmet", "Jogos", "Sala multiuso",
      "Playgrounds", "Pet place"
    ],
    proximidades: [
      "Av. das Américas",
      "Shoppings e colégios da Barra da Tijuca",
      "Praia da Barra",
      "Parque Olímpico"
    ]
  },
  {
    slug: "majestic",
    status: "obras",
    entrega: "Ed. Topázio: julho de 2027",
    nome: "Majestic",
    assinatura: "Cidade Jardim",
    incorporadora: "Carvalho Hosken e RJZ Cyrela",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Cidade Jardim, Av. Embaixador Abelardo Bueno – Barra Olímpica, Rio de Janeiro",
    chamada: "Apartamentos de 4 suítes e coberturas com piscina de até 343 m² no bairro planejado Cidade Jardim.",
    descricao: "Condomínio de alto padrão dentro do Cidade Jardim, ao lado do Shopping Metropolitano. Lobbies monumentais, piscina estrelada de 50 m com iluminação noturna, spa com hidromassagem e saunas, salões por faixa etária e concierge. Todas as coberturas têm piscina.",
    cor: "#B08D3E",
    tema: {"escuro": "#3B3220", "acento": "#D8B65A"},
    pitch: {
          "titulo": "Perfeito em cada detalhe, majestoso em cada espaço.",
          "desejos": [
                {
                      "t": "4 suítes para a família toda",
                      "d": "Plantas de 143 a 170 m² com conforto de casa."
                },
                {
                      "t": "Coberturas com piscina",
                      "d": "Todas as coberturas têm piscina privativa, com até 343 m²."
                },
                {
                      "t": "Piscina estrelada de 50 m",
                      "d": "Iluminação noturna, spa com saunas e concierge."
                }
          ],
          "escassez": "Coberturas com piscina no Cidade Jardim são raras e de alta procura.",
          "urgencia": "Unidades disponíveis variam a cada semana. Consulte hoje a disponibilidade.",
          "fomo": "Morar ao lado do Shopping Metropolitano, num bairro planejado, com 4 suítes: quem conhece não quer outra coisa.",
          "local": "No Cidade Jardim, na Barra Olímpica, ao lado do Shopping Metropolitano, com parques, ciclovias e quadras do bairro planejado."
    },
    capa: "img/e/majestic/capa.webp",
    localFoto: "img/e/majestic/local.webp",
    plantas: [{"src": "img/e/majestic/planta-0.webp", "tipo": "4 suítes"}, {"src": "img/e/majestic/planta-1.webp", "tipo": "4 suítes"}],
    galeria: [
      {"src": "img/e/majestic/00.webp", "legenda": "Portaria", "cat": "fachada"},
      {"src": "img/e/majestic/01.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/majestic/02.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/majestic/03.webp", "legenda": "Lobby com palmeiras", "cat": "fachada"},
      {"src": "img/e/majestic/04.webp", "legenda": "Barra e Lagoa vistas do alto", "cat": "vista"},
      {"src": "img/e/majestic/05.webp", "legenda": "Cidade Jardim", "cat": "vista"},
      {"src": "img/e/majestic/06.webp", "legenda": "Piscinas vistas de cima", "cat": "lazer"},
      {"src": "img/e/majestic/07.webp", "legenda": "Piscina ao entardecer", "cat": "lazer"},
      {"src": "img/e/majestic/08.webp", "legenda": "Bar da piscina", "cat": "lazer"},
      {"src": "img/e/majestic/09.webp", "legenda": "Lounge da piscina", "cat": "lazer"},
      {"src": "img/e/majestic/10.webp", "legenda": "Piscina à noite", "cat": "lazer"},
      {"src": "img/e/majestic/11.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/majestic/12.webp", "legenda": "Cinema", "cat": "lazer"},
      {"src": "img/e/majestic/13.webp", "legenda": "Espaço fitness", "cat": "lazer"},
      {"src": "img/e/majestic/14.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/majestic/15.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/majestic/16.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/majestic/17.webp", "legenda": "Cobertura com piscina", "cat": "apto"},
      {"src": "img/e/majestic/18.webp", "legenda": "Terraço da cobertura", "cat": "apto"}
    ],
    destaques: ["4 suítes", "Coberturas com piscina", "Piscina de 50 m", "Ao lado do Shopping Metropolitano"],
    unidades: [
      { tipo: "4q", nome: "4 suítes", area: "143 a 146 m²", preco: 1541218 },
      { tipo: "cobertura", nome: "Cobertura com piscina", area: "294 a 343 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Piscina estrelada de 50 m", "Piscina recreativa", "Piscina mamãe e bebê",
      "Sauna úmida integrada à piscina", "Spa com hidromassagem e saunas", "Bar da piscina",
      "Lounge da piscina", "Salão de festas adulto", "Salão de festas infantil", "Salão de festas juvenil",
      "Salão de jogos juvenil", "Brinquedoteca", "Brinquedoteca baby", "Playground",
      "Espaços fitness", "Concierge"
    ],
    proximidades: [
      "Shopping Metropolitano Barra",
      "Parques, ciclovias e quadras do Cidade Jardim",
      "Parque Olímpico",
      "Av. Embaixador Abelardo Bueno"
    ]
  },
  {
    slug: "living-parque-jardim-lirio",
    status: "pronto",
    entrega: "Pronto para morar",
    nome: "Living Parque Jardim",
    assinatura: "Jasmim, Orquídea e Lírio",
    incorporadora: "Living (Grupo Cyrela)",
    bairro: "Barra Olímpica · ao lado do Cidade Jardim",
    endereco: "Barra Olímpica, ao lado do Cidade Jardim – Rio de Janeiro",
    chamada: "2 quartos e gardens prontos para morar, a 3 minutos do Shopping Metropolitano. Três condomínios: Jasmim, Orquídea e Lírio.",
    descricao: "Os três condomínios do Living Parque Jardim (Jasmim, Orquídea e Lírio) estão prontos para morar, ao lado do Cidade Jardim. Plantas de 2 quartos a partir de 41 m², opções com suíte e gardens de até 86 m² com quintal privativo. Lazer com piscina de 25 m, quadra de areia, minimarket e brinquedoteca.",
    cor: "#1F5B4E",
    tema: {"escuro": "#0E4A42", "acento": "#D6B46E"},
    pitch: {
          "titulo": "A sua escolha inteligente na Barra Olímpica.",
          "desejos": [
                {
                      "t": "Shopping Metropolitano a 3 min",
                      "d": "Compras, cinema e serviços praticamente na porta."
                },
                {
                      "t": "Lazer completo para a família",
                      "d": "Piscina de 25 m, quadra de areia, brinquedoteca e minimarket."
                },
                {
                      "t": "Gardens com quintal privativo",
                      "d": "Espaço ao ar livre para crianças e pets."
                }
          ],
          "escassez": "Unidades prontas para morar nos três condomínios do Living Parque Jardim. Restam poucas por bloco.",
          "urgencia": "Imóvel pronto: você assina e já pode morar ou alugar. Os gardens são poucos por bloco e saem primeiro.",
          "fomo": "São as últimas unidades do Living Parque Jardim. Depois delas, não há outra fase para lançar.",
          "local": "Na Barra Olímpica, ao lado do Cidade Jardim: Colégio Marista a 2 min, Shopping Metropolitano a 3 min, Parque Olímpico a 5 min e Barra D'Or a 6 min."
    },
    capa: "img/e/living-parque-jardim-lirio/capa.webp",
    localFoto: "img/e/living-parque-jardim-lirio/local.webp",
    plantas: [{"src": "img/e/living-parque-jardim-lirio/planta-0.webp", "tipo": "Garden 2 quartos com suíte"}, {"src": "img/e/living-parque-jardim-lirio/planta-1.webp", "tipo": "Garden 2 quartos"}, {"src": "img/e/living-parque-jardim-lirio/planta-2.webp", "tipo": "2 quartos com suíte"}, {"src": "img/e/living-parque-jardim-lirio/planta-3.webp", "tipo": "2 quartos"}],
    galeria: [
      {"src": "img/e/living-parque-jardim-lirio/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/living-parque-jardim-lirio/01.webp", "legenda": "Shopping Metropolitano", "cat": "vista"},
      {"src": "img/e/living-parque-jardim-lirio/02.webp", "legenda": "Praia da Barra", "cat": "vista"},
      {"src": "img/e/living-parque-jardim-lirio/03.webp", "legenda": "Piscina ao entardecer", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/04.webp", "legenda": "Pool lounge", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/05.webp", "legenda": "Piscina adulto 25 m", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/06.webp", "legenda": "Churrasqueira", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/07.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/08.webp", "legenda": "Quadra de areia", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/09.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/10.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/11.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/living-parque-jardim-lirio/12.webp", "legenda": "Garden com piscina", "cat": "apto"},
      {"src": "img/e/living-parque-jardim-lirio/13.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/living-parque-jardim-lirio/14.webp", "legenda": "Quarto", "cat": "apto"},
      {"src": "img/e/living-parque-jardim-lirio/15.webp", "legenda": "Varanda", "cat": "apto"}
    ],
    destaques: ["Pronto para morar", "Shopping Metropolitano a 3 min", "Gardens com quintal", "3 condomínios"],
    unidades: [
      { tipo: "2q",     nome: "2 quartos",           area: "41 a 43 m²", preco: 336982 },
      { tipo: "2q",     nome: "2 quartos com suíte", area: "45 m²",      preco: 452699 },
      { tipo: "garden", nome: "Garden 2 quartos",    area: "64 a 86 m²", preco: 405865 }
    ],
    lazer: [
      "Alameda de acesso", "Piscina adulto 25 m", "Deck molhado", "Solarium",
      "Piscina infantil com aquaspray", "Pool lounge", "Churrasqueira", "Salão de festas",
      "Lounge do salão de festas", "Minimarket", "Quadra recreativa de areia", "Praça Lírio",
      "Fitness", "Brinquedoteca", "Playground"
    ],
    proximidades: [
      "Colégio Marista São José – 2 min",
      "Shopping Metropolitano – 3 min",
      "Parque Olímpico e Rio 2 Mall – 5 min",
      "Hospital Barra D'Or – 6 min",
      "BarraShopping – 9 min",
      "Praia da Barra – 12 min"
    ]
  },
  {
    slug: "living-vista-parque",
    status: "obras",
    entrega: "Janeiro de 2027",
    nome: "Living Vista Parque",
    assinatura: "Barra Olímpica",
    incorporadora: "Living (Grupo Cyrela)",
    bairro: "Barra Olímpica · Parque Olímpico",
    endereco: "Barra Olímpica, próximo ao Parque Olímpico – Rio de Janeiro",
    chamada: "2 e 3 quartos com suíte e gardens, com vista para o maciço da Pedra Branca.",
    descricao: "498 unidades em 6 blocos de 6 pavimentos, num terreno de 19.576 m² com mais de 1.300 m² de lazer. Piscina com raia de 25 m, pool lounge & barbecue, brinquedoteca e minimarket. Plantas com personalização Flex Home.",
    cor: "#3D7A5E",
    tema: {"escuro": "#234F45", "acento": "#D08452"},
    pitch: {
          "titulo": "Enxergue a vida do melhor ângulo.",
          "desejos": [
                {
                      "t": "Vista para a Pedra Branca",
                      "d": "Montanhas e verde como paisagem da sua varanda."
                },
                {
                      "t": "Mais de 1.300 m² de lazer",
                      "d": "Piscina com raia, pool lounge & barbecue e brinquedoteca."
                },
                {
                      "t": "Seu primeiro imóvel na Barra",
                      "d": "Plantas de 2 e 3 quartos com suíte, ideais para começar."
                }
          ],
          "escassez": "Unidades garden com quintal são as mais limitadas do empreendimento.",
          "urgencia": "A tabela de lançamento muda a cada etapa de vendas. Quem decide antes paga menos.",
          "fomo": "Sair do aluguel e morar na Barra Olímpica com lazer de clube: quem adia continua pagando o aluguel de outra pessoa.",
          "local": "Na Barra Olímpica: Parque Olímpico a 7 min, Shopping Metropolitano a 8 min, Bosque da Barra a 10 min e Praia da Barra a 12 min."
    },
    capa: "img/e/living-vista-parque/capa.webp",
    localFoto: "img/e/living-vista-parque/local.webp",
    plantas: [{"src": "img/e/living-vista-parque/planta-0.webp", "tipo": "2 quartos"}, {"src": "img/e/living-vista-parque/planta-1.webp", "tipo": "2 quartos"}],
    galeria: [
      {"src": "img/e/living-vista-parque/00.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/living-vista-parque/01.webp", "legenda": "Fachada e lazer", "cat": "fachada"},
      {"src": "img/e/living-vista-parque/02.webp", "legenda": "Vista para a Pedra Branca", "cat": "vista"},
      {"src": "img/e/living-vista-parque/03.webp", "legenda": "Lazer visto de cima", "cat": "vista"},
      {"src": "img/e/living-vista-parque/04.webp", "legenda": "Pool lounge & barbecue", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/05.webp", "legenda": "Pool lounge", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/06.webp", "legenda": "Barbecue space", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/07.webp", "legenda": "Piscina com raia", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/08.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/09.webp", "legenda": "Lounge", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/10.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/11.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/living-vista-parque/12.webp", "legenda": "Varanda com vista", "cat": "apto"},
      {"src": "img/e/living-vista-parque/13.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/living-vista-parque/14.webp", "legenda": "Quarto", "cat": "apto"},
      {"src": "img/e/living-vista-parque/15.webp", "legenda": "Sala e cozinha", "cat": "apto"}
    ],
    destaques: ["Mais de 1.300 m² de lazer", "Vista para a Pedra Branca", "Opções garden", "Parque Olímpico a 7 min"],
    unidades: [
      { tipo: "2q", nome: "2 quartos (com ou sem suíte)", area: "37 a 44 m²", preco: 332737 },
      { tipo: "3q", nome: "3 quartos com suíte", area: "56 m²", preco: 489630 },
      { tipo: "garden", nome: "Garden 2 e 3 quartos", area: "59 a 85 m²", preco: 505102 }
    ],
    lazer: [
      "Pórtico de acesso", "Piscina adulto raia 25 m", "Piscina infantil", "Pool lounge & barbecue",
      "Barbecue space", "Salão de festas com lounge", "Fitness", "Brinquedoteca", "Playground",
      "Quadra recreativa de areia", "Minimarket", "Bicicletário"
    ],
    proximidades: [
      "Parque Olímpico – 7 min",
      "Shopping Metropolitano – 8 min",
      "Bosque da Barra – 10 min",
      "Praia da Barra – 12 min",
      "Parque Estadual da Pedra Branca – 12 min"
    ]
  },
  {
    slug: "on-resort",
    status: "lancamento",
    entrega: "Dezembro de 2029",
    nome: "ON Resort",
    assinatura: "Cidade Jardim",
    incorporadora: "RJZ Cyrela e Leblon Realty",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Av. Vice-Presidente José Alencar, 1.305 – Barra Olímpica, Rio de Janeiro",
    chamada: "Studios, 1 e 2 quartos e gardens com lazer de resort no Cidade Jardim, prontos para morar ou alugar por temporada.",
    descricao: "Três edifícios (Caribe, Fiji e Polinésia) num terreno de 14.576 m², com mais de 5 mil m² de lazer: piscina de raia de 25 m, pool bar, spa, coworking e laundry. Projeto pensado para investidor, com unidades que podem ser administradas para locação de curta temporada, e acesso a toda a estrutura do bairro planejado Cidade Jardim.",
    cor: "#A0673C",
    tema: {"escuro": "#3A2618", "acento": "#D99258"},
    pitch: {
          "titulo": "Viva como num resort. Lucre como investidor.",
          "desejos": [
                {
                      "t": "Lazer de resort",
                      "d": "Mais de 5 mil m² com piscina de raia, pool bar, spa e coworking."
                },
                {
                      "t": "Pronto para alugar",
                      "d": "Unidades preparadas para locação por temporada e administração profissional."
                },
                {
                      "t": "Bairro planejado",
                      "d": "Toda a estrutura do Cidade Jardim, com transporte para o metrô."
                }
          ],
          "escassez": "Os studios com garden são poucos e os mais disputados por investidores.",
          "urgencia": "Quem entra na fase de lançamento compra pelo menor valor e captura a valorização até as chaves.",
          "fomo": "Cada mês sem um imóvel gerando renda é um mês de aluguel que poderia ser seu.",
          "local": "Na Av. Vice-Presidente José Alencar, 1.305, no Cidade Jardim, com transporte exclusivo para o metrô e perto do Shopping Metropolitano e do BarraShopping."
    },
    capa: "img/e/on-resort/capa.webp",
    localFoto: "img/e/on-resort/local.webp",
    plantas: [{"src": "img/e/on-resort/planta-0.webp", "tipo": "Garden studio ou 1 quarto"}, {"src": "img/e/on-resort/planta-1.webp", "tipo": "Garden studio ou 1 quarto"}, {"src": "img/e/on-resort/planta-2.webp", "tipo": "Studio"}, {"src": "img/e/on-resort/planta-3.webp", "tipo": "Studio ou 1 quarto"}],
    galeria: [
      {"src": "img/e/on-resort/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/on-resort/01.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/on-resort/02.webp", "legenda": "Barra Olímpica vista do alto", "cat": "vista"},
      {"src": "img/e/on-resort/03.webp", "legenda": "Piscina de raia", "cat": "lazer"},
      {"src": "img/e/on-resort/04.webp", "legenda": "Piscina", "cat": "lazer"},
      {"src": "img/e/on-resort/05.webp", "legenda": "Pool bar", "cat": "lazer"},
      {"src": "img/e/on-resort/06.webp", "legenda": "Massagem", "cat": "lazer"},
      {"src": "img/e/on-resort/07.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/on-resort/08.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/on-resort/09.webp", "legenda": "Copa", "cat": "lazer"},
      {"src": "img/e/on-resort/10.webp", "legenda": "Jardim", "cat": "lazer"},
      {"src": "img/e/on-resort/11.webp", "legenda": "Espaço jogos", "cat": "lazer"},
      {"src": "img/e/on-resort/12.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/on-resort/13.webp", "legenda": "Garden com piscina", "cat": "lazer"},
      {"src": "img/e/on-resort/14.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/on-resort/15.webp", "legenda": "Studio", "cat": "apto"},
      {"src": "img/e/on-resort/16.webp", "legenda": "Studio decorado", "cat": "apto"},
      {"src": "img/e/on-resort/17.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/on-resort/18.webp", "legenda": "Quarto", "cat": "apto"}
    ],
    destaques: ["Mais de 5 mil m² de lazer", "Ideal para investir", "Locação por temporada", "Bairro planejado"],
    unidades: [
      { tipo: "studio", nome: "Studio", area: "33 a 34 m²", preco: 397604 },
      { tipo: "1q", nome: "1 quarto", area: "39 a 41 m²", preco: 490428 },
      { tipo: "2q", nome: "2 quartos", area: "59 a 61 m²", preco: 695008 },
      { tipo: "garden", nome: "Garden studio, 1 e 2 quartos", area: "52 a 93 m²", preco: 542536 }
    ],
    lazer: [
      "Piscina de raia de 25 m", "Piscinas com deck", "Pool bar", "Spa", "Fitness", "Coworking",
      "Copa", "Espaço jogos", "Brinquedoteca", "Playground", "Quadra de areia", "Espaço beleza",
      "Laundry", "Espaço ferramentas", "Central de encomendas", "Bicicletário",
      "Recarga para carro e bike elétricos"
    ],
    proximidades: [
      "Parques, ciclovias e quadras do Cidade Jardim",
      "Transporte exclusivo para o metrô",
      "Shopping Metropolitano Barra",
      "BarraShopping",
      "Colégios e farmácias no bairro"
    ]
  },
  {
    slug: "latitud",
    status: "pronto",
    entrega: "Pronto para morar",
    nome: "Latitud",
    assinatura: "Riserva Golf",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Av. Rosauro Estellita",
    endereco: "Av. Rosauro Estellita, 155 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos e coberturas lineares ao lado do campo de golfe, com balsa até a Praia da Barra.",
    descricao: "Quatro edifícios (North, South, East e West) com 204 unidades num terreno de 17.080 m². Os moradores atravessam a Lagoa de Marapendi de balsa até a praia e têm shuttle exclusivo até o metrô Jardim Oceânico. Lazer com piscina recreativa de 25 m, aqua play, pool house com sauna e quadras.",
    cor: "#7A5A66",
    tema: {"escuro": "#3E2C33", "acento": "#D7AEB4"},
    pitch: {
          "titulo": "Golfe na janela, praia de balsa.",
          "desejos": [
                {
                      "t": "Ao lado do campo de golfe",
                      "d": "Verde permanente e vista aberta para o Riserva Golf."
                },
                {
                      "t": "Praia atravessando a lagoa",
                      "d": "Balsa exclusiva pela Lagoa de Marapendi até a Praia da Barra."
                },
                {
                      "t": "Shuttle para o metrô",
                      "d": "Transporte exclusivo até a estação Jardim Oceânico."
                }
          ],
          "escassez": "Apenas 204 unidades em quatro edifícios, com poucas coberturas lineares.",
          "urgencia": "As coberturas e as plantas de 4 quartos com vista para o golfe concentram a procura.",
          "fomo": "Morar entre o golfe e a praia é um privilégio de poucos endereços. Quem fica de fora vê pela janela dos outros.",
          "local": "Na Av. Rosauro Estellita, 155, Barra da Tijuca, ao lado do Riserva Golf, com balsa para a Praia da Barra pela Lagoa de Marapendi e shuttle até o metrô Jardim Oceânico."
    },
    capa: "img/e/latitud/capa.webp",
    localFoto: "img/e/latitud/local.webp",
    plantas: [{"src": "img/e/latitud/planta-0.webp", "tipo": "3 quartos"}, {"src": "img/e/latitud/planta-1.webp", "tipo": "3 quartos"}, {"src": "img/e/latitud/planta-2.webp", "tipo": "4 quartos"}, {"src": "img/e/latitud/planta-3.webp", "tipo": "4 quartos"}],
    galeria: [
      {"src": "img/e/latitud/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/latitud/01.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/latitud/02.webp", "legenda": "Fachada e quadra de areia", "cat": "fachada"},
      {"src": "img/e/latitud/03.webp", "legenda": "Riserva Golf e praia", "cat": "vista"},
      {"src": "img/e/latitud/04.webp", "legenda": "Pôr do sol", "cat": "vista"},
      {"src": "img/e/latitud/05.webp", "legenda": "Piscina recreativa de 25 m", "cat": "lazer"},
      {"src": "img/e/latitud/06.webp", "legenda": "Piscina", "cat": "lazer"},
      {"src": "img/e/latitud/07.webp", "legenda": "Aqua play", "cat": "lazer"},
      {"src": "img/e/latitud/08.webp", "legenda": "Pool house", "cat": "lazer"},
      {"src": "img/e/latitud/09.webp", "legenda": "Piscinas à noite", "cat": "lazer"},
      {"src": "img/e/latitud/10.webp", "legenda": "Quadra recreativa", "cat": "lazer"},
      {"src": "img/e/latitud/11.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/latitud/12.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/latitud/13.webp", "legenda": "Jogos juvenis", "cat": "lazer"},
      {"src": "img/e/latitud/14.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/latitud/15.webp", "legenda": "Varanda com vista", "cat": "apto"},
      {"src": "img/e/latitud/16.webp", "legenda": "Sala com vista", "cat": "apto"},
      {"src": "img/e/latitud/17.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/latitud/18.webp", "legenda": "Cobertura com piscina", "cat": "apto"},
      {"src": "img/e/latitud/19.webp", "legenda": "Sala", "cat": "apto"}
    ],
    destaques: ["Ao lado do campo de golfe", "Balsa até a praia", "Shuttle para o metrô", "204 unidades"],
    unidades: [
      { tipo: "3q", nome: "3 quartos", area: "121 a 124 m²", preco: 1905876 },
      { tipo: "4q", nome: "4 quartos", area: "185 a 188 m²", preco: 2821275 },
      { tipo: "cobertura", nome: "Cobertura linear", area: "180 a 372 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Boulevard Latitud", "Jardim com espelho d'água", "Piscina recreativa de 25 m", "Pool house",
      "Deck molhado", "Hidromassagem", "Solarium sob palmeiras", "Piscina infantil com aqua play",
      "Bar da piscina", "Sauna e repouso", "Pergolado gourmet com churrasqueira", "Quadra recreativa de areia",
      "Quadra recreativa", "Playgrounds", "Salões de festas", "Brinquedoteca", "Jogos juvenis",
      "Coworking", "Fitness", "Spinning", "Pilates", "Sala de dança e luta", "Espaço pet"
    ],
    proximidades: [
      "Campo de golfe Riserva Golf",
      "Balsa pela Lagoa de Marapendi até a Praia da Barra",
      "Shuttle até o metrô Jardim Oceânico",
      "Av. das Américas"
    ]
  },
  {
    slug: "wave-by-yoo",
    status: "pronto",
    entrega: "Pronto para morar",
    nome: "Wave",
    assinatura: "by Yoo",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Praia da Barra",
    endereco: "Barra da Tijuca, com vista para a Praia da Barra – Rio de Janeiro",
    chamada: "2 a 4 suítes, gardens e coberturas com design Yoo Studio e vista para a Praia da Barra.",
    descricao: "Quatro edifícios baixos (Sunrise, Sunshine, Sunset e Moonlight) com 166 unidades num terreno de 12.502 m², com design de interiores do Yoo Studio. Piscina de 25 m, Lounge Yoo, Lounge Wave, spa e bicicletário com pranchário para quem vai à praia.",
    cor: "#1F3A5C",
    tema: {"escuro": "#0F2140", "acento": "#D2A464"},
    pitch: {
          "titulo": "Design Yoo de frente para o mar da Barra.",
          "desejos": [
                {
                      "t": "Interiores do Yoo Studio",
                      "d": "O estúdio de design por trás de residências icônicas pelo mundo."
                },
                {
                      "t": "O mar como vizinho",
                      "d": "Varandas com vista para a Praia da Barra e pranchário para quem vive a praia."
                },
                {
                      "t": "Edifícios baixos e exclusivos",
                      "d": "Poucos andares, poucas unidades e privacidade de verdade."
                }
          ],
          "escassez": "Apenas 166 unidades em quatro edifícios baixos.",
          "urgencia": "As unidades com vista frontal para o mar são limitadas e saem primeiro.",
          "fomo": "Assinatura Yoo com vista para a praia não volta a aparecer tão cedo na Barra.",
          "local": "Na Barra da Tijuca, com vista para a praia, perto da Av. Lúcio Costa, do BarraShopping e do metrô Jardim Oceânico."
    },
    capa: "img/e/wave-by-yoo/capa.webp",
    localFoto: "img/e/wave-by-yoo/local.webp",
    plantas: [{"src": "img/e/wave-by-yoo/planta-0.webp", "tipo": "Garden 3 suítes"}, {"src": "img/e/wave-by-yoo/planta-1.webp", "tipo": "Garden 3 quartos"}, {"src": "img/e/wave-by-yoo/planta-2.webp", "tipo": "3 quartos"}, {"src": "img/e/wave-by-yoo/planta-3.webp", "tipo": "3 suítes"}],
    galeria: [
      {"src": "img/e/wave-by-yoo/00.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/wave-by-yoo/01.webp", "legenda": "Edifício", "cat": "fachada"},
      {"src": "img/e/wave-by-yoo/02.webp", "legenda": "Fachada ao anoitecer", "cat": "fachada"},
      {"src": "img/e/wave-by-yoo/03.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/wave-by-yoo/04.webp", "legenda": "Vista para o mar", "cat": "vista"},
      {"src": "img/e/wave-by-yoo/05.webp", "legenda": "Mar visto da cobertura", "cat": "vista"},
      {"src": "img/e/wave-by-yoo/06.webp", "legenda": "Piscina de 25 m", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/07.webp", "legenda": "Pool lounge", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/08.webp", "legenda": "Piscina", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/09.webp", "legenda": "Alameda Wave", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/10.webp", "legenda": "Lounge Yoo", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/11.webp", "legenda": "Salão de festas", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/12.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/13.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/14.webp", "legenda": "Jardins", "cat": "lazer"},
      {"src": "img/e/wave-by-yoo/15.webp", "legenda": "Varanda com vista para o mar", "cat": "apto"},
      {"src": "img/e/wave-by-yoo/16.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/wave-by-yoo/17.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/wave-by-yoo/18.webp", "legenda": "Suíte", "cat": "apto"},
      {"src": "img/e/wave-by-yoo/19.webp", "legenda": "Cobertura com piscina", "cat": "apto"},
      {"src": "img/e/wave-by-yoo/20.webp", "legenda": "Terraço da cobertura", "cat": "apto"}
    ],
    destaques: ["Design Yoo Studio", "Vista para a praia", "Pranchário", "166 unidades"],
    unidades: [
      { tipo: "2q", nome: "2 quartos", area: "76 a 98 m²", preco: null, vendido: true },
      { tipo: "3q", nome: "3 quartos / 3 suítes", area: "98 a 151 m²", preco: null, vendido: true },
      { tipo: "4q", nome: "4 suítes", area: "165 a 200 m²", preco: 4959281 },
      { tipo: "garden", nome: "Garden 3 e 4 suítes", area: "228 a 243 m²", preco: 4451482 },
      { tipo: "cobertura", nome: "Cobertura linear", area: "157 a 244 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Piscina de 25 m", "Deck molhado", "Solarium", "Pool lounge", "Spa", "Sauna",
      "Lounge Yoo", "Lounge Wave", "Alameda Wave", "Salão de festas com lounge",
      "Churrasqueira gourmet", "Fitness", "Brinquedoteca", "Playground",
      "Bicicletário e pranchário", "Tomadas para bikes elétricas"
    ],
    proximidades: [
      "Praia da Barra da Tijuca",
      "Metrô Jardim Oceânico",
      "BarraShopping",
      "Av. Lúcio Costa"
    ]
  },
  {
    slug: "concept",
    status: "pronto",
    entrega: "Pronto para morar",
    nome: "Concept",
    assinatura: "by RJZ Cyrela",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Av. Rosauro Estellita",
    endereco: "Av. Rosauro Estellita, 35 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 suítes e coberturas lineares de até 414 m², com pool houses e balsa até a praia.",
    descricao: "Dois edifícios (Form e Design) com 77 unidades num terreno de 8.573 m², paisagismo de Benedito Abbud e decoração de Carol Miluzzi. Pool houses sobre espelho d'água, spa com sauna e repouso, coworking, central de facilidades e transporte dos moradores à praia e ao metrô.",
    cor: "#3B3F9E",
    tema: {"escuro": "#1B1F5E", "acento": "#C6A8F0"},
    pitch: {
          "titulo": "Poucas unidades. Muito espaço. Nenhuma concessão.",
          "desejos": [
                {
                      "t": "Pool houses sobre espelho d'água",
                      "d": "Arquitetura que transforma o lazer em cenário."
                },
                {
                      "t": "Suítes amplas",
                      "d": "Plantas de 151 a 206 m² e coberturas de até 414 m²."
                },
                {
                      "t": "Praia sem estresse",
                      "d": "Transporte dos moradores para a praia e para o metrô."
                }
          ],
          "escassez": "Apenas 77 unidades em dois edifícios. Exclusividade real.",
          "urgencia": "Com tão poucas unidades, cada venda reduz muito as opções de andar e posição.",
          "fomo": "Num projeto de 77 unidades, esperar significa escolher entre o que sobrou.",
          "local": "Na Av. Rosauro Estellita, 35, Barra da Tijuca, perto do BarraShopping, do Village Mall e das praias da Barra e da Reserva."
    },
    capa: "img/e/concept/capa.webp",
    localFoto: "img/e/concept/local.webp",
    plantas: [{"src": "img/e/concept/planta-0.webp", "tipo": "4 quartos"}, {"src": "img/e/concept/planta-1.webp", "tipo": "3 suítes"}, {"src": "img/e/concept/planta-2.webp", "tipo": "Cobertura linear 3 suítes"}, {"src": "img/e/concept/planta-3.webp", "tipo": "4 suítes"}],
    galeria: [
      {"src": "img/e/concept/00.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/concept/01.webp", "legenda": "Edifício", "cat": "fachada"},
      {"src": "img/e/concept/02.webp", "legenda": "Lobby", "cat": "fachada"},
      {"src": "img/e/concept/03.webp", "legenda": "Lazer visto de cima", "cat": "vista"},
      {"src": "img/e/concept/04.webp", "legenda": "Vista da Barra", "cat": "vista"},
      {"src": "img/e/concept/05.webp", "legenda": "Piscinas", "cat": "lazer"},
      {"src": "img/e/concept/06.webp", "legenda": "Pool house sobre espelho d'água", "cat": "lazer"},
      {"src": "img/e/concept/07.webp", "legenda": "Lounge gourmet", "cat": "lazer"},
      {"src": "img/e/concept/08.webp", "legenda": "Churrasqueira gourmet", "cat": "lazer"},
      {"src": "img/e/concept/09.webp", "legenda": "Quadra de areia", "cat": "lazer"},
      {"src": "img/e/concept/10.webp", "legenda": "Quadra recreativa", "cat": "lazer"},
      {"src": "img/e/concept/11.webp", "legenda": "Jogos", "cat": "lazer"},
      {"src": "img/e/concept/12.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/concept/13.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/concept/14.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/concept/15.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/concept/16.webp", "legenda": "Varanda com vista", "cat": "apto"},
      {"src": "img/e/concept/17.webp", "legenda": "Suíte", "cat": "apto"},
      {"src": "img/e/concept/18.webp", "legenda": "Terraço da cobertura", "cat": "apto"}
    ],
    destaques: ["Apenas 77 unidades", "Pool houses", "Transporte para a praia", "Paisagismo Benedito Abbud"],
    unidades: [
      { tipo: "3q", nome: "3 suítes", area: "152 a 156 m²", preco: 2483637 },
      { tipo: "4q", nome: "4 quartos / 4 suítes", area: "185 a 206 m²", preco: 2973116 },
      { tipo: "cobertura", nome: "Cobertura linear", area: "259 a 414 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Alameda Concept", "Piscina", "Piscina infantil", "Piscina spa", "Pool houses", "Pool bar",
      "Churrasqueira gourmet", "Espaço gourmet", "Lounge gourmet", "Fitness", "Sauna úmida",
      "Repouso com spa", "Coworking", "Jogos juvenil", "Brinquedoteca", "Playground",
      "Quadra recreativa", "Espaço pet", "Laundry", "Ferramentas compartilhadas", "Central de facilidades"
    ],
    proximidades: [
      "BarraShopping e Village Mall",
      "Praia da Barra e Praia da Reserva",
      "Transporte dos moradores à praia",
      "Transporte até a estação de metrô"
    ]
  },
  {
    slug: "woods",
    status: "obras",
    entrega: "Abril de 2028",
    nome: "Woods",
    assinatura: "Park Design by EDSA",
    incorporadora: "RJZ Cyrela e J. Safra Properties",
    bairro: "Barra da Tijuca · Park Design by EDSA",
    endereco: "Barra da Tijuca, no complexo Park Design by EDSA (vizinho ao OX) – Rio de Janeiro",
    chamada: "3 e 4 quartos, gardens e coberturas no parque privativo assinado pela EDSA, com piscina de 50 m.",
    descricao: "Quatro edifícios (Bush, Park, Garden e Green) num terreno de 54 mil m², dentro do conceito de 110 mil m² de lazer a céu aberto criado pela EDSA. Parque privativo de 8.700 m², área preservada in natura com mais de 18 mil m² e 8.600 m² de lazer com piscina de raia de 50 m, cabanas Woods, spa e quadras.",
    cor: "#4E6B3A",
    tema: {"escuro": "#1F3524", "acento": "#C79A66"},
    pitch: {
          "titulo": "Viva dentro de um parque desenhado pela EDSA.",
          "desejos": [
                {
                      "t": "Parque privativo de 8.700 m²",
                      "d": "Trilhas, gramados e redário integrados à natureza."
                },
                {
                      "t": "18 mil m² preservados",
                      "d": "Uma floresta in natura como vizinha para sempre."
                },
                {
                      "t": "Piscina de 50 m e cabanas",
                      "d": "Cabanas Woods com piscina, spa e quadras de tênis e areia."
                }
          ],
          "escassez": "Gardens e coberturas duplex são poucos e muito procurados.",
          "urgencia": "O vizinho OX já atraiu grande procura. O Woods é a nova chance no mesmo complexo.",
          "fomo": "Quem perdeu o OX tem agora a chance de morar no mesmo parque. Ela não vai durar muito.",
          "local": "Na Barra da Tijuca, no complexo Park Design by EDSA, vizinho ao OX, com transporte para o metrô Jardim Oceânico e perto das praias da Barra e da Reserva."
    },
    capa: "img/e/woods/capa.webp",
    localFoto: "img/e/woods/local.webp",
    plantas: [{"src": "img/e/woods/planta-0.webp", "tipo": "Garden 4 quartos"}, {"src": "img/e/woods/planta-1.webp", "tipo": "Garden 3 quartos"}, {"src": "img/e/woods/planta-2.webp", "tipo": "Apartamento 3 e 4 quartos"}, {"src": "img/e/woods/planta-3.webp", "tipo": "Cobertura duplex 4 suítes"}],
    galeria: [
      {"src": "img/e/woods/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/woods/01.webp", "legenda": "Fachada", "cat": "fachada"},
      {"src": "img/e/woods/02.webp", "legenda": "Parque Woods", "cat": "vista"},
      {"src": "img/e/woods/03.webp", "legenda": "Área preservada", "cat": "vista"},
      {"src": "img/e/woods/04.webp", "legenda": "Piscina de raia de 50 m", "cat": "lazer"},
      {"src": "img/e/woods/05.webp", "legenda": "Piscina recreativa", "cat": "lazer"},
      {"src": "img/e/woods/06.webp", "legenda": "Cabana Woods", "cat": "lazer"},
      {"src": "img/e/woods/07.webp", "legenda": "Quadras", "cat": "lazer"},
      {"src": "img/e/woods/08.webp", "legenda": "Quadra de areia", "cat": "lazer"},
      {"src": "img/e/woods/09.webp", "legenda": "Park track", "cat": "lazer"},
      {"src": "img/e/woods/10.webp", "legenda": "Yoga no parque", "cat": "lazer"},
      {"src": "img/e/woods/11.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/woods/12.webp", "legenda": "Espaço games", "cat": "lazer"},
      {"src": "img/e/woods/13.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/woods/14.webp", "legenda": "Spa", "cat": "lazer"},
      {"src": "img/e/woods/15.webp", "legenda": "Sala com vista", "cat": "apto"},
      {"src": "img/e/woods/16.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/woods/17.webp", "legenda": "Varanda", "cat": "apto"},
      {"src": "img/e/woods/18.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/woods/19.webp", "legenda": "Terraço", "cat": "apto"}
    ],
    destaques: ["Parque privativo de 8.700 m²", "Piscina de 50 m", "18 mil m² preservados", "Cabanas com piscina"],
    unidades: [
      { tipo: "3q", nome: "3 quartos", area: "101 a 118 m²", preco: 1856797 },
      { tipo: "4q", nome: "4 quartos", area: "116 m²", preco: 2160589 },
      { tipo: "garden", nome: "Garden 3 e 4 quartos", area: "208 a 244 m²", preco: 2382027 },
      { tipo: "cobertura", nome: "Cobertura duplex e linear", area: "202 a 234 m²", preco: null, vendido: true }
    ],
    lazer: [
      "Parque privativo by EDSA", "Área preservada in natura", "Piscina de raia de 50 m",
      "Piscina recreativa", "Piscina infantil", "Solário e deck molhado", "Cabanas Woods com piscina",
      "Woods bar", "Churrasqueira gourmet", "Spa com repouso e sauna úmida", "Sala de massagem",
      "Quadra de tênis", "Quadra recreativa", "Quadra de areia (beach tennis e futevôlei)",
      "Park track", "Academia", "Espaço multiuso", "Espaço gourmet", "Espaço games",
      "Coworking", "Brinquedoteca", "Personal concierge"
    ],
    proximidades: [
      "Vizinho ao OX, no mesmo complexo",
      "Transporte para o metrô Jardim Oceânico",
      "Praias da Barra e da Reserva",
      "Av. das Américas"
    ]
  },
  {
    slug: "endless",
    status: "obras",
    entrega: "Fevereiro de 2029 (Ed. Lagoa: agosto de 2029)",
    nome: "Endless",
    assinatura: "Península",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Península",
    endereco: "Rua Tamarindos da Península, 55 – Barra da Tijuca, Rio de Janeiro",
    chamada: "2 a 4 quartos, gardens e coberturas na Península, com 8 mil m² de lazer e piscina indoor climatizada.",
    descricao: "Quatro edifícios (Lagoa, Pedra da Gávea, Reserva e Parque) num terreno de 16.906 m² dentro da Península, o bairro planejado de 780 mil m² à beira da lagoa. Lazer com piscina de água salgada, piscina recreativa com raia de 25 m, piscina indoor climatizada de 25 m, Endless Bar e beach tennis, além do Endless Mall com lojas no térreo.",
    cor: "#8A6A3E",
    tema: {"escuro": "#2A2119", "acento": "#D6B47C"},
    pitch: {
          "titulo": "Lazer sem fim no bairro mais completo da Barra.",
          "desejos": [
                {
                      "t": "Piscina indoor climatizada",
                      "d": "Raia de 25 m para nadar o ano inteiro, faça sol ou chuva."
                },
                {
                      "t": "8 mil m² de lazer",
                      "d": "Piscina de água salgada, Endless Bar, beach tennis e muito mais."
                },
                {
                      "t": "Península",
                      "d": "Bairro planejado à beira da lagoa, com manguezais preservados e o Endless Mall no térreo."
                }
          ],
          "escassez": "As coberturas e os gardens de 4 quartos são poucos por edifício.",
          "urgencia": "A tabela de lançamento é a melhor condição do empreendimento. Ela muda a cada etapa.",
          "fomo": "A Península é um dos bairros mais valorizados da Barra. Quem não entra no lançamento paga mais depois.",
          "local": "Na Rua Tamarindos da Península, 55, Barra da Tijuca, dentro do bairro planejado Península, perto da Av. das Américas, do BarraShopping e do metrô Jardim Oceânico."
    },
    capa: "img/e/endless/capa.webp",
    localFoto: "img/e/endless/local.webp",
    plantas: [{"src": "img/e/endless/planta-0.webp", "tipo": "Garden 2 e 3 quartos"}, {"src": "img/e/endless/planta-1.webp", "tipo": "Garden 3 e 4 quartos"}, {"src": "img/e/endless/planta-2.webp", "tipo": "Apartamento 4 quartos"}, {"src": "img/e/endless/planta-3.webp", "tipo": "Cobertura duplex 4 suítes"}],
    galeria: [
      {"src": "img/e/endless/00.webp", "legenda": "Acesso", "cat": "fachada"},
      {"src": "img/e/endless/01.webp", "legenda": "Endless Mall", "cat": "fachada"},
      {"src": "img/e/endless/02.webp", "legenda": "Península vista do alto", "cat": "vista"},
      {"src": "img/e/endless/03.webp", "legenda": "Vista ao entardecer", "cat": "vista"},
      {"src": "img/e/endless/04.webp", "legenda": "Piscina de água salgada", "cat": "lazer"},
      {"src": "img/e/endless/05.webp", "legenda": "Piscinas vistas de cima", "cat": "lazer"},
      {"src": "img/e/endless/06.webp", "legenda": "Churrasqueira gourmet", "cat": "lazer"},
      {"src": "img/e/endless/07.webp", "legenda": "Piscina recreativa", "cat": "lazer"},
      {"src": "img/e/endless/08.webp", "legenda": "Quadra", "cat": "lazer"},
      {"src": "img/e/endless/09.webp", "legenda": "Playground", "cat": "lazer"},
      {"src": "img/e/endless/10.webp", "legenda": "Piscina indoor climatizada de 25 m", "cat": "lazer"},
      {"src": "img/e/endless/11.webp", "legenda": "Espaço gourmet", "cat": "lazer"},
      {"src": "img/e/endless/12.webp", "legenda": "Fitness", "cat": "lazer"},
      {"src": "img/e/endless/13.webp", "legenda": "Brinquedoteca", "cat": "lazer"},
      {"src": "img/e/endless/14.webp", "legenda": "Terraço", "cat": "apto"},
      {"src": "img/e/endless/15.webp", "legenda": "Sala", "cat": "apto"},
      {"src": "img/e/endless/16.webp", "legenda": "Varanda com vista", "cat": "apto"},
      {"src": "img/e/endless/17.webp", "legenda": "Living", "cat": "apto"},
      {"src": "img/e/endless/18.webp", "legenda": "Suíte", "cat": "apto"}
    ],
    destaques: ["8 mil m² de lazer", "Piscina indoor climatizada", "Bairro Península", "Endless Mall no térreo"],
    unidades: [
      { tipo: "2q", nome: "2 quartos", area: "70 a 74 m²", preco: 1239671 },
      { tipo: "3q", nome: "3 quartos", area: "91 a 92 m²", preco: 1405678 },
      { tipo: "4q", nome: "4 quartos", area: "118 a 132 m²", preco: 1864879 },
      { tipo: "garden", nome: "Garden 4 quartos", area: "201 a 237 m²", preco: 2326730 },
      { tipo: "cobertura", nome: "Cobertura 3 e 4 suítes", area: "149 a 254 m²", preco: 2325870 }
    ],
    lazer: [
      "Piscina de água salgada", "Piscina recreativa com raia de 25 m", "Piscina indoor climatizada de 25 m",
      "Piscina infantil", "Sauna úmida", "Repouso", "Endless Bar", "Endless Lounge", "Lounge bar",
      "Churrasqueira gourmet", "Espaço gourmet", "Salão de festas", "Beach tennis", "Quadra recreativa",
      "Playground", "Brinquedoteca", "Espaço game", "Fitness", "Espaço multiuso", "Coworking"
    ],
    proximidades: [
      "Bairro planejado Península, com lagoa e manguezais preservados",
      "Endless Mall no próprio empreendimento",
      "Av. das Américas",
      "BarraShopping e Metrô Jardim Oceânico"
    ]
  },
  {
    "slug": "rjz-cyrela-like",
    "status": "obras",
    "entrega": "Ed. Life: abril de 2027",
    "nome": "RJZ Cyrela Like",
    "assinatura": "Residencial Club",
    "incorporadora": "RJZ Cyrela",
    "bairro": "Barra Olímpica · Estrada Cel. Pedro Corrêa",
    "endereco": "Estrada Cel. Pedro Corrêa, 140 – Barra Olímpica, Rio de Janeiro",
    "chamada": "2 e 3 quartos e coberturas duplex num clube residencial com mais de 6 mil m² de lazer, a minutos do Shopping Metropolitano.",
    "descricao": "Quatro edifícios (Fun, Music, Sunset e Life) com 714 unidades e mais de 6 mil m² de lazer, com piscina de raia de 25 m, spa, quadras e espaços para todas as idades. Três edifícios já estão prontos e o Ed. Life entrega em abril de 2027. Shuttle exclusivo para moradores até o metrô, a praia e o Shopping Metropolitano.",
    "cor": "#9C4A2C",
    "tema": {
      "escuro": "#4A2316",
      "acento": "#E3B27A"
    },
    "pitch": {
      "titulo": "Viva momentos. Compartilhe emoções.",
      "desejos": [
        {
          "t": "Clube residencial completo",
          "d": "Mais de 6 mil m² de lazer com piscina de raia de 25 m, spa, quadras, salão de festas e brinquedoteca."
        },
        {
          "t": "Shuttle para metrô, praia e shopping",
          "d": "Transporte exclusivo para moradores, sem depender do carro no dia a dia."
        },
        {
          "t": "Coberturas duplex com piscina",
          "d": "Até 168 m² com terraço para receber a família e os amigos."
        }
      ],
      "escassez": "Último edifício do condomínio: o Ed. Life é a última chance de comprar no Like na planta.",
      "urgencia": "A entrega é em abril de 2027. Quem fecha agora ainda paga sinal e parcela única antes das chaves.",
      "fomo": "Os três primeiros edifícios já estão prontos e habitados. Quando o Ed. Life for entregue, o Like estará 100% vendido.",
      "local": "Na Estrada Cel. Pedro Corrêa, 140, na Barra Olímpica, perto do Shopping Metropolitano, do Riocentro, do Colégio Marista São José, da Perinatal e do BRT Transcarioca e Transolímpica."
    },
    "capa": "img/e/rjz-cyrela-like/capa.webp",
    "localFoto": "img/e/rjz-cyrela-like/local.webp",
    "plantas": [
      {
        "src": "img/e/rjz-cyrela-like/planta-0.webp",
        "tipo": "2 quartos"
      },
      {
        "src": "img/e/rjz-cyrela-like/planta-1.webp",
        "tipo": "3 quartos"
      },
      {
        "src": "img/e/rjz-cyrela-like/planta-2.webp",
        "tipo": "Garden 2 e 3 quartos · 100% vendido"
      },
      {
        "src": "img/e/rjz-cyrela-like/planta-3.webp",
        "tipo": "Cobertura duplex 2 ou 3 quartos"
      },
      {
        "src": "img/e/rjz-cyrela-like/planta-4.webp",
        "tipo": "Cobertura duplex 3 quartos"
      }
    ],
    "galeria": [
      {
        "src": "img/e/rjz-cyrela-like/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/rjz-cyrela-like/01.webp",
        "legenda": "Edifício e piscina",
        "cat": "fachada"
      },
      {
        "src": "img/e/rjz-cyrela-like/02.webp",
        "legenda": "Fachada ao anoitecer",
        "cat": "fachada"
      },
      {
        "src": "img/e/rjz-cyrela-like/03.webp",
        "legenda": "Acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/rjz-cyrela-like/04.webp",
        "legenda": "Lazer visto de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/rjz-cyrela-like/05.webp",
        "legenda": "Piscina com raia de 25 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/06.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/07.webp",
        "legenda": "Deck e piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/08.webp",
        "legenda": "Solarium",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/09.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/10.webp",
        "legenda": "Alameda ao anoitecer",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/11.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/12.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/13.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/14.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/15.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/rjz-cyrela-like/16.webp",
        "legenda": "Sala",
        "cat": "apto"
      },
      {
        "src": "img/e/rjz-cyrela-like/17.webp",
        "legenda": "Sala integrada",
        "cat": "apto"
      },
      {
        "src": "img/e/rjz-cyrela-like/18.webp",
        "legenda": "Quarto",
        "cat": "apto"
      },
      {
        "src": "img/e/rjz-cyrela-like/19.webp",
        "legenda": "Varanda",
        "cat": "apto"
      },
      {
        "src": "img/e/rjz-cyrela-like/20.webp",
        "legenda": "Living",
        "cat": "apto"
      },
      {
        "src": "img/e/rjz-cyrela-like/21.webp",
        "legenda": "Garden",
        "cat": "apto"
      }
    ],
    "destaques": [
      "Mais de 6 mil m² de lazer",
      "Shuttle para metrô e praia",
      "3 edifícios prontos",
      "714 unidades"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "64 m²",
        "preco": 604465
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "77 m²",
        "preco": 731430
      },
      {
        "tipo": "garden",
        "nome": "Garden 2 e 3 quartos",
        "area": "96 a 122 m²",
        "preco": null,
        "vendido": true
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "162 a 168 m²",
        "preco": 1256453
      }
    ],
    "lazer": [
      "Piscina com raia de 25 m",
      "Piscina infantil",
      "Deck molhado",
      "Solarium",
      "Spa",
      "Churrasqueiras e forno de pizza",
      "Salão de festas",
      "Espaço gourmet",
      "Fitness",
      "Brinquedoteca",
      "Play aventura",
      "Playground",
      "Quadra de areia",
      "Quadra recreativa",
      "Alamedas e jardins",
      "Espelho d'água",
      "Bicicletário"
    ],
    "proximidades": [
      "Shopping Metropolitano Barra",
      "Riocentro",
      "Colégio Marista São José",
      "Perinatal e Hospital Sarah",
      "BRT Transcarioca e Transolímpica",
      "Jeunesse Arena e Parque Olímpico"
    ]
  },
  {
    "slug": "pura",
    "status": "obras",
    "entrega": "Junho de 2027",
    "nome": "Pura",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Rua Escritor Rodrigo Melo Franco, 830 – Ilha Pura, Barra da Tijuca, Rio de Janeiro",
    "chamada": "3 e 4 quartos e coberturas duplex com design Artefacto, de frente para o Parque Ilha Pura e a lagoa.",
    "descricao": "Quatro edifícios (Vida, Alma, Essência e Cor) com 544 unidades no bairro planejado Ilha Pura, com design de interiores Artefacto e painéis de arte do Coletivo MUDA. Lazer com deck espetáculo, parque aquático, pool houses com piscina privativa, spa, estúdio de música, podcast e club house premium, com acesso direto ao Parque Ilha Pura, de 72 mil m², com paisagismo do escritório Burle Marx.",
    "cor": "#D2532F",
    "tema": {
      "escuro": "#1C2B4A",
      "acento": "#F08A5D"
    },
    "pitch": {
      "titulo": "O encontro do essencial com o extraordinário.",
      "desejos": [
        {
          "t": "Design Artefacto",
          "d": "Áreas comuns assinadas pela marca que é referência em design de alto padrão no Brasil há 50 anos."
        },
        {
          "t": "Parque de 72 mil m² na porta",
          "d": "Acesso direto ao Parque Ilha Pura, com paisagismo Burle Marx e vista para a lagoa."
        },
        {
          "t": "Lazer de resort e de criação",
          "d": "Parque aquático, pool houses com piscina privativa, spa, estúdio de música e podcast."
        }
      ],
      "escassez": "Fase I com unidades nos edifícios Essência e Cor. As coberturas duplex são poucas por edifício.",
      "urgencia": "A tabela de lançamento é a melhor condição do empreendimento e muda a cada etapa de vendas.",
      "fomo": "Ilha Pura é um bairro pronto, com parque, mall e escola a pé. Quem entra na Fase I garante as melhores posições de vista para a lagoa.",
      "local": "No bairro planejado Ilha Pura, com Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "capa": "img/e/pura/capa.webp",
    "localFoto": "img/e/pura/local.webp",
    "plantas": [
      {
        "src": "img/e/pura/planta-0.webp",
        "tipo": "4 quartos com 2 suítes"
      },
      {
        "src": "img/e/pura/planta-1.webp",
        "tipo": "3 quartos"
      },
      {
        "src": "img/e/pura/planta-2.webp",
        "tipo": "Cobertura duplex · pavimento inferior"
      },
      {
        "src": "img/e/pura/planta-3.webp",
        "tipo": "Cobertura duplex · pavimento superior"
      }
    ],
    "galeria": [
      {
        "src": "img/e/pura/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/pura/01.webp",
        "legenda": "Edifícios ao anoitecer",
        "cat": "fachada"
      },
      {
        "src": "img/e/pura/02.webp",
        "legenda": "Lobby com painel do Coletivo MUDA",
        "cat": "fachada"
      },
      {
        "src": "img/e/pura/03.webp",
        "legenda": "Ilha Pura e lagoa",
        "cat": "vista"
      },
      {
        "src": "img/e/pura/04.webp",
        "legenda": "Lazer visto de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/pura/05.webp",
        "legenda": "Parque Ilha Pura, paisagismo Burle Marx",
        "cat": "vista"
      },
      {
        "src": "img/e/pura/06.webp",
        "legenda": "Deck espetáculo",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/07.webp",
        "legenda": "Piscinas",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/08.webp",
        "legenda": "Pool house com piscina privativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/09.webp",
        "legenda": "Parque aquático e deck",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/10.webp",
        "legenda": "Churrasqueiras com forno de pizza",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/11.webp",
        "legenda": "Salão de festas adulto",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/12.webp",
        "legenda": "Podcast",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/13.webp",
        "legenda": "Estúdio de música",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/14.webp",
        "legenda": "Club house premium",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/15.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/16.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/17.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/18.webp",
        "legenda": "Sala de spinning",
        "cat": "lazer"
      },
      {
        "src": "img/e/pura/19.webp",
        "legenda": "Living",
        "cat": "apto"
      },
      {
        "src": "img/e/pura/20.webp",
        "legenda": "Design Artefacto",
        "cat": "apto"
      }
    ],
    "destaques": [
      "Design Artefacto",
      "Parque de 72 mil m²",
      "Vista para a lagoa",
      "Coberturas duplex até 286 m²"
    ],
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "118 a 127 m²",
        "preco": 1199000
      },
      {
        "tipo": "4q",
        "nome": "4 quartos com 2 suítes",
        "area": "124 a 126 m²",
        "preco": 1259000
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "250 a 264 m²",
        "preco": 2349472
      }
    ],
    "lazer": [
      "Deck espetáculo",
      "Parque aquático",
      "Piscina adulto de 25 m",
      "Solário",
      "Pool houses com piscina privativa",
      "Pool bar",
      "Fire pit",
      "Churrasqueiras com forno de pizza",
      "Spa externo",
      "Espaço refúgio",
      "Playground",
      "Fitness externo",
      "Pet place",
      "Acesso ao Parque Ilha Pura",
      "Spa",
      "Sauna",
      "Salão de beleza",
      "Academia",
      "Pet care",
      "Brinquedoteca",
      "Sala de festas infantis",
      "Salão de festas teen",
      "Salão de festas adulto",
      "Jogos virtuais e analógicos",
      "Bar central",
      "Espaço gourmet",
      "Club house premium",
      "Estúdio de música",
      "Podcast",
      "Sala de reunião",
      "Chroma key"
    ],
    "proximidades": [
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Vogue Square – 11 min",
      "Praia da Barra – 14 min",
      "Village Mall – 16 min"
    ]
  },
  {
    "slug": "oro",
    "status": "obras",
    "entrega": "Fase I: março de 2027 · Fase II (Alianza): julho de 2027",
    "nome": "ORO",
    "assinatura": "Ilha Pura by Ornare",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#9A6B3A",
    "tema": {
      "escuro": "#3B2A1A",
      "acento": "#D9B27C"
    },
    "chamada": "Apartamentos de 3 e 4 suítes de 171 a 227 m² e coberturas de até 461 m², com marcenaria Ornare e vista para a lagoa.",
    "descricao": "Edifícios Anklet, Collar, Anillo e Alianza no bairro planejado Ilha Pura, com assinatura de interiores da Ornare. Apartamentos amplos com varanda gourmet e coberturas com piscina privativa, lazer com piscina de raia, spa, sauna, cinema e deck com vista para o Parque Ilha Pura e a Lagoa da Barra.",
    "pitch": {
      "titulo": "Raro como uma joia, feito sob medida.",
      "desejos": [
        {
          "t": "Assinatura Ornare",
          "d": "Marcenaria e design da Ornare, referência em alto padrão no Brasil e no exterior."
        },
        {
          "t": "Vista para a lagoa",
          "d": "Plantas de 171 a 227 m² voltadas para o Parque Ilha Pura e a Lagoa da Barra."
        },
        {
          "t": "Coberturas com piscina",
          "d": "Até 461 m² com piscina privativa e terraço para receber."
        }
      ],
      "escassez": "Poucas unidades por andar e coberturas contadas em cada edifício.",
      "urgencia": "A Fase I entrega em março de 2027: quem fecha agora ainda paga parte da entrada em parcelas antes das chaves.",
      "fomo": "Apartamentos deste tamanho com vista para a lagoa são raros na Barra. Quando a Fase I for entregue, a escolha de andar e vista será bem menor.",
      "local": "No ORO, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "171 m²",
        "preco": 1723156
      },
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "area": "178 a 227 m²",
        "preco": 1784900
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "351 a 461 m²",
        "preco": 3628294
      }
    ],
    "destaques": [
      "Interiores Ornare",
      "Vista para a lagoa",
      "Coberturas até 461 m²",
      "Parque Ilha Pura"
    ],
    "lazer": [
      "Piscina com raia",
      "Piscina de lazer",
      "Pool lounge",
      "Deck com vista para o parque",
      "Espaço gourmet",
      "Salão de jogos",
      "Cinema",
      "Brinquedoteca",
      "Espaço baby",
      "Playground",
      "Spa",
      "Sauna",
      "Salão de beleza",
      "Massagem",
      "Fitness",
      "Quadra de areia",
      "Quadra de areia com prainha",
      "Pet place",
      "Acesso ao Parque Ilha Pura"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Praia da Barra – 14 min"
    ],
    "capa": "img/e/oro/capa.webp",
    "localFoto": "img/e/oro/local.webp",
    "galeria": [
      {
        "src": "img/e/oro/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/oro/01.webp",
        "legenda": "Edifícios e lazer",
        "cat": "fachada"
      },
      {
        "src": "img/e/oro/02.webp",
        "legenda": "Pôr do sol sobre a lagoa",
        "cat": "vista"
      },
      {
        "src": "img/e/oro/03.webp",
        "legenda": "Parque Ilha Pura",
        "cat": "vista"
      },
      {
        "src": "img/e/oro/04.webp",
        "legenda": "Lounge",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/05.webp",
        "legenda": "Deck gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/06.webp",
        "legenda": "Lazer ao anoitecer",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/07.webp",
        "legenda": "Piscina com raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/08.webp",
        "legenda": "Piscinas vistas de cima",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/09.webp",
        "legenda": "Pool lounge",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/10.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/11.webp",
        "legenda": "Salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/12.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/13.webp",
        "legenda": "Cinema",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/14.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/15.webp",
        "legenda": "Sauna",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/16.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/oro/17.webp",
        "legenda": "Living com vista",
        "cat": "apto"
      },
      {
        "src": "img/e/oro/18.webp",
        "legenda": "Sala de jantar",
        "cat": "apto"
      },
      {
        "src": "img/e/oro/19.webp",
        "legenda": "Quarto",
        "cat": "apto"
      },
      {
        "src": "img/e/oro/20.webp",
        "legenda": "Suíte master",
        "cat": "apto"
      }
    ],
    "plantas": [
      {
        "src": "img/e/oro/planta-0.webp",
        "tipo": "Anklet · 3 suítes"
      },
      {
        "src": "img/e/oro/planta-1.webp",
        "tipo": "Anklet · cobertura duplex"
      },
      {
        "src": "img/e/oro/planta-2.webp",
        "tipo": "Anillo · 4 suítes"
      },
      {
        "src": "img/e/oro/planta-3.webp",
        "tipo": "Anillo · cobertura duplex"
      }
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Rua Escritor Rodrigo Melo Franco, 1020 – Ilha Pura, Barra Olímpica, Rio de Janeiro"
  },
  {
    "slug": "elos",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Elos",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#1E9BD7",
    "tema": {
      "escuro": "#0E3A4F",
      "acento": "#9BD54A"
    },
    "chamada": "2 a 4 quartos e coberturas duplex prontos para morar, com acesso direto ao Parque Ilha Pura.",
    "descricao": "Cinco edifícios (Íris, Jasmim, Lótus, Agave e Lírio) prontos no bairro planejado Ilha Pura. Plantas de 2 quartos com 86 m², 3 e 4 quartos de 110 a 126 m² e coberturas duplex de até 5 quartos. Lazer com piscina adulto com deck molhado, piscina aquecida, wet play, coworking, pub e acesso direto ao parque.",
    "pitch": {
      "titulo": "Pronto para viver tudo o que o Ilha Pura oferece.",
      "desejos": [
        {
          "t": "Pronto para morar",
          "d": "Assine e mude: sem obra, sem espera e com o bairro já funcionando."
        },
        {
          "t": "Parque na porta",
          "d": "Acesso direto ao Parque Ilha Pura, com 72 mil m² de verde e lagos."
        },
        {
          "t": "Lazer para todas as idades",
          "d": "Wet play, brinquedoteca, piscina aquecida, coworking e pub com varanda."
        }
      ],
      "escassez": "Últimas unidades prontas nos cinco edifícios do Elos.",
      "urgencia": "Imóvel pronto: o financiamento sai em poucas semanas e a mudança é imediata.",
      "fomo": "Enquanto você espera um lançamento, quem compra no Elos já está morando no Ilha Pura.",
      "local": "No Elos, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "86 m²",
        "preco": 938668
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "110 a 125 m²",
        "preco": 1172477
      },
      {
        "tipo": "4q",
        "nome": "4 quartos",
        "area": "123 a 125 m²",
        "preco": 1224107
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "158 a 257 m²",
        "preco": 1480714
      }
    ],
    "destaques": [
      "Pronto para morar",
      "Acesso direto ao parque",
      "Piscina aquecida",
      "5 edifícios"
    ],
    "lazer": [
      "Piscina adulto com deck molhado",
      "Piscina infantil",
      "Wet play",
      "Bar da piscina",
      "Piscina aquecida",
      "Sauna a vapor",
      "Área gourmet",
      "Pub com varanda",
      "Salão de festas adulto",
      "Espaço jogos",
      "Brinquedoteca kids",
      "Brinquedoteca baby",
      "Minicidade",
      "Espaço piquenique",
      "Tenda zen e redário",
      "Fitness",
      "Fitness externo",
      "Coworking",
      "Sala de reunião",
      "Acesso ao Parque Ilha Pura"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Praia da Barra – 14 min"
    ],
    "capa": "img/e/elos/capa.webp",
    "localFoto": "img/e/elos/local.webp",
    "galeria": [
      {
        "src": "img/e/elos/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/elos/01.webp",
        "legenda": "Edifícios",
        "cat": "fachada"
      },
      {
        "src": "img/e/elos/02.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/elos/03.webp",
        "legenda": "Ilha Pura vista do alto",
        "cat": "vista"
      },
      {
        "src": "img/e/elos/04.webp",
        "legenda": "Lagoa",
        "cat": "vista"
      },
      {
        "src": "img/e/elos/05.webp",
        "legenda": "Piscinas",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/06.webp",
        "legenda": "Piscina com deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/07.webp",
        "legenda": "Pergolado da piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/08.webp",
        "legenda": "Piscina aquecida",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/09.webp",
        "legenda": "Área gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/10.webp",
        "legenda": "Pub",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/11.webp",
        "legenda": "Espaço jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/12.webp",
        "legenda": "Minicidade",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/13.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/14.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/15.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/16.webp",
        "legenda": "Sala de reunião",
        "cat": "lazer"
      },
      {
        "src": "img/e/elos/17.webp",
        "legenda": "Sala",
        "cat": "apto"
      },
      {
        "src": "img/e/elos/18.webp",
        "legenda": "Living",
        "cat": "apto"
      },
      {
        "src": "img/e/elos/19.webp",
        "legenda": "Sala integrada",
        "cat": "apto"
      }
    ],
    "plantas": [
      {
        "src": "img/e/elos/planta-0.webp",
        "tipo": "2 quartos"
      },
      {
        "src": "img/e/elos/planta-1.webp",
        "tipo": "3 quartos com 2 suítes"
      },
      {
        "src": "img/e/elos/planta-2.webp",
        "tipo": "3 quartos"
      },
      {
        "src": "img/e/elos/planta-3.webp",
        "tipo": "4 quartos"
      },
      {
        "src": "img/e/elos/planta-4.webp",
        "tipo": "Cobertura duplex"
      }
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Rua Escritor Rodrigo Melo Franco, 580 – Ilha Pura, Barra Olímpica, Rio de Janeiro – CEP 22783-124"
  },
  {
    "slug": "saint-michel",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Saint Michel",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#7A1F2B",
    "tema": {
      "escuro": "#4A1219",
      "acento": "#C9A35A"
    },
    "chamada": "3 e 4 quartos de 131 a 160 m² e coberturas de até 283 m², prontos para morar e interligados ao Parque Ilha Pura.",
    "descricao": "Cinco edifícios (Bordeaux, Bourgogne, Provence, Alsace e Champagne) prontos em um terreno de 21 mil m², com 476 unidades. Lazer completo com spa e piscina indoor, piscinas externas, espaço gourmet, pub, salão de jogos e acesso direto ao Parque Ilha Pura.",
    "pitch": {
      "titulo": "A vida é melhor no plural.",
      "desejos": [
        {
          "t": "Plantas amplas",
          "d": "3 quartos de 131 a 142 m² e 4 quartos de 160 m², com espaço para a família toda."
        },
        {
          "t": "Spa com piscina indoor",
          "d": "Bem-estar o ano inteiro, além das piscinas externas com deck."
        },
        {
          "t": "Interligado ao parque",
          "d": "Do condomínio direto para o Parque Ilha Pura, com 72 mil m² de verde."
        }
      ],
      "escassez": "Restam poucas unidades nos cinco edifícios, e as coberturas são contadas.",
      "urgencia": "Pronto para morar: você assina, financia e muda em poucas semanas.",
      "fomo": "Apartamento de 160 m² pronto, com parque na porta, é cada vez mais difícil de encontrar na Barra.",
      "local": "No Saint Michel, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "134 a 142 m²",
        "preco": 1219542
      },
      {
        "tipo": "4q",
        "nome": "4 quartos",
        "area": "160 m²",
        "preco": 1574482
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura",
        "area": "281 m²",
        "preco": 2242046
      }
    ],
    "destaques": [
      "Pronto para morar",
      "Spa com piscina indoor",
      "Interligado ao parque",
      "476 unidades"
    ],
    "lazer": [
      "Piscinas externas com deck",
      "Bar da piscina",
      "Spa com piscina indoor",
      "Sauna",
      "Salão de beleza",
      "Fitness",
      "Espaço gourmet",
      "Salão de festas",
      "Pub",
      "Salão de jogos",
      "Espaço games",
      "Espaço multiuso",
      "Brinquedoteca",
      "Espaço baby",
      "Playground",
      "Parque infantil",
      "Lounge",
      "Acesso ao Parque Ilha Pura"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Praia da Barra – 14 min"
    ],
    "capa": "img/e/saint-michel/capa.webp",
    "localFoto": "img/e/saint-michel/local.webp",
    "galeria": [
      {
        "src": "img/e/saint-michel/00.webp",
        "legenda": "Edifícios e lagoa",
        "cat": "fachada"
      },
      {
        "src": "img/e/saint-michel/01.webp",
        "legenda": "Portaria",
        "cat": "fachada"
      },
      {
        "src": "img/e/saint-michel/02.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/saint-michel/03.webp",
        "legenda": "Ilha Pura ao anoitecer",
        "cat": "vista"
      },
      {
        "src": "img/e/saint-michel/04.webp",
        "legenda": "Lazer visto de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/saint-michel/05.webp",
        "legenda": "Piscina à noite",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/06.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/07.webp",
        "legenda": "Espaço gourmet externo",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/08.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/09.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/10.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/11.webp",
        "legenda": "Salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/12.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/13.webp",
        "legenda": "Spa com piscina indoor",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/14.webp",
        "legenda": "Lounge",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/15.webp",
        "legenda": "Pub",
        "cat": "lazer"
      },
      {
        "src": "img/e/saint-michel/16.webp",
        "legenda": "Living",
        "cat": "apto"
      },
      {
        "src": "img/e/saint-michel/17.webp",
        "legenda": "Sala",
        "cat": "apto"
      },
      {
        "src": "img/e/saint-michel/18.webp",
        "legenda": "Quarto",
        "cat": "apto"
      },
      {
        "src": "img/e/saint-michel/19.webp",
        "legenda": "Suíte",
        "cat": "apto"
      },
      {
        "src": "img/e/saint-michel/20.webp",
        "legenda": "Varanda com vista",
        "cat": "apto"
      }
    ],
    "plantas": [
      {
        "src": "img/e/saint-michel/planta-0.webp",
        "tipo": "4 quartos"
      },
      {
        "src": "img/e/saint-michel/planta-1.webp",
        "tipo": "3 quartos"
      },
      {
        "src": "img/e/saint-michel/planta-2.webp",
        "tipo": "Cobertura"
      }
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Rua Escritor Rodrigo Melo Franco, 160 – Ilha Pura, Barra Olímpica, Rio de Janeiro"
  },
  {
    "slug": "millenio",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Millenio",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#1F3F66",
    "tema": {
      "escuro": "#13284A",
      "acento": "#7FC3D9"
    },
    "chamada": "Residencial com 2 suítes de 77 a 83 m², pronto para morar no bairro planejado Ilha Pura.",
    "descricao": "Três edifícios (Chicago, Singapura e Sydney) com 408 unidades, prontos no Ilha Pura, em um terreno de 11 mil m² com paisagismo de Benedito Abbud. Plantas double suíte de 77 a 83 m², com hall independente para as suítes e home suíte de até 54 m². Lazer com piscinas, fitness, espaço gourmet, bar, salão de jogos, spa, sala de reunião e playground, com o parque e o Ilha Pura Mall a poucos passos.",
    "pitch": {
      "titulo": "Duas suítes, pronto para morar, no melhor do Ilha Pura.",
      "desejos": [
        {
          "t": "Duas suítes",
          "d": "Privacidade para o casal, para quem divide o apartamento ou para receber hóspedes."
        },
        {
          "t": "Pronto para morar",
          "d": "Mude já, sem obra e sem espera."
        },
        {
          "t": "Ótimo para investir",
          "d": "Planta compacta e versátil, fácil de alugar no Ilha Pura."
        }
      ],
      "escassez": "Restam poucas unidades nos edifícios Chicago, Singapura e Sydney.",
      "urgencia": "Imóvel pronto: aluguel ou mudança começam logo após o financiamento.",
      "fomo": "Cada mês sem o seu imóvel é um mês de aluguel pago para outra pessoa.",
      "local": "No Millenio, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 suítes (double suíte)",
        "area": "79 a 83 m²",
        "preco": 784292
      }
    ],
    "destaques": [
      "Pronto para morar",
      "2 suítes",
      "Ideal para investir",
      "Parque Ilha Pura"
    ],
    "lazer": [
      "Piscina adulto com deck",
      "Piscina infantil",
      "Spa externo",
      "Bar da piscina",
      "Praça das jabuticabeiras",
      "Fitness",
      "Espaço gourmet",
      "Bar",
      "Salão de festas",
      "Salão de jogos",
      "Spa",
      "Massagem",
      "Sala de reunião",
      "Brinquedoteca",
      "Playground",
      "Acesso ao Parque Ilha Pura"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Praia da Barra – 14 min"
    ],
    "capa": "img/e/millenio/capa.webp",
    "localFoto": "img/e/millenio/local.webp",
    "galeria": [
      {
        "src": "img/e/millenio/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/millenio/01.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/millenio/02.webp",
        "legenda": "Hall",
        "cat": "fachada"
      },
      {
        "src": "img/e/millenio/03.webp",
        "legenda": "Piscinas vistas de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/millenio/04.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/05.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/06.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/07.webp",
        "legenda": "Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/08.webp",
        "legenda": "Salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/09.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/10.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/11.webp",
        "legenda": "Massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/12.webp",
        "legenda": "Sala de reunião",
        "cat": "lazer"
      },
      {
        "src": "img/e/millenio/13.webp",
        "legenda": "Playground",
        "cat": "lazer"
      }
    ],
    "plantas": [
      {
        "src": "img/e/millenio/planta-0.webp",
        "tipo": "2 suítes"
      },
      {
        "src": "img/e/millenio/planta-1.webp",
        "tipo": "2 suítes · opção"
      }
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Av. Abraham Medina, 355 – Ilha Pura, Barra Olímpica, Rio de Janeiro"
  },
  {
    "slug": "viure",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Viure",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#1E5C66",
    "tema": {
      "escuro": "#123A40",
      "acento": "#E3B65B"
    },
    "chamada": "2 quartos de 85 m², pronto para morar no Ilha Pura. 3 quartos e coberturas já 100% vendidos.",
    "descricao": "Edifícios Dalí, Miró, Picasso e Gaudí, com projeto de arquitetura da Raiar, decoração de Débora Aguiar e paisagismo de Benedito Abbud. Pensado para famílias jovens, com complexo de piscinas, piscina com raia de 25 m, cinema, garage band, espaço office e spa.",
    "pitch": {
      "titulo": "Espaços pensados para a família crescer junto.",
      "desejos": [
        {
          "t": "Complexo de piscinas",
          "d": "Piscina com raia de 25 m, piscina infantil e deck com spa."
        },
        {
          "t": "Lazer para todas as idades",
          "d": "Cinema, garage band, salão teen, brinquedoteca e playground."
        },
        {
          "t": "Pronto para morar",
          "d": "Assine e mude, no bairro planejado Ilha Pura."
        }
      ],
      "escassez": "Os 3 quartos e as coberturas já estão 100% vendidos. Restam unidades de 2 quartos.",
      "urgencia": "Com as outras tipologias esgotadas, os 2 quartos são a última chance de morar no Viure.",
      "fomo": "Quem esperou ficou sem 3 quartos e sem cobertura. Os últimos 2 quartos vão pelo mesmo caminho.",
      "local": "No Viure, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall, Colégio pH e mercado a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "85 m²",
        "preco": 890000
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "110 a 115 m²",
        "preco": null,
        "vendido": true
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "157 a 250 m²",
        "preco": null,
        "vendido": true
      }
    ],
    "destaques": [
      "Pronto para morar",
      "Piscina com raia de 25 m",
      "Cinema e garage band",
      "Paisagismo Benedito Abbud"
    ],
    "lazer": [
      "Complexo de piscinas",
      "Piscina com raia de 25 m",
      "Piscina infantil",
      "Deck com spa",
      "Playground",
      "Espaço gourmet",
      "Salão de festas adulto",
      "Salão teen",
      "Garage band",
      "Espaço jogos",
      "Espaço office",
      "Cinema",
      "Festas infantil",
      "Spa",
      "Massagem",
      "Lobby"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall, Colégio pH e mercado – a pé",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Américas Shopping – 10 min",
      "Praia da Barra – 14 min"
    ],
    "capa": "img/e/viure/capa.webp",
    "localFoto": "img/e/viure/local.webp",
    "galeria": [
      {
        "src": "img/e/viure/00.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/viure/01.webp",
        "legenda": "Edifícios e piscinas vistos do alto",
        "cat": "vista"
      },
      {
        "src": "img/e/viure/02.webp",
        "legenda": "Complexo de piscinas",
        "cat": "vista"
      },
      {
        "src": "img/e/viure/03.webp",
        "legenda": "Piscina com raia de 25 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/04.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/05.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/06.webp",
        "legenda": "Deck com spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/07.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/08.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/09.webp",
        "legenda": "Salão teen",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/10.webp",
        "legenda": "Garage band e jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/11.webp",
        "legenda": "Espaço office",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/12.webp",
        "legenda": "Cinema",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/13.webp",
        "legenda": "Festas infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/14.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/viure/15.webp",
        "legenda": "Massagem",
        "cat": "lazer"
      }
    ],
    "plantas": [
      {
        "src": "img/e/viure/planta-0.webp",
        "tipo": "2 quartos"
      },
      {
        "src": "img/e/viure/planta-1.webp",
        "tipo": "3 quartos · 100% vendido"
      },
      {
        "src": "img/e/viure/planta-2.webp",
        "tipo": "Cobertura duplex · 100% vendido"
      }
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Rua Escritor Rodrigo Melo Franco, 400 – Ilha Pura, Barra Olímpica, Rio de Janeiro"
  },
  {
    "slug": "astra",
    "status": "obras",
    "entrega": "Fase 1 (Selene e Luna): fevereiro de 2027 · Fase 2 (Gaia): abril de 2027",
    "nome": "Astra",
    "assinatura": "Ilha Pura",
    "incorporadora": "Ilha Pura Empreendimento Imobiliário",
    "cor": "#1593B0",
    "tema": {
      "escuro": "#0B4D63",
      "acento": "#7FD6E6"
    },
    "chamada": "2 quartos e double suítes de 86 a 94 m² no Ilha Pura, com spa, piscina aquecida e quadras de saibro.",
    "descricao": "Edifícios Luna, Lyra, Selene e Gaia no bairro planejado Ilha Pura, com plantas de 2 quartos e double suítes de 86 a 94 m² e varanda gourmet. Lazer com piscina, spa com piscina aquecida, sauna seca e úmida, massagem, academia, espaço gourmet, braseiro, quadras de saibro e minimercado, ao lado do Parque Ilha Pura.",
    "pitch": {
      "titulo": "Uma paisagem que você não vai esquecer.",
      "desejos": [
        {
          "t": "Double suítes",
          "d": "Duas suítes com o mesmo padrão: ideal para casais, quem divide o apartamento ou investe."
        },
        {
          "t": "Spa com piscina aquecida",
          "d": "Sauna seca e úmida, massagem e piscina aquecida para usar o ano inteiro."
        },
        {
          "t": "Esporte no dia a dia",
          "d": "Quadras de saibro, academia e o Parque Ilha Pura logo ao lado."
        }
      ],
      "escassez": "Lançamento com mais de 500 unidades vendidas em menos de 48 horas.",
      "urgencia": "A Fase 1 entrega em fevereiro de 2027. Quem fecha agora ainda escolhe entre as últimas unidades.",
      "fomo": "Mais de 500 famílias garantiram o seu Astra em 48 horas. As unidades que restam são as últimas.",
      "local": "No Astra, no bairro planejado Ilha Pura, com o Parque Ilha Pura (72 mil m², paisagismo Burle Marx), Ilha Pura Mall e Colégio pH a pé, perto do Parque Olímpico, a 6 minutos da Av. das Américas e a 10 minutos da Praia do Recreio."
    },
    "capa": "img/e/astra/capa.webp",
    "localFoto": "img/e/astra/local.webp",
    "plantas": [
      {
        "src": "img/e/astra/planta-0.webp",
        "tipo": "2 quartos"
      },
      {
        "src": "img/e/astra/planta-1.webp",
        "tipo": "2 quartos · opção"
      },
      {
        "src": "img/e/astra/planta-2.webp",
        "tipo": "Double suítes"
      },
      {
        "src": "img/e/astra/planta-3.webp",
        "tipo": "Double suítes · opção"
      }
    ],
    "galeria": [
      {
        "src": "img/e/astra/00.webp",
        "legenda": "Edifícios",
        "cat": "fachada"
      },
      {
        "src": "img/e/astra/01.webp",
        "legenda": "Acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/astra/02.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/astra/03.webp",
        "legenda": "Fachadas e montanhas",
        "cat": "fachada"
      },
      {
        "src": "img/e/astra/04.webp",
        "legenda": "Ilha Pura ao pôr do sol",
        "cat": "vista"
      },
      {
        "src": "img/e/astra/05.webp",
        "legenda": "Ilha Pura vista do alto",
        "cat": "vista"
      },
      {
        "src": "img/e/astra/06.webp",
        "legenda": "Quadras de saibro vistas de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/astra/07.webp",
        "legenda": "Parque Ilha Pura",
        "cat": "vista"
      },
      {
        "src": "img/e/astra/08.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/astra/09.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/astra/10.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/astra/11.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/astra/12.webp",
        "legenda": "Salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/astra/13.webp",
        "legenda": "Varanda com vista",
        "cat": "apto"
      },
      {
        "src": "img/e/astra/14.webp",
        "legenda": "Sala e cozinha",
        "cat": "apto"
      },
      {
        "src": "img/e/astra/15.webp",
        "legenda": "Quarto",
        "cat": "apto"
      }
    ],
    "destaques": [
      "500 unidades vendidas em 48h",
      "Spa com piscina aquecida",
      "Quadras de saibro",
      "Double suítes"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "87 a 94 m²",
        "preco": 872439
      },
      {
        "tipo": "2q",
        "nome": "Double suítes",
        "area": "87 a 94 m²",
        "preco": 854215
      }
    ],
    "lazer": [
      "Piscina adulto",
      "Piscina infantil",
      "Spa com piscina aquecida",
      "Sauna seca",
      "Sauna úmida",
      "Massagem",
      "Academia",
      "Espaço vida saudável",
      "Espaço gourmet",
      "Braseiro",
      "Salão de festas",
      "Salão de jogos",
      "Brinquedoteca",
      "Quadras de saibro",
      "Lago das plantas aquáticas",
      "Fonte da inspiração",
      "Minimercado",
      "Pet place"
    ],
    "proximidades": [
      "Parque Ilha Pura – acesso direto",
      "Ilha Pura Mall – 6 min",
      "Parque Olímpico – próximo",
      "Av. das Américas – 6 min",
      "Praia do Recreio – 10 min",
      "Av. Ayrton Senna – 11 min",
      "Praia da Barra – 15 min"
    ],
    "bairro": "Barra Olímpica · Ilha Pura",
    "endereco": "Av. Abraham Medina, 655 – Ilha Pura, Barra Olímpica, Rio de Janeiro – CEP 22783-123"
  },
  {
    "slug": "cyano",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Cyano",
    "assinatura": "Exclusive Residences",
    "incorporadora": "Gafisa e Calçada",
    "bairro": "Barra da Tijuca · Praia da Barra (Av. Lúcio Costa)",
    "endereco": "Av. Lúcio Costa, 4.260 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#19B5A8",
    "tema": {
      "escuro": "#0B3B3F",
      "acento": "#1CD4C6"
    },
    "estilo": "cyano",
    "kickers": {
      "arquiteto": "Dois arquitetos de renome",
      "porque": "Mansões suspensas · De frente para o mar",
      "galeria": "Não diga nada, apenas admire",
      "precos": "Plantas e valores",
      "plantas": "Plantas",
      "lazer": "Até a área comum é incomum",
      "local": "Av. Lúcio Costa, 4.260 · Posto 6",
      "final": "Apenas inédito. E incomparável."
    },
    "manifesto": {
      "frase": "Apenas mais para quem achava que já tinha tudo.",
      "autor": "Cyano Exclusive Residences"
    },
    "arquiteto": {
      "titulo": "Apenas tudo que há de inovação e sofisticação. E em dobro.",
      "texto": "Alexandre Feu assina arquitetura, fachada, interiores e paisagismo, e Casé Lima, a arquitetura. O projeto traz a praia da Barra para dentro do condomínio: espelhos d’água e piscinas fluentes entre os prédios, com cores e materiais que dão continuidade à areia e ao mar.",
      "foto": "img/e/cyano/h01.webp",
      "legenda": "Detalhe da fachada do Cyano"
    },
    "fundoFinal": "img/e/cyano/06.webp",
    "chamada": "Mansões suspensas de frente para o mar: 4 e 6 suítes de 286 a 871 m² e coberturas lineares de até 889 m², prontas para morar.",
    "descricao": "Apenas 45 unidades em três edifícios baixos de cinco andares (Mare, Sabbia e Cielo), na Av. Lúcio Costa, de frente para a Praia da Barra. São 40 apartamentos e 5 coberturas lineares, todos voltados para o mar, com varanda gourmet, acesso exclusivo por edifício e box privativo na garagem em parte das unidades. Lazer com piscina de raia de 25 m, piscina climatizada, spa, wine bar e fitness. Realização Gafisa e desenvolvimento Calçada.",
    "pitch": {
      "titulo": "Apenas 45 mansões suspensas de frente para o mar.",
      "desejos": [
        {
          "t": "De frente para o mar",
          "d": "Todas as unidades são voltadas para o mar da Barra, na Av. Lúcio Costa."
        },
        {
          "t": "Mansões suspensas",
          "d": "Plantas de 286 a 871 m² e coberturas lineares de até 889 m², com varanda gourmet."
        },
        {
          "t": "Exclusividade real",
          "d": "Apenas 45 unidades em três edifícios de cinco andares, com acesso exclusivo por edifício."
        }
      ],
      "escassez": "Apenas 45 unidades em todo o condomínio, todas de frente para o mar.",
      "urgencia": "Unidades prontas para visitar e morar, de frente para o mar. Consulte a disponibilidade com um consultor.",
      "fomo": "Imóveis novos de frente para o mar na Lúcio Costa praticamente não existem mais. Quando estas unidades forem vendidas, não haverá outras iguais.",
      "local": "Na Av. Lúcio Costa, 4.260, de frente para a Praia da Barra da Tijuca, em um trecho nobre da orla, com comércio, restaurantes e serviços da Barra por perto."
    },
    "capa": "img/e/cyano/k00.webp",
    "capaPos": "50% 28%",
    "localFoto": "img/e/cyano/local.webp",
    "plantas": [
      {
        "src": "img/e/cyano/planta-0.webp",
        "tipo": "Ed. Mare · 6 suítes · 871 m²"
      },
      {
        "src": "img/e/cyano/planta-1.webp",
        "tipo": "Ed. Mare · cobertura 889 m²"
      },
      {
        "src": "img/e/cyano/planta-2.webp",
        "tipo": "Ed. Sabbia · 4 suítes · 367 m²"
      },
      {
        "src": "img/e/cyano/planta-3.webp",
        "tipo": "Ed. Sabbia · cobertura 601 m²"
      },
      {
        "src": "img/e/cyano/planta-4.webp",
        "tipo": "Ed. Cielo · 4 suítes · 286 m²"
      },
      {
        "src": "img/e/cyano/planta-5.webp",
        "tipo": "Ed. Cielo · cobertura 619 m²"
      }
    ],
    "galeria": [
      {
        "src": "img/e/cyano/k00.webp",
        "legenda": "Fachada na Av. Lúcio Costa, 4.260",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/f00.webp",
        "legenda": "Fachada de frente para o mar",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/f01.webp",
        "legenda": "Ed. Mare e lazer",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/f02.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/f03.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/f04.webp",
        "legenda": "Hall com escada escultural",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/g00.webp",
        "legenda": "Acesso Ed. Mare",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/g01.webp",
        "legenda": "Fachada e lounge externo",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/h00.webp",
        "legenda": "Fachada com a Pedra da Gávea",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/h01.webp",
        "legenda": "Detalhe da fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/h02.webp",
        "legenda": "Entrada do Ed. Cielo",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/k02.webp",
        "legenda": "Espelho d'água e fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/cyano/k01.webp",
        "legenda": "Na orla da Barra, entre coqueiros",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/f05.webp",
        "legenda": "Lazer visto de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/f06.webp",
        "legenda": "Lazer ao anoitecer, visto de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/f07.webp",
        "legenda": "Piscinas à noite",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/05.webp",
        "legenda": "Mar da Barra",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/06.webp",
        "legenda": "Praia da Barra",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/g02.webp",
        "legenda": "Jardins com vista para a Pedra da Gávea",
        "cat": "vista"
      },
      {
        "src": "img/e/cyano/f08.webp",
        "legenda": "Piscinas e jardins ao entardecer",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f09.webp",
        "legenda": "Piscina com raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f10.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f11.webp",
        "legenda": "Espreguiçadeiras na água",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f12.webp",
        "legenda": "Wine bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f13.webp",
        "legenda": "Bar e salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f14.webp",
        "legenda": "Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f15.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f16.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f17.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/f18.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g03.webp",
        "legenda": "Piscina entre palmeiras",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g04.webp",
        "legenda": "Piscina com cabanas",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g05.webp",
        "legenda": "Piscina climatizada com raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g07.webp",
        "legenda": "Recepção do spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g08.webp",
        "legenda": "Sala de massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g09.webp",
        "legenda": "Fitness Technogym",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g10.webp",
        "legenda": "Quadra de squash",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/g11.webp",
        "legenda": "Quadra poliesportiva",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/h03.webp",
        "legenda": "Lounge do spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/h04.webp",
        "legenda": "Sauna seca",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/h05.webp",
        "legenda": "Sala de reunião",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/h06.webp",
        "legenda": "Sala de estudos",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/k03.webp",
        "legenda": "Piscina, cabana e edifício",
        "cat": "lazer"
      },
      {
        "src": "img/e/cyano/23.webp",
        "legenda": "Varanda gourmet com vista para o mar",
        "cat": "apto"
      },
      {
        "src": "img/e/cyano/24.webp",
        "legenda": "Living",
        "cat": "apto"
      },
      {
        "src": "img/e/cyano/25.webp",
        "legenda": "Sala de jantar",
        "cat": "apto"
      },
      {
        "src": "img/e/cyano/26.webp",
        "legenda": "Sala",
        "cat": "apto"
      }
    ],
    "destaques": [
      "De frente para o mar",
      "Apenas 45 unidades",
      "Coberturas de até 889 m²",
      "Pronto para morar"
    ],
    "disponiveis": [{"edificio": "Ed. Mare", "unidade": "101", "tipologia": "6 suítes", "area": "870,60 m²", "preco": 42000000}, {"edificio": "Ed. Mare", "unidade": "401", "tipologia": "6 suítes", "area": "870,60 m²", "preco": 55000000}, {"edificio": "Ed. Mare", "unidade": "601", "tipologia": "Cobertura linear", "area": "889,16 m²", "preco": 69000000}, {"edificio": "Ed. Sabbia", "unidade": "401", "tipologia": "4 suítes", "area": "367,22 m²", "preco": 15500000}, {"edificio": "Ed. Sabbia", "unidade": "503", "tipologia": "4 suítes", "area": "368,73 m²", "preco": 15500000}, {"edificio": "Ed. Sabbia", "unidade": "403", "tipologia": "4 suítes", "area": "368,73 m²", "preco": 13900000}, {"edificio": "Ed. Sabbia", "unidade": "602", "tipologia": "Cobertura linear", "area": "601,04 m²", "preco": 26500000}, {"edificio": "Ed. Cielo", "unidade": "502", "tipologia": "4 suítes", "area": "285,70 m²", "preco": 19980000}, {"edificio": "Ed. Cielo", "unidade": "403", "tipologia": "4 suítes", "area": "290,37 m²", "preco": 11500000}, {"edificio": "Ed. Cielo", "unidade": "301", "tipologia": "4 suítes", "area": "307,14 m²", "preco": 10500000}],
    "unidades": [
      {
        "tipo": "4q",
        "nome": "4 suítes (Ed. Sabbia e Cielo)",
        "area": "286 a 381 m²",
        "preco": 10500000
      },
      {
        "tipo": "6q",
        "nome": "6 suítes (Ed. Mare)",
        "area": "871 m²",
        "preco": 42000000
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear",
        "area": "601 a 889 m²",
        "preco": 26500000
      }
    ],
    "lazer": [
      "Piscina com raia de 25 m",
      "Piscina adulto",
      "Piscina infantil",
      "Deck molhado",
      "Solarium",
      "Bar da piscina",
      "Gazebo",
      "Piscina climatizada",
      "Spa",
      "Sauna a vapor",
      "Massagem",
      "Fitness",
      "Spinning",
      "Squash",
      "Quadra",
      "Espaço gourmet",
      "Varanda gourmet",
      "Wine bar",
      "Salão de festas",
      "Jogos teen",
      "Terraço teen",
      "Brinquedoteca",
      "Terraço kids",
      "Playground",
      "Sala de estudos",
      "Sala de reunião",
      "Pet place"
    ],
    "proximidades": [
      "Praia da Barra – em frente",
      "Av. Lúcio Costa",
      "Av. das Américas",
      "Restaurantes e serviços da orla da Barra"
    ]
  },
  {
    "slug": "gaea",
    "status": "obras",
    "entrega": "Agosto de 2027",
    "nome": "Gaea",
    "assinatura": "Home Resort",
    "incorporadora": "Tegra",
    "bairro": "Barra da Tijuca · Entre a praia e a Av. das Américas",
    "endereco": "Av. Evandro Lins e Silva, 335 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#3E6B5A",
    "tema": {
      "escuro": "#1F3A31",
      "acento": "#B9D3A8"
    },
    "chamada": "3 e 4 suítes de 123 a 171 m², gardens de até 321 m² e coberturas lineares, em um condomínio-resort com 10.200 m² de lazer.",
    "descricao": "Seis edifícios (Bali, Capri, Ischia, Lanai, Moorea e Phuket) em um terreno de 24,5 mil m², com 176 unidades: apartamentos de 3 e 4 suítes, gardens de 3 e 4 suítes e coberturas lineares de 4 suítes. São 10.200 m² dedicados ao lazer, com arquitetura ARQ & URB, fachada FEU Arquitetura, decoração Carlos Rossi e paisagismo Benedito Abbud. Realização Tegra.",
    "pitch": {
      "titulo": "Viver todos os dias como em um resort.",
      "desejos": [
        {
          "t": "10.200 m² de lazer",
          "d": "Uma área de lazer do tamanho de um clube, cercada pelo paisagismo de Benedito Abbud."
        },
        {
          "t": "Gardens de até 321 m²",
          "d": "Gardens de 3 e 4 suítes com área externa privativa, para quem não abre mão de espaço."
        },
        {
          "t": "Todas as unidades com suítes",
          "d": "Apartamentos de 3 e 4 suítes e coberturas lineares de 4 suítes."
        }
      ],
      "escassez": "Os gardens e as coberturas são poucos e muito disputados.",
      "urgencia": "Entrega prevista para agosto de 2027: a entrada ainda pode ser parcelada até as chaves, nas condições da tabela de dezembro.",
      "fomo": "Condomínios com 10 mil m² de lazer são raros na Barra. Quem garante agora escolhe andar, bloco e posição antes dos outros.",
      "local": "Na Av. Evandro Lins e Silva, 335 (com acesso de pedestres pela Av. Afonso Arinos de Melo Franco, 300), entre a Praia da Barra e a Av. das Américas, com o Colégio pH a 1 minuto e o Shopping Downtown a 3 minutos."
    },
    "capa": "img/e/gaea/capa.webp",
    "localFoto": "img/e/gaea/local.webp",
    "plantas": [
      {
        "src": "img/e/gaea/planta-0.webp",
        "tipo": "3 suítes · 123 m²"
      },
      {
        "src": "img/e/gaea/planta-1.webp",
        "tipo": "4 suítes · 170 m²"
      },
      {
        "src": "img/e/gaea/planta-2.webp",
        "tipo": "Garden 3 suítes · 226 m²"
      },
      {
        "src": "img/e/gaea/planta-3.webp",
        "tipo": "Garden 4 suítes · 287 m²"
      },
      {
        "src": "img/e/gaea/planta-4.webp",
        "tipo": "Cobertura linear · 279 m²"
      },
      {
        "src": "img/e/gaea/planta-5.webp",
        "tipo": "Cobertura linear · 301 m²"
      },
      {
        "src": "img/e/gaea/planta-6.webp",
        "tipo": "Cobertura linear · 365 m²"
      },
      {
        "src": "img/e/gaea/planta-7.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/gaea/00.webp",
        "legenda": "Acesso de pedestres",
        "cat": "fachada"
      },
      {
        "src": "img/e/gaea/01.webp",
        "legenda": "Fachada do edifício Ischia",
        "cat": "fachada"
      },
      {
        "src": "img/e/gaea/02.webp",
        "legenda": "Praça de chegada",
        "cat": "fachada"
      },
      {
        "src": "img/e/gaea/03.webp",
        "legenda": "Vista aérea do lazer",
        "cat": "vista"
      },
      {
        "src": "img/e/gaea/04.webp",
        "legenda": "Piscina vista de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/gaea/05.webp",
        "legenda": "Piscina de raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/06.webp",
        "legenda": "Pool houses",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/07.webp",
        "legenda": "Deck panorâmico",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/08.webp",
        "legenda": "Pool Party House",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/09.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/10.webp",
        "legenda": "Salão gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/11.webp",
        "legenda": "GAEA Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/12.webp",
        "legenda": "GAEA Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/13.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/14.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/15.webp",
        "legenda": "Piscina infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/16.webp",
        "legenda": "Quadras de areia",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/17.webp",
        "legenda": "Pet place",
        "cat": "lazer"
      },
      {
        "src": "img/e/gaea/18.webp",
        "legenda": "Sala e terraço da cobertura linear",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gaea/19.webp",
        "legenda": "Suíte master da cobertura",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gaea/20.webp",
        "legenda": "Terraço do garden",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gaea/21.webp",
        "legenda": "Sala ampliada · 4 suítes",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gaea/22.webp",
        "legenda": "Varanda · 3 suítes",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "10.200 m² de lazer",
      "Gardens até 321 m²",
      "3 e 4 suítes",
      "Paisagismo Benedito Abbud"
    ],
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "123 a 126 m²",
        "preco": 2544600
      },
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "area": "170 a 171 m²",
        "preco": 3517880
      },
      {
        "tipo": "garden",
        "nome": "Garden 3 suítes",
        "area": "226 a 267 m²",
        "preco": 3943320
      },
      {
        "tipo": "garden",
        "nome": "Garden 4 suítes",
        "area": "275 a 321 m²",
        "preco": 4713010
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear 4 suítes",
        "area": "279 a 281 m²",
        "preco": 5337140
      }
    ],
    "lazer": [
      "Piscina com raia de 25 m",
      "Deck molhado e solário",
      "Pool houses",
      "Pool Party House (420 m²)",
      "Deck panorâmico",
      "Hidromassagem outdoor",
      "GAEA Bar",
      "GAEA Spa",
      "Academia",
      "Funcional outdoor",
      "Sala multiúso",
      "Salão de festas",
      "Salão gourmet",
      "Churrasqueira",
      "Coworking",
      "Sala de reunião",
      "Brinquedoteca",
      "Playground",
      "Piscina infantil",
      "Quadras de areia",
      "Quadra recreativa",
      "Praça juvenil com tênis de mesa e teqball",
      "Pet place",
      "Praça de chegada com espelhos d'água"
    ],
    "proximidades": [
      "Colégio pH – 1 min",
      "Shopping Downtown – 3 min",
      "Praia da Barra – 4 min",
      "Metrô Jardim Oceânico – 4 min",
      "Mercado Zona Sul – 4 min",
      "Village Mall – 8 min"
    ]
  },
  {
    "slug": "claris",
    "status": "obras",
    "entrega": "Março de 2027",
    "nome": "Claris",
    "assinatura": "Casa & Clube",
    "incorporadora": "Tegra e Carvalho Hosken",
    "bairro": "Barra da Tijuca · Parque das Rosas",
    "endereco": "Av. Prefeito Dulcídio Cardoso, 2.900 – Parque das Rosas, Barra da Tijuca, Rio de Janeiro",
    "cor": "#B98A6E",
    "tema": {
      "escuro": "#4A3428",
      "acento": "#F1D5C2"
    },
    "chamada": "Casas de 3 e 4 suítes de 318 a 580 m², com garden privativo e garagem para 3 carros, em condomínio com clube no Parque das Rosas.",
    "descricao": "Condomínio de casas com 99 unidades: 45 casas de 3 suítes (318 a 434 m²) e 54 casas de 4 suítes (355 a 580 m²), distribuídas em subsolo, térreo, 2º pavimento e cobertura, com garden privativo e garagem para até 3 carros. Clube com 3.800 m² de lazer. Arquitetura e paisagismo Sá & Almeida, decoração das áreas sociais Debora Aguiar. Realização Tegra e Carvalho Hosken.",
    "pitch": {
      "titulo": "A casa que você sempre quis, com a segurança de um condomínio.",
      "desejos": [
        {
          "t": "Casa com garden",
          "d": "Casas de 318 a 580 m² com área externa privativa e cobertura."
        },
        {
          "t": "Clube no condomínio",
          "d": "3.800 m² de lazer com piscina de 25 m, bar, fitness e quadras, sem sair de casa."
        },
        {
          "t": "Até 3 vagas",
          "d": "Garagem no subsolo com até 3 vagas por casa."
        }
      ],
      "escassez": "São apenas 99 casas em todo o condomínio.",
      "urgencia": "Entrega prevista para março de 2027 (Ed. Violeta em outubro de 2027): na tabela de dezembro, 45% de entrada e 55% no financiamento.",
      "fomo": "Casas novas em condomínio na Barra quase não são lançadas. Quando estas forem vendidas, não haverá outras iguais.",
      "local": "Na Av. Prefeito Dulcídio Cardoso, 2.900, no Parque das Rosas: Colégio Saint John e as balsas para a praia a poucos minutos a pé, com Village Mall, Barra Square e BarraShopping por perto."
    },
    "capa": "img/e/claris/capa.webp",
    "localFoto": "img/e/claris/local.webp",
    "plantas": [
      {
        "src": "img/e/claris/planta-0.webp",
        "tipo": "Casa 3 suítes · Hibisco · 466 m²"
      },
      {
        "src": "img/e/claris/planta-1.webp",
        "tipo": "Casa 4 suítes · Azaleia · 417 m²"
      },
      {
        "src": "img/e/claris/planta-2.webp",
        "tipo": "Casa 3 suítes · Magnólia · 342 m²"
      },
      {
        "src": "img/e/claris/planta-3.webp",
        "tipo": "Implantação do clube"
      }
    ],
    "galeria": [
      {
        "src": "img/e/claris/00.webp",
        "legenda": "Acesso ao condomínio",
        "cat": "fachada"
      },
      {
        "src": "img/e/claris/01.webp",
        "legenda": "Condomínio de casas",
        "cat": "fachada"
      },
      {
        "src": "img/e/claris/02.webp",
        "legenda": "Garden da casa Hibisco",
        "cat": "fachada"
      },
      {
        "src": "img/e/claris/03.webp",
        "legenda": "Garden da casa Lavanda",
        "cat": "fachada"
      },
      {
        "src": "img/e/claris/05.webp",
        "legenda": "Piscina adulto de 25 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/06.webp",
        "legenda": "Piscinas vistas de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/claris/07.webp",
        "legenda": "Hidromassagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/08.webp",
        "legenda": "Lounge Claris",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/09.webp",
        "legenda": "Claris Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/10.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/12.webp",
        "legenda": "Churrasqueira e fornos de pizza",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/13.webp",
        "legenda": "Sala de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/14.webp",
        "legenda": "Fitness",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/15.webp",
        "legenda": "Quadra de areia",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/16.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/17.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/18.webp",
        "legenda": "Praça zen",
        "cat": "lazer"
      },
      {
        "src": "img/e/claris/19.webp",
        "legenda": "Terraço da cobertura",
        "cat": "apartamento"
      },
      {
        "src": "img/e/claris/20.webp",
        "legenda": "Sala integrada",
        "cat": "apartamento"
      },
      {
        "src": "img/e/claris/21.webp",
        "legenda": "Suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/claris/22.webp",
        "legenda": "Garden privativo",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Casas de 318 a 580 m²",
      "Garden privativo",
      "Clube de 3.800 m²",
      "3 vagas por casa"
    ],
    "unidades": [
      {
        "tipo": "casa",
        "nome": "Casa de 3 suítes",
        "area": "324 a 435 m²",
        "preco": 4975460,
        "tipos": [
          "3q"
        ]
      },
      {
        "tipo": "casa",
        "nome": "Casa de 4 suítes",
        "area": "365 a 580 m²",
        "preco": 5666150,
        "tipos": [
          "4q"
        ]
      }
    ],
    "lazer": [
      "Piscina de 25 m",
      "Deck molhado",
      "Solarium",
      "Lounge piscina",
      "Hidromassagem",
      "Piscina infantil com jatos d'água",
      "Claris Bar",
      "Lounge Claris",
      "Salão de festas",
      "Terraço festas",
      "Churrasqueira e fornos de pizza",
      "Sala de jogos",
      "Varanda de jogos",
      "Fitness",
      "Sauna e duchas",
      "Quadra de areia",
      "Quadra recreativa",
      "Brinquedoteca",
      "Playground",
      "Praça zen",
      "Praça teen"
    ],
    "proximidades": [
      "Balsas para a praia – 3 min a pé",
      "Paço das Rosas – 5 min a pé",
      "Colégio Saint John – 6 min a pé",
      "Supermercado Zona Sul – 13 min a pé",
      "Barra Square Shopping – 16 min a pé",
      "BarraShopping – 16 min a pé"
    ]
  },
  {
    "slug": "gran-thai",
    "status": "lancamento",
    "entrega": "Outubro de 2028",
    "nome": "Gran Thai",
    "assinatura": "Leisure Residence",
    "incorporadora": "Tegra e Carvalho Hosken",
    "bairro": "Barra da Tijuca · Península",
    "endereco": "Av. Flamboyants da Península, 600 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#4F7A6A",
    "tema": {
      "escuro": "#1E3330",
      "acento": "#D8C7A0"
    },
    "chamada": "3 e 4 suítes de 125 a 211 m², upgardens e coberturas de até 405 m², com 6 mil m² de lazer e acesso direto ao Green Park, na Península.",
    "descricao": "Três torres (Shanti, Sawasdee e Siam) com 14 pavimentos tipo e coberturas, somando 245 unidades: 3 suítes de 127 a 145 m², 4 suítes de 172 a 203 m², upgardens de 3 e 4 suítes e coberturas lineares e duplex de 4 suítes de até 405 m². Arquitetura FEU, interiores Studio RO+CA, paisagismo Benedito Abbud. Realização Tegra e Carvalho Hosken.",
    "pitch": {
      "titulo": "O lazer de um resort tailandês na Península.",
      "desejos": [
        {
          "t": "Lazer de resort",
          "d": "6 mil m² de lazer com piscina de 50 m, palapa, Lótus Bar e spa."
        },
        {
          "t": "Plantas de 3 e 4 suítes",
          "d": "De 125 a 211 m², com opções de upgarden e coberturas de até 405 m²."
        },
        {
          "t": "Entrada parcelada",
          "d": "Na tabela, 35% até as chaves em ato, mensais, semestrais e parcela única; 65% no financiamento."
        }
      ],
      "escassez": "As upgardens de 3 suítes já estão 100% vendidas, e as coberturas são poucas.",
      "urgencia": "Lançamento com entrega prevista para outubro de 2028: quem compra agora parcela a entrada em 22 meses até as chaves.",
      "fomo": "Na fase de lançamento estão as melhores condições e a maior escolha de andar e vista. Depois, sobram as unidades que ninguém escolheu.",
      "local": "Na Av. Flamboyants da Península, no bairro planejado da Península, com áreas verdes e a Lagoa da Tijuca ao redor, ao lado do BarraShopping."
    },
    "capa": "img/e/gran-thai/capa.webp",
    "plantas": [
      {
        "src": "img/e/gran-thai/planta-0.webp",
        "tipo": "3 suítes · 128 m²"
      },
      {
        "src": "img/e/gran-thai/planta-1.webp",
        "tipo": "4 suítes · 174 m²"
      },
      {
        "src": "img/e/gran-thai/planta-2.webp",
        "tipo": "Upgarden 3 suítes · 165 m²"
      },
      {
        "src": "img/e/gran-thai/planta-3.webp",
        "tipo": "Upgarden 4 suítes · 223 m²"
      },
      {
        "src": "img/e/gran-thai/planta-4.webp",
        "tipo": "Cobertura duplex · 303 m²"
      },
      {
        "src": "img/e/gran-thai/planta-5.webp",
        "tipo": "Cobertura linear · 321 m²"
      },
      {
        "src": "img/e/gran-thai/planta-6.webp",
        "tipo": "Cobertura linear · 405 m²"
      },
      {
        "src": "img/e/gran-thai/planta-7.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/gran-thai/00.webp",
        "legenda": "Acesso ao Ed. Sawasdee",
        "cat": "fachada"
      },
      {
        "src": "img/e/gran-thai/02.webp",
        "legenda": "Piscinas vistas de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/gran-thai/03.webp",
        "legenda": "Vista para o Green Park",
        "cat": "vista"
      },
      {
        "src": "img/e/gran-thai/04.webp",
        "legenda": "Piscina com raia de 50 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/05.webp",
        "legenda": "Aquaplay",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/07.webp",
        "legenda": "Lótus Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/08.webp",
        "legenda": "Lounge com sinuca",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/09.webp",
        "legenda": "Pool house",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/10.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/11.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/12.webp",
        "legenda": "Salão gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/13.webp",
        "legenda": "Espaço teen",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/14.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/15.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/16.webp",
        "legenda": "Praça do pergolado",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/17.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/18.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/gran-thai/19.webp",
        "legenda": "Sala · 3 suítes (Ed. Sawasdee)",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gran-thai/20.webp",
        "legenda": "Varanda · 3 suítes",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gran-thai/21.webp",
        "legenda": "Suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gran-thai/22.webp",
        "legenda": "Sala · 4 suítes (Ed. Siam)",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gran-thai/23.webp",
        "legenda": "Sala da cobertura duplex",
        "cat": "apartamento"
      },
      {
        "src": "img/e/gran-thai/24.webp",
        "legenda": "Terraço da cobertura linear",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Piscina de 50 m",
      "6 mil m² de lazer",
      "Acesso ao Green Park",
      "Coberturas até 405 m²"
    ],
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "125 a 151 m²",
        "preco": 2159730
      },
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "area": "174 a 211 m²",
        "preco": 3133900
      },
      {
        "tipo": "garden",
        "nome": "Upgarden 3 suítes",
        "area": "162 a 227 m²",
        "preco": null,
        "vendido": true
      },
      {
        "tipo": "garden",
        "nome": "Upgarden 4 suítes",
        "area": "223 m²",
        "preco": 3250170
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear",
        "area": "321 m²",
        "preco": 6487950
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "303 a 310 m²",
        "preco": 4805370
      }
    ],
    "lazer": [
      "Piscina com raia de 50 m",
      "Deck molhado com gazebo",
      "Solário",
      "Palapa",
      "Aquaplay e piscina infantil",
      "Lótus Bar",
      "Lounge com sinuca",
      "Pool house com churrasqueira",
      "Churrasqueira",
      "Salão de festas",
      "Espaço gourmet",
      "Salão teen",
      "Coworking e reuniões",
      "Brinquedoteca",
      "Playground",
      "Praça do pergolado",
      "Spa com hidromassagens, sauna e massagem",
      "Academia",
      "Empório",
      "Acesso direto ao Green Park"
    ],
    "proximidades": [
      "Green Park – acesso direto",
      "Península Open Mall – a pé",
      "BarraShopping e New York City Center – ao lado",
      "Lagoa da Tijuca – vizinha"
    ],
    "localFoto": "img/e/gran-thai/local.webp"
  },
  {
    "slug": "singular",
    "status": "lancamento",
    "entrega": "Outubro de 2028",
    "nome": "Singular",
    "assinatura": "Private Residence",
    "incorporadora": "Tegra e Carvalho Hosken",
    "bairro": "Barra da Tijuca · Península",
    "endereco": "Av. das Acácias da Península, 540 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#9C7A5B",
    "tema": {
      "escuro": "#3A2A1F",
      "acento": "#E6CFAE"
    },
    "chamada": "4 suítes de 221 a 229 m² com 3 vagas, em torre única com apenas 4 unidades por andar e paisagismo do Escritório Burle Marx.",
    "descricao": "Torre única com 15 pavimentos tipo e cobertura linear, somando 62 unidades: 60 apartamentos de 4 suítes de 222 a 229 m², com 3 vagas, e 2 coberturas lineares de 452 m² com 4 vagas. Apenas 4 apartamentos por andar. Arquitetura A+Arquitetura, interiores Carol Miluzzi, paisagismo Escritório Burle Marx. Realização Tegra e Carvalho Hosken.",
    "pitch": {
      "titulo": "Exclusivo como o nome diz.",
      "desejos": [
        {
          "t": "4 suítes e 3 vagas",
          "d": "Apartamentos de 221 a 229 m², todos com 4 suítes e 3 vagas de garagem."
        },
        {
          "t": "Apenas 4 por andar",
          "d": "Torre única com 62 unidades no total: privacidade de verdade."
        },
        {
          "t": "Paisagismo Burle Marx",
          "d": "Projeto paisagístico assinado pelo Escritório Burle Marx, na Península."
        }
      ],
      "escassez": "Apenas 62 unidades, e as duas coberturas lineares já estão 100% vendidas.",
      "urgencia": "Lançamento com entrega prevista para outubro de 2028: entrada parcelada em 22 meses até as chaves.",
      "fomo": "Torres com só 4 apartamentos por andar quase não existem mais na Península. Quando acabar, não haverá outra igual.",
      "local": "Na Av. das Acácias da Península, no bairro planejado da Península, com áreas verdes e a Lagoa da Tijuca ao redor, ao lado do BarraShopping."
    },
    "capa": "img/e/singular/capa.webp",
    "plantas": [
      {
        "src": "img/e/singular/planta-0.webp",
        "tipo": "4 suítes · 221 m²"
      },
      {
        "src": "img/e/singular/planta-1.webp",
        "tipo": "4 suítes · 224 m²"
      },
      {
        "src": "img/e/singular/planta-2.webp",
        "tipo": "4 suítes · 227 m²"
      },
      {
        "src": "img/e/singular/planta-3.webp",
        "tipo": "4 suítes · 229 m²"
      },
      {
        "src": "img/e/singular/planta-4.webp",
        "tipo": "Cobertura 1601 · 452 m²"
      },
      {
        "src": "img/e/singular/planta-5.webp",
        "tipo": "Cobertura 1602 · 452 m²"
      },
      {
        "src": "img/e/singular/planta-6.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/singular/00.webp",
        "legenda": "Guarita com escultura do Escritório Burle Marx",
        "cat": "fachada"
      },
      {
        "src": "img/e/singular/01.webp",
        "legenda": "Acesso ao lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/singular/02.webp",
        "legenda": "Lobby by Carol Miluzzi",
        "cat": "fachada"
      },
      {
        "src": "img/e/singular/03.webp",
        "legenda": "Península vista do alto",
        "cat": "vista"
      },
      {
        "src": "img/e/singular/04.webp",
        "legenda": "Península ao entardecer",
        "cat": "vista"
      },
      {
        "src": "img/e/singular/05.webp",
        "legenda": "Piscina de 25 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/06.webp",
        "legenda": "Piscina com paisagismo Burle Marx",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/07.webp",
        "legenda": "Hidromassagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/08.webp",
        "legenda": "Sauna",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/09.webp",
        "legenda": "Biblioteca e coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/10.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/11.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/12.webp",
        "legenda": "Terraço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/13.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/14.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/15.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/16.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/singular/17.webp",
        "legenda": "Sala ampliada decorada",
        "cat": "apartamento"
      },
      {
        "src": "img/e/singular/18.webp",
        "legenda": "Varanda com vista da lagoa",
        "cat": "apartamento"
      },
      {
        "src": "img/e/singular/19.webp",
        "legenda": "Varanda da suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/singular/20.webp",
        "legenda": "Terraço da cobertura",
        "cat": "apartamento"
      },
      {
        "src": "img/e/singular/21.webp",
        "legenda": "Sala da cobertura",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Apenas 4 por andar",
      "4 suítes e 3 vagas",
      "Paisagismo Burle Marx",
      "Península Collection"
    ],
    "unidades": [
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "area": "221 a 229 m²",
        "preco": 3630960
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear",
        "area": "452 m²",
        "preco": null,
        "vendido": true
      }
    ],
    "lazer": [
      "Piscina de 25 m com paisagismo Burle Marx",
      "Hidromassagem",
      "Sauna",
      "Academia Technogym",
      "Biblioteca e coworking",
      "Espaço gourmet",
      "Salão de festas",
      "Terraço gourmet",
      "Churrasqueira",
      "Brinquedoteca em dois níveis",
      "Playground",
      "Lobby by Carol Miluzzi",
      "Guarita com escultura do Escritório Burle Marx"
    ],
    "proximidades": [
      "Green Park – acesso direto",
      "Península Open Mall – a pé",
      "BarraShopping e New York City Center – ao lado",
      "Lagoa da Tijuca – vizinha"
    ],
    "localFoto": "img/e/singular/local.webp"
  },
  {
    "slug": "riio",
    "status": "lancamento",
    "entrega": "Outubro de 2029",
    "nome": "Riio",
    "assinatura": "by Piero Lissoni",
    "incorporadora": "Tegra",
    "bairro": "Barra da Tijuca · Praia da Barra (Av. Lúcio Costa)",
    "endereco": "Av. Lúcio Costa, 4.900 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#2F6F8F",
    "tema": {
      "escuro": "#173552",
      "acento": "#E3D5BC"
    },
    "estilo": "riio",
    "kickers": {
      "arquiteto": "01. PIERO LISSONI | O Arquiteto",
      "porque": "02. IL PROGETTO | O Projeto",
      "galeria": "03. GALLERIA | Galeria",
      "precos": "04. RESIDENZE | Plantas e valores",
      "plantas": "05. PLANIMETRIE | Plantas",
      "lazer": "06. UN RESORT RESIDENZIALE | Lazer",
      "local": "07. POSIZIONE | Localização",
      "final": "08. L'INCONTRO | O Encontro"
    },
    "manifesto": {
      "frase": "O encontro icônico entre a elegância italiana e a vivacidade brasileira.",
      "autor": "Tegra + Lissoni"
    },
    "arquiteto": {
      "titulo": "Um dos mestres do design contemporâneo.",
      "texto": "Arquiteto, diretor de arte e designer, Piero Lissoni desenvolve há mais de 30 anos projetos de arquitetura, paisagismo, interiores e design ao redor do mundo. É diretor de arte de marcas como Boffi, Living Divani e Sanlorenzo, e recebeu o Prêmio de Carreira Compasso d’Oro, o Good Design Award e o Red Dot Award.",
      "foto": "img/e/riio/lissoni.webp",
      "legenda": "Piero Lissoni"
    },
    "fundoFinal": "img/e/riio/00.webp",
    "chamada": "Apartamentos de 4 e 5 suítes de 262 a 507 m² e penthouses de até 1.042 m², de frente para o mar, com projeto de Piero Lissoni. A partir de R$ 7,8 milhões.",
    "descricao": "Nove edifícios baixos (Sole, Mare, Brezza, Freschezza, Aria, Orlo, Luce, Alba e Acqua) em um terreno de 30 mil m² na Av. Lúcio Costa, 4.900, entre os Postos 6 e 7. São 132 unidades: apartamentos de 4 e 5 suítes de 262 a 507 m² e penthouses de 5 e 6 suítes de 524 a 1.042 m². Arquitetura, interiores e design Lissoni & Partners, paisagismo Benedito Abbud e academia operada pela Cia Athletica. Realização Tegra.",
    "pitch": {
      "titulo": "Pela primeira vez no Rio, arquitetura, interiores e paisagismo de Piero Lissoni.",
      "desejos": [
        {
          "t": "Frente para o mar",
          "d": "Na Av. Lúcio Costa, 4.900, de frente para a Praia da Barra."
        },
        {
          "t": "Assinatura Lissoni",
          "d": "Arquitetura, interiores e paisagismo de Lissoni & Partners, de Milão."
        },
        {
          "t": "Piscina de 50 m e cabanas",
          "d": "Lazer de resort com piscina de 50 m, cabanas privativas com piscina, spa, piano bar e quadra de tênis de saibro."
        }
      ],
      "escassez": "São apenas 132 unidades na orla, e a penthouse de 1.042 m² é a única de 6 suítes do projeto.",
      "urgencia": "Condição de pagamento: 10% de ato, 22% em mensais, parcela única e 2 anuais até as chaves e 65% no financiamento na entrega, em outubro de 2029. Quanto antes a compra, mais mensais para diluir os 22%.",
      "fomo": "Terrenos deste tamanho de frente para o mar da Barra não existem mais. É uma oportunidade única.",
      "local": "Na Av. Lúcio Costa, 4.900, entre os Postos 6 e 7, de frente para a Praia da Barra da Tijuca, em um dos trechos mais nobres da orla."
    },
    "capa": "img/e/riio/20.webp",
    "capaPos": "30% 50%",
    "plantas": [
      {
        "src": "img/e/riio/planta-0.webp",
        "tipo": "4 suítes · 263 m²"
      },
      {
        "src": "img/e/riio/planta-1.webp",
        "tipo": "4 suítes · 319 m²"
      },
      {
        "src": "img/e/riio/planta-2.webp",
        "tipo": "4 suítes · 411 m²"
      },
      {
        "src": "img/e/riio/planta-3.webp",
        "tipo": "5 suítes · 507 m²"
      },
      {
        "src": "img/e/riio/planta-4.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/riio/capa.webp",
        "legenda": "Edifícios vistos da Praia da Barra",
        "cat": "fachada"
      },
      {
        "src": "img/e/riio/00.webp",
        "legenda": "Fachada lateral",
        "cat": "fachada"
      },
      {
        "src": "img/e/riio/01.webp",
        "legenda": "Acessos",
        "cat": "fachada"
      },
      {
        "src": "img/e/riio/02.webp",
        "legenda": "Lobby do Ed. Sole",
        "cat": "fachada"
      },
      {
        "src": "img/e/riio/03.webp",
        "legenda": "Piscinas",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/04.webp",
        "legenda": "Piscina recreativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/05.webp",
        "legenda": "Bar da piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/06.webp",
        "legenda": "Piscina de 50 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/07.webp",
        "legenda": "Piscina infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/08.webp",
        "legenda": "Cabana privativa com piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/09.webp",
        "legenda": "Quadras e playground vistos de cima",
        "cat": "vista"
      },
      {
        "src": "img/e/riio/10.webp",
        "legenda": "Quadra de tênis de saibro",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/11.webp",
        "legenda": "Academia Cia Athletica",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/12.webp",
        "legenda": "Piscina indoor",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/13.webp",
        "legenda": "Hidromassagem outdoor",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/14.webp",
        "legenda": "Piano bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/15.webp",
        "legenda": "Whisky bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/16.webp",
        "legenda": "Wine bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/17.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/18.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/riio/19.webp",
        "legenda": "Varanda frente mar",
        "cat": "apartamento"
      },
      {
        "src": "img/e/riio/20.webp",
        "legenda": "Sala · unidade 501 do Ed. Mare",
        "cat": "apartamento"
      },
      {
        "src": "img/e/riio/21.webp",
        "legenda": "Sala de jantar",
        "cat": "apartamento"
      },
      {
        "src": "img/e/riio/22.webp",
        "legenda": "Suíte",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Frente para o mar",
      "Piero Lissoni",
      "Penthouses até 1.042 m²",
      "Entrega out/2029"
    ],
    "unidades": [
      {
        "tipo": "4q",
        "nome": "4 suítes · Ed. Acqua e Luce",
        "area": "262 m² · 3 vagas",
        "preco": 7800000,
        "grupo": "4 suítes"
      },
      {
        "tipo": "4q",
        "nome": "4 suítes · Ed. Acqua e Alba",
        "area": "305 m² · 4 vagas",
        "preco": 11300000,
        "precoLabel": "valor médio",
        "grupo": "4 suítes"
      },
      {
        "tipo": "4q",
        "nome": "4 suítes · Ed. Freschezza, Acqua e Alba",
        "area": "319 m² · 4 vagas",
        "preco": 13000000,
        "precoLabel": "valor médio",
        "grupo": "4 suítes"
      },
      {
        "tipo": "4q",
        "nome": "4 suítes · Ed. Brezza, Aria e Orlo",
        "area": "411 m² · 4 vagas",
        "preco": 15900000,
        "precoLabel": "valor médio",
        "grupo": "4 suítes"
      },
      {
        "tipo": "5q",
        "nome": "5 suítes · Ed. Sole e Mare",
        "area": "507 m² · 5 vagas",
        "preco": 27800000,
        "precoLabel": "valor médio",
        "grupo": "5 suítes"
      },
      {
        "tipo": "cobertura",
        "nome": "Penthouse 5 suítes · Ed. Luce",
        "area": "524 m² · 5 vagas",
        "preco": 17500000,
        "precoLabel": "valor",
        "grupo": "Coberturas",
        "tipos": [
          "5q"
        ]
      },
      {
        "tipo": "cobertura",
        "nome": "Penthouse 5 suítes · Ed. Alba",
        "area": "635 m² · 5 vagas",
        "preco": 25000000,
        "precoLabel": "valor médio",
        "grupo": "Coberturas",
        "tipos": [
          "5q"
        ]
      },
      {
        "tipo": "cobertura",
        "nome": "Penthouse 5 suítes · Ed. Freschezza",
        "area": "660 m² · 5 vagas",
        "preco": 27000000,
        "precoLabel": "valor",
        "grupo": "Coberturas",
        "tipos": [
          "5q"
        ]
      },
      {
        "tipo": "cobertura",
        "nome": "Penthouse 5 suítes · Ed. Brezza, Aria e Orlo",
        "area": "830 m² · 5 vagas",
        "preco": 32000000,
        "precoLabel": "valor médio",
        "grupo": "Coberturas",
        "tipos": [
          "5q"
        ]
      },
      {
        "tipo": "cobertura",
        "nome": "Penthouse 6 suítes · Ed. Sole ou Mare",
        "area": "1.042 m² · 6 vagas",
        "preco": 59800000,
        "precoLabel": "valor",
        "grupo": "Coberturas",
        "tipos": [
          "6q"
        ]
      }
    ],
    "lazer": [
      "Piscina de 50 m",
      "Piscina recreativa com deck molhado",
      "Piscina infantil",
      "Bar da piscina",
      "Gazebos",
      "3 cabanas privativas com piscina",
      "Piscina indoor",
      "Saunas seca e úmida",
      "SPA com hidromassagem e 2 salas de massagem",
      "Hidromassagem outdoor",
      "Academia Cia Athletica",
      "Pilates, crosstraining e sala multiuso",
      "Quadra de tênis de saibro",
      "Quadra recreativa",
      "Quadra de areia",
      "Piano bar",
      "Whisky bar",
      "Wine bar",
      "Espaço gourmet com churrasqueira",
      "Salão de festas",
      "Brinquedoteca",
      "Salão de jogos teen",
      "Playground",
      "Beauty care",
      "Pet care e lava-pets",
      "Empório"
    ],
    "proximidades": [
      "Praia da Barra – em frente",
      "Entre os Postos 6 e 7",
      "Av. Lúcio Costa"
    ],
    "localFoto": "img/e/riio/local.webp"
  },
  {
    "slug": "kronos",
    "status": "lancamento",
    "entrega": "Dezembro de 2029",
    "nome": "Kronos",
    "assinatura": "by Tegra",
    "incorporadora": "Tegra e Ager",
    "bairro": "Barra da Tijuca · Bosque Marapendi",
    "endereco": "Av. Afonso Arinos de Melo Franco, 425 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#B08A62",
    "tema": {
      "escuro": "#3E3024",
      "acento": "#E9D8BF"
    },
    "chamada": "2 quartos e 3 e 4 suítes de 77 a 147 m², upgardens e coberturas duplex de até 301 m², ao lado do Bosque Marapendi.",
    "descricao": "Torre única com 8 unidades por andar e 194 apartamentos, inspirada na arquitetura grega contemporânea e nas Blue Zones: 2 quartos (1 suíte) de 77 a 81 m², 3 suítes de 120 m², 4 suítes de 147 m², upgardens de 91 a 167 m², coberturas lineares de 174 m² e duplex de 247 a 301 m². Rooftop com vista da Barra, Kronos Spa com piscina coberta e paisagismo conceito EDSA. Arquitetura Sérgio Gattáss, interiores Carol Miluzzi. Realização Tegra e Ager.",
    "pitch": {
      "titulo": "Onde o tempo não tem pressa.",
      "desejos": [
        {
          "t": "Inspirado nas Blue Zones",
          "d": "Arquitetura mediterrânea e bem-estar como rotina, com spa, academia e muito verde."
        },
        {
          "t": "Rooftop com vista",
          "d": "Terraço no topo com espelho-d'água, lounges e espaço gourmet com vista para a Barra."
        },
        {
          "t": "Ao lado do Bosque Marapendi",
          "d": "Verde preservado na porta de casa, com acesso ao clube da ABM."
        }
      ],
      "escassez": "As coberturas lineares já estão 100% vendidas, e as coberturas duplex e upgardens são poucas.",
      "urgencia": "Lançamento com entrega prevista para dezembro de 2029: entrada de 8% e o restante até as chaves em 30 mensais, anuais e parcela única; 55% no financiamento.",
      "fomo": "Na fase de lançamento estão as melhores condições e a maior escolha de andar e vista.",
      "local": "Na Av. Afonso Arinos de Melo Franco, 425, ao lado do Bosque Marapendi, com o Colégio pH, os shoppings Città América e Downtown e supermercados por perto."
    },
    "capa": "img/e/kronos/capa.webp",
    "localFoto": "img/e/kronos/local.webp",
    "plantas": [
      {
        "src": "img/e/kronos/planta-0.webp",
        "tipo": "2 quartos · 77 m²"
      },
      {
        "src": "img/e/kronos/planta-1.webp",
        "tipo": "3 suítes · 120 m²"
      },
      {
        "src": "img/e/kronos/planta-2.webp",
        "tipo": "4 suítes · 147 m²"
      },
      {
        "src": "img/e/kronos/planta-3.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/kronos/00.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/kronos/01.webp",
        "legenda": "Galeria de acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/kronos/02.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/kronos/03.webp",
        "legenda": "Vista do alto",
        "cat": "vista"
      },
      {
        "src": "img/e/kronos/04.webp",
        "legenda": "Terraço rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/05.webp",
        "legenda": "Rooftop com vista da Barra",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/06.webp",
        "legenda": "Espaço gourmet do rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/07.webp",
        "legenda": "Kronos Spa com piscina coberta",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/08.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/09.webp",
        "legenda": "Kronos Bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/10.webp",
        "legenda": "Piscina",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/11.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/12.webp",
        "legenda": "Pérgola gourmet com churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/13.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/14.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/15.webp",
        "legenda": "Academia by Cia Athletica",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/16.webp",
        "legenda": "Quadra de areia",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/17.webp",
        "legenda": "Pomar",
        "cat": "lazer"
      },
      {
        "src": "img/e/kronos/18.webp",
        "legenda": "Sala do apartamento 2102",
        "cat": "apartamento"
      },
      {
        "src": "img/e/kronos/19.webp",
        "legenda": "Sala ampliada",
        "cat": "apartamento"
      },
      {
        "src": "img/e/kronos/20.webp",
        "legenda": "Varanda",
        "cat": "apartamento"
      },
      {
        "src": "img/e/kronos/21.webp",
        "legenda": "Suíte",
        "cat": "apartamento"
      },
      {
        "src": "img/e/kronos/22.webp",
        "legenda": "Terraço da cobertura duplex",
        "cat": "apartamento"
      },
      {
        "src": "img/e/kronos/23.webp",
        "legenda": "Terraço do upgarden",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Bosque Marapendi",
      "Rooftop com vista",
      "Kronos Spa",
      "Entrega dez/2029"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos (1 suíte)",
        "preco": 1489460,
        "area": "77 a 81 m²"
      },
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "preco": 2207360,
        "area": "120 m²"
      },
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "preco": 2659970,
        "area": "147 m²"
      },
      {
        "tipo": "garden",
        "nome": "Upgarden 2 quartos",
        "preco": 1656520,
        "area": "91 a 107 m²"
      },
      {
        "tipo": "garden",
        "nome": "Upgarden 3 suítes",
        "preco": 2327840,
        "area": "132 m²"
      },
      {
        "tipo": "garden",
        "nome": "Upgarden 4 suítes",
        "preco": 2806780,
        "area": "167 m²"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 4 suítes",
        "preco": 4773140,
        "area": "247 a 301 m²"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear 4 suítes",
        "area": "174 m²",
        "preco": null,
        "vendido": true
      }
    ],
    "lazer": [
      "Terraço rooftop com espelho-d'água",
      "Lounge rooftop",
      "Espaço gourmet no rooftop",
      "Kronos Spa com piscina coberta",
      "Hidromassagem",
      "Saunas seca e úmida",
      "Sala de massagem",
      "Piscina com deck molhado",
      "Solário e gazebo",
      "Piscina infantil",
      "Redário",
      "Kronos Bar",
      "Salão de festas",
      "Lounge externo",
      "Pérgola gourmet com churrasqueira",
      "Praça da fonte",
      "Academia by Cia Athletica",
      "Sala multiuso",
      "Brinquedoteca com varanda",
      "Playground",
      "Quadra de areia",
      "Pomar com tênis de mesa e futmesa",
      "Gramado com equipamentos fitness",
      "Pet place",
      "Mini market"
    ],
    "proximidades": [
      "Bosque Marapendi – ao lado",
      "Colégio pH",
      "Shoppings Città América e Downtown",
      "Supermercados Assaí e Zona Sul"
    ]
  },
  {
    "slug": "oceana",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Oceana Golf",
    "assinatura": "Absolute Design",
    "incorporadora": "Patrimar",
    "bairro": "Barra da Tijuca · Av. Ermanno Dallari",
    "endereco": "Av. Ermanno Dallari – Barra da Tijuca, Rio de Janeiro",
    "cor": "#A88A3A",
    "tema": {
      "escuro": "#4A3C18",
      "acento": "#E8D9A8"
    },
    "chamada": "Apartamentos de 4 suítes de 194 a 268 m², com dois por andar, ao lado do campo de golfe olímpico e com vista para o mar. Últimas unidades.",
    "descricao": "Seis torres (Oceana 1.000 a 6.000) com dois apartamentos por andar, ao lado do Campo de Golfe Olímpico. Espelho-d'água de cerca de 120 m, piscina coberta climatizada com raia, spa, quadra de tênis de saibro, balsa para a Praia da Reserva e certificação sustentável EDGE. Arquitetura Feu Arquitetura, paisagismo Benedito Abbud e interiores Debora Aguiar. Realização Patrimar.",
    "pitch": {
      "titulo": "Uma nova arte de viver, entre o golfe e o mar.",
      "desejos": [
        {
          "t": "Vista para o mar e o golfe",
          "d": "Varandas amplas voltadas para o Campo de Golfe Olímpico e o mar da Barra."
        },
        {
          "t": "Espelho-d'água de 120 m",
          "d": "Paisagismo de Benedito Abbud com ilha do fogo, pool bar e piscina coberta climatizada com raia."
        },
        {
          "t": "Balsa até a praia",
          "d": "Balsa pela Lagoa de Marapendi até a Praia da Reserva, com beach car e beach point no condomínio."
        }
      ],
      "escassez": "As coberturas lineares já estão 100% vendidas e a disponibilidade é limitada.",
      "urgencia": "Tabela de dezembro de 2026: cerca de 42% de entrada e 58% financiados direto com a Patrimar, corrigidos pelo IPCA mais 1% ao mês (Tabela Price).",
      "fomo": "O primeiro empreendimento da Patrimar no Rio foi um dos maiores sucessos de vendas da Barra nos últimos anos.",
      "local": "Na Av. Ermanno Dallari, ao lado do Campo de Golfe Olímpico e perto da Av. das Américas, com o BRT em frente, o Vogue Square e a Escola Americana a 3 minutos e balsa pela Lagoa de Marapendi até a Praia da Reserva."
    },
    "capa": "img/e/oceana/capa.webp",
    "localFoto": "img/e/oceana/local.webp",
    "plantas": [
      {
        "src": "img/e/oceana/planta-0.webp",
        "tipo": "4 suítes · 194 m² (Oceana 1.000 e 6.000)"
      },
      {
        "src": "img/e/oceana/planta-1.webp",
        "tipo": "4 suítes · 232 m² (Oceana 2.000 e 5.000)"
      },
      {
        "src": "img/e/oceana/planta-2.webp",
        "tipo": "4 suítes · 268 m² (Oceana 3.000 e 4.000)"
      },
      {
        "src": "img/e/oceana/planta-3.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/oceana/00.webp",
        "legenda": "Torre do Oceana Golf",
        "cat": "fachada"
      },
      {
        "src": "img/e/oceana/01.webp",
        "legenda": "Vista do campo de golfe",
        "cat": "fachada"
      },
      {
        "src": "img/e/oceana/02.webp",
        "legenda": "Espelho d’água com cerca de 120 m",
        "cat": "fachada"
      },
      {
        "src": "img/e/oceana/03.webp",
        "legenda": "Varanda com vista para o mar e o golfe",
        "cat": "vista"
      },
      {
        "src": "img/e/oceana/04.webp",
        "legenda": "Pool bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/05.webp",
        "legenda": "Caminhos com e-bikes e patinetes",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/06.webp",
        "legenda": "Espelho d’água com ilha do fogo",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/07.webp",
        "legenda": "Academia envolvida pelo espelho d’água",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/08.webp",
        "legenda": "Piscina coberta climatizada com raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/09.webp",
        "legenda": "Salão de festas e gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/10.webp",
        "legenda": "Adega",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/11.webp",
        "legenda": "Espaço kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/12.webp",
        "legenda": "Vista aérea do lazer",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/13.webp",
        "legenda": "Quadra de tênis de saibro",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/14.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/15.webp",
        "legenda": "Saunas seca e a vapor",
        "cat": "lazer"
      },
      {
        "src": "img/e/oceana/16.webp",
        "legenda": "Piscina da cobertura",
        "cat": "apartamento"
      },
      {
        "src": "img/e/oceana/17.webp",
        "legenda": "Varanda gourmet",
        "cat": "apartamento"
      },
      {
        "src": "img/e/oceana/18.webp",
        "legenda": "Sala com vista para o mar",
        "cat": "apartamento"
      },
      {
        "src": "img/e/oceana/19.webp",
        "legenda": "Suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/oceana/20.webp",
        "legenda": "Sala ampliada com home office",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Vista mar e golfe",
      "2 por andar",
      "Espelho-d'água de 120 m",
      "Balsa até a praia"
    ],
    "unidades": [
      {
        "tipo": "4q",
        "nome": "4 suítes (Oceana 1.000 e 6.000)",
        "area": "194 m²",
        "preco": 5033557
      },
      {
        "tipo": "4q",
        "nome": "4 suítes (Oceana 2.000 e 5.000)",
        "area": "232 m²",
        "preco": 5159786
      },
      {
        "tipo": "4q",
        "nome": "4 suítes (Oceana 3.000 e 4.000)",
        "area": "268 m²",
        "preco": 6320316
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear 4 suítes",
        "area": "396 a 547 m²",
        "preco": null,
        "vendido": true
      }
    ],
    "lazer": [
      "Espelho-d'água de cerca de 120 m",
      "Ilha do fogo",
      "Piscina adulto",
      "Piscina recreativa",
      "Acqua play",
      "Pool bar",
      "Piscina coberta climatizada com raia",
      "Deck e prainha",
      "Solarium",
      "Academia",
      "Spinning",
      "Pilates",
      "Salão de festas",
      "Espaço gourmet",
      "Adega",
      "Sala multiuso",
      "Terraço funcional",
      "Pista de caminhada",
      "Espaço kids",
      "Espaço teen",
      "Playground",
      "Quadra de tênis de saibro",
      "Quadra poliesportiva",
      "Quadra de beach tennis",
      "Gazebo",
      "Espaço zen",
      "Lounge Golf View",
      "Spa",
      "Saunas seca e a vapor",
      "Espaço beauty",
      "Sala de massagem",
      "Workplace",
      "Pet place"
    ],
    "proximidades": [
      "Campo de Golfe Olímpico – em frente",
      "Estação do BRT – em frente",
      "Vogue Square – 3 min",
      "Escola Americana – 3 min",
      "Supermercado Zona Sul – 3 min",
      "Rio Design Barra – 4 min",
      "The British School – 7 min",
      "BarraShopping – 7 min",
      "Village Mall – 8 min"
    ],
    "disponiveis": [
      {
        "edificio": "Oceana 1.000",
        "unidade": "1602",
        "tipologia": "4 suítes",
        "area": "194,32 m²",
        "preco": 5033557
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "101",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5159786
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "102",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5338529
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "201",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5268979
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "202",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5457976
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "301",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5363891
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "401",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5460524
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "1901",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 6326314
      },
      {
        "edificio": "Oceana 2.000",
        "unidade": "2001",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 6388811
      },
      {
        "edificio": "Oceana 4.000",
        "unidade": "101",
        "tipologia": "4 suítes",
        "area": "268,40 m²",
        "preco": 6320316
      },
      {
        "edificio": "Oceana 5.000",
        "unidade": "102",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5294588
      },
      {
        "edificio": "Oceana 5.000",
        "unidade": "302",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 5540491
      },
      {
        "edificio": "Oceana 5.000",
        "unidade": "1402",
        "tipologia": "4 suítes",
        "area": "231,62 m²",
        "preco": 6077232
      },
      {
        "edificio": "Oceana 6.000",
        "unidade": "1801",
        "tipologia": "4 suítes",
        "area": "194,32 m²",
        "preco": 5232328
      },
      {
        "edificio": "Oceana 6.000",
        "unidade": "1902",
        "tipologia": "4 suítes",
        "area": "194,32 m²",
        "preco": 5187635
      }
    ]
  },
  {
    "slug": "atlantico",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Atlântico Golf",
    "assinatura": "Absolute Design",
    "incorporadora": "Patrimar",
    "bairro": "Barra da Tijuca · Av. Ermanno Dallari",
    "endereco": "Av. Ermanno Dallari – Barra da Tijuca, Rio de Janeiro",
    "cor": "#2F8C8A",
    "tema": {
      "escuro": "#0F2A2C",
      "acento": "#9FE0DA"
    },
    "chamada": "Apartamentos de 2, 3 e 4 suítes de 120 a 220 m² e coberturas lineares de até 377 m², em frente ao campo de golfe olímpico.",
    "descricao": "Três torres (Atlântico 1.000, 2.000 e 3.000) em frente ao Campo de Golfe Olímpico, com vista para o golfe, a Reserva de Marapendi, a Pedra da Gávea e o mar. Lazer com piscina de borda infinita, piscina com raia de cerca de 50 m, espelho-d'água de cerca de 180 m e cerca de 9.000 m² de área verde. Arquitetura Feu Arquitetura, paisagismo Benedito Abbud e interiores Fernanda Marques. Realização Patrimar.",
    "pitch": {
      "titulo": "O upgrade do upgrade.",
      "desejos": [
        {
          "t": "Em frente ao golfe olímpico",
          "d": "Vista para o campo de golfe, a Reserva de Marapendi, a Pedra da Gávea e o mar da Barra."
        },
        {
          "t": "Piscina de borda infinita",
          "d": "Integrada ao golfe, com piscina de raia de 50 m, deck molhado e cerca de 9.000 m² de área verde."
        },
        {
          "t": "Balsa até a praia",
          "d": "Balsa pela Lagoa de Marapendi até a Praia da Reserva, com beach car e beach point."
        }
      ],
      "escassez": "A disponibilidade é limitada, e as coberturas lineares são poucas.",
      "urgencia": "Tabela de dezembro de 2026: 40% de entrada e 60% financiados direto com a Patrimar, corrigidos pelo IPCA mais 1% ao mês (Tabela Price).",
      "fomo": "Depois do sucesso do Oceana Golf, o Atlântico Golf é o novo empreendimento da Patrimar na mesma região.",
      "local": "Na Av. Ermanno Dallari, em frente ao Campo de Golfe Olímpico e perto da Av. das Américas, com o BRT em frente, o Vogue Square e a Escola Americana a 3 minutos e balsa pela Lagoa de Marapendi até a Praia da Reserva."
    },
    "capa": "img/e/atlantico/capa.webp",
    "localFoto": "img/e/atlantico/local.webp",
    "plantas": [
      {
        "src": "img/e/atlantico/planta-0.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/atlantico/00.webp",
        "legenda": "As três torres do Atlântico Golf",
        "cat": "fachada"
      },
      {
        "src": "img/e/atlantico/01.webp",
        "legenda": "Vista do campo de golfe olímpico",
        "cat": "vista"
      },
      {
        "src": "img/e/atlantico/02.webp",
        "legenda": "Varanda do final 01 · 4 suítes · Atlântico 3.000",
        "cat": "apartamento"
      },
      {
        "src": "img/e/atlantico/03.webp",
        "legenda": "Espaços de convivência",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/04.webp",
        "legenda": "Piscina com raia de cerca de 50 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/05.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/06.webp",
        "legenda": "Piscina coberta climatizada",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/07.webp",
        "legenda": "Quadra de tênis de saibro",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/08.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/09.webp",
        "legenda": "Espaço kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/10.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/11.webp",
        "legenda": "Espaço beauty",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/12.webp",
        "legenda": "Sala de massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/13.webp",
        "legenda": "Paisagismo com cerca de 9.000 m² de área verde",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/14.webp",
        "legenda": "Pool bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/15.webp",
        "legenda": "Workplace com sala de reunião",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/16.webp",
        "legenda": "Playground com pomar",
        "cat": "lazer"
      },
      {
        "src": "img/e/atlantico/17.webp",
        "legenda": "Guarita com vidro balístico",
        "cat": "fachada"
      },
      {
        "src": "img/e/atlantico/18.webp",
        "legenda": "Hall do subsolo",
        "cat": "fachada"
      }
    ],
    "destaques": [
      "Em frente ao golfe",
      "Borda infinita",
      "9.000 m² de verde",
      "Balsa até a praia"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "tipos": [
          "3q"
        ],
        "nome": "2 e 3 suítes (Atlântico 1.000)",
        "area": "120 a 154 m²",
        "preco": 2765390
      },
      {
        "tipo": "4q",
        "nome": "4 suítes (Atlântico 2.000)",
        "area": "176 a 185 m²",
        "preco": 4259836
      },
      {
        "tipo": "4q",
        "nome": "4 suítes (Atlântico 3.000)",
        "area": "197 a 220 m²",
        "preco": 4839642
      },
      {
        "tipo": "cobertura",
        "tipos": [
          "4q"
        ],
        "nome": "Cobertura linear 4 suítes",
        "area": "290 a 377 m²",
        "preco": 9544397
      }
    ],
    "lazer": [
      "Piscina com borda infinita",
      "Piscina com raia de cerca de 50 m",
      "Espelho-d'água de cerca de 180 m",
      "Deck molhado",
      "Prainha",
      "Solarium",
      "Piscina infantil com acqua play",
      "Pool bar",
      "Piscina coberta climatizada com raia",
      "Salão de festas",
      "Espaço gourmet",
      "Churrasqueira",
      "Wine bar",
      "Academia",
      "Spinning",
      "Pilates",
      "Crossfit zone",
      "Sala multiuso",
      "Pista de caminhada",
      "Espaços de convivência",
      "Ilha do fogo",
      "Espaço kids",
      "Espaço jogos",
      "Playground",
      "Pista de skate",
      "Quadra de tênis de saibro",
      "Quadra poliesportiva",
      "Quadra de areia",
      "Espaço zen",
      "Lounge Golf View",
      "Spa",
      "Saunas seca e a vapor",
      "Espaço beauty",
      "Sala de massagem",
      "Workplace",
      "Horta e pomar",
      "Pet place"
    ],
    "proximidades": [
      "Campo de Golfe Olímpico – em frente",
      "Estação do BRT – em frente",
      "Vogue Square – 3 min",
      "Escola Americana – 3 min",
      "Supermercado Zona Sul – 3 min",
      "Rio Design Barra – 4 min",
      "The British School – 7 min",
      "BarraShopping – 7 min",
      "Village Mall – 8 min"
    ],
    "disponiveis": [
      {
        "edificio": "Atlântico 1.000",
        "unidade": "1501",
        "tipologia": "2 e 3 suítes",
        "area": "119,85 m²",
        "preco": 2765390
      },
      {
        "edificio": "Atlântico 1.000",
        "unidade": "1802",
        "tipologia": "2 e 3 suítes",
        "area": "154,46 m²",
        "preco": 4285549
      },
      {
        "edificio": "Atlântico 1.000",
        "unidade": "2102",
        "tipologia": "Cobertura linear",
        "area": "290,36 m²",
        "preco": 9827021
      },
      {
        "edificio": "Atlântico 1.000",
        "unidade": "2103",
        "tipologia": "Cobertura linear",
        "area": "290,36 m²",
        "preco": 9544397
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "101",
        "tipologia": "4 suítes",
        "area": "181,57 m²",
        "preco": 4259836
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "201",
        "tipologia": "4 suítes",
        "area": "181,57 m²",
        "preco": 4395557
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "204",
        "tipologia": "4 suítes",
        "area": "181,57 m²",
        "preco": 4270989
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "1304",
        "tipologia": "4 suítes",
        "area": "181,57 m²",
        "preco": 4597143
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "1403",
        "tipologia": "4 suítes",
        "area": "175,87 m²",
        "preco": 4381877
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "1404",
        "tipologia": "4 suítes",
        "area": "181,57 m²",
        "preco": 4641236
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "2002",
        "tipologia": "4 suítes",
        "area": "184,77 m²",
        "preco": 5103119
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "2003",
        "tipologia": "4 suítes",
        "area": "184,77 m²",
        "preco": 4834877
      },
      {
        "edificio": "Atlântico 2.000",
        "unidade": "2102",
        "tipologia": "Cobertura linear",
        "area": "376,50 m²",
        "preco": 13230621
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "101",
        "tipologia": "4 suítes",
        "area": "220,13 m²",
        "preco": 5278776
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "102",
        "tipologia": "4 suítes",
        "area": "199,46 m²",
        "preco": 4839642
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "103",
        "tipologia": "4 suítes",
        "area": "199,46 m²",
        "preco": 4839642
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "104",
        "tipologia": "4 suítes",
        "area": "220,13 m²",
        "preco": 5597202
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "203",
        "tipologia": "4 suítes",
        "area": "199,46 m²",
        "preco": 4988851
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "204",
        "tipologia": "4 suítes",
        "area": "220,13 m²",
        "preco": 5772313
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "301",
        "tipologia": "4 suítes",
        "area": "220,13 m²",
        "preco": 5496139
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "401",
        "tipologia": "4 suítes",
        "area": "216,38 m²",
        "preco": 5655306
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "404",
        "tipologia": "4 suítes",
        "area": "216,38 m²",
        "preco": 5887233
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "1003",
        "tipologia": "4 suítes",
        "area": "197,06 m²",
        "preco": 5430586
      },
      {
        "edificio": "Atlântico 3.000",
        "unidade": "1104",
        "tipologia": "4 suítes",
        "area": "216,38 m²",
        "preco": 6246584
      }
    ]
  },
  {
    "slug": "grand-quartier",
    "status": "obras",
    "entrega": "Maio de 2027 e julho de 2028",
    "nome": "Grand Quartier",
    "assinatura": "Rio2",
    "incorporadora": "Patrimar e Carvalho Hosken",
    "bairro": "Barra Olímpica · Rio2",
    "endereco": "Rua Franz Weissman, 660 – Rio2, Barra Olímpica, Rio de Janeiro",
    "cor": "#3B5A36",
    "tema": {
      "escuro": "#1E3320",
      "acento": "#D9E4C8"
    },
    "chamada": "2 quartos e 2, 3 e 4 suítes de 66 a 145 m² e coberturas lineares de até 292 m², no último quarteirão disponível do Rio2.",
    "descricao": "Oito torres (GQ 1.000 a 8.000) em um terreno de cerca de 30 mil m² no Rio2, o primeiro bairro planejado da Barra, com mais de 14.000 m² de lazer inspirado nas praças de Paris: piscina com raia de 25 m, spa com banheira, academia, studio para vídeos e podcasts e minimercado. Arquitetura Alexandre Feu, paisagismo Sergio Santana e interiores Carol Miluzzi. Realização Patrimar e Carvalho Hosken.",
    "pitch": {
      "titulo": "O charme de Paris no último quarteirão do Rio2.",
      "desejos": [
        {
          "t": "Bairro planejado Rio2",
          "d": "Mais de 100 mil m² de áreas verdes, praça de Burle Marx, parque, quadras, ciclovias e transporte exclusivo."
        },
        {
          "t": "14.000 m² de lazer",
          "d": "Piscina com raia de 25 m, pool bar, deck molhado, spa com banheira, saunas e academia."
        },
        {
          "t": "Vista para as montanhas",
          "d": "Varandas voltadas para a Pedra Branca, a Pedra da Gávea e a lagoa."
        }
      ],
      "escassez": "É o último quarteirão disponível do Rio2.",
      "urgencia": "Tabela de dezembro de 2026: entrada de 10%, mais 10% em 4 mensais (torres 1.000 a 4.000, entrega em maio de 2027) ou 20% em 17 mensais e 3 intermediárias (torres 5.000 a 8.000, entrega em julho de 2028), e o restante no financiamento.",
      "fomo": "Patrimar e Carvalho Hosken juntas no lançamento mais esperado do Rio2.",
      "local": "Na Rua Franz Weissman, 660, dentro do Rio2, na Barra Olímpica, com o Shopping Rio2 no bairro e perto do Parque Olímpico, da Jeunesse Arena, do Shopping Metropolitano e do Terminal Alvorada."
    },
    "capa": "img/e/grand-quartier/capa.webp",
    "localFoto": "img/e/grand-quartier/local.webp",
    "plantas": [
      {
        "src": "img/e/grand-quartier/planta-1.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 101 · 69,87 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-2.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 102 · 88,36 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-3.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 103 · 88,73 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-4.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 104 · 74,71 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-5.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 105 · 89,30 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-6.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 106 · 74,49 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-7.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 107 · 74,26 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-8.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 108 · 73,59 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-9.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 109 · 94,49 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-10.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 110 · 66,22 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-11.webp",
        "tipo": "GQ 1.000 e 4.000 · tipo 111 · 68,49 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-12.webp",
        "tipo": "GQ 1.000 · cobertura 01 · 154,61 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-13.webp",
        "tipo": "GQ 1.000 · cobertura 02 · 156,21 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-14.webp",
        "tipo": "GQ 1.000 · cobertura 03 · 249,32 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-15.webp",
        "tipo": "GQ 2.000 · finais 01 e 08 · 99,36 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-16.webp",
        "tipo": "GQ 2.000 · finais 02, 03, 06 e 07 · 131,42 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-17.webp",
        "tipo": "GQ 2.000 · finais 04 e 05 · 96,90 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-18.webp",
        "tipo": "GQ 2.000 · coberturas 01 e 04 · 171,60 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-19.webp",
        "tipo": "GQ 2.000 · coberturas 02 e 03 · 170,86 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-20.webp",
        "tipo": "GQ 3.000 · finais 01 e 08 · 99,05 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-21.webp",
        "tipo": "GQ 3.000 · finais 02, 03, 06 e 07 · 145,32 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-22.webp",
        "tipo": "GQ 3.000 · finais 04 e 05 · 96,56 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-23.webp",
        "tipo": "GQ 3.000 · coberturas 01 e 04 · 242,13 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-24.webp",
        "tipo": "GQ 3.000 · coberturas 02 e 03 · 239,86 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-25.webp",
        "tipo": "GQ 4.000 · cobertura 01 · 240,22 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-26.webp",
        "tipo": "GQ 4.000 · cobertura 02 · 292,69 m²"
      },
      {
        "src": "img/e/grand-quartier/planta-0.webp",
        "tipo": "Masterplan"
      }
    ],
    "galeria": [
      {
        "src": "img/e/grand-quartier/00.webp",
        "legenda": "Torre GQ 1.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/grand-quartier/01.webp",
        "legenda": "Torres e piscina",
        "cat": "fachada"
      },
      {
        "src": "img/e/grand-quartier/02.webp",
        "legenda": "Pórtico de entrada na Rua Franz Weissman",
        "cat": "fachada"
      },
      {
        "src": "img/e/grand-quartier/03.webp",
        "legenda": "Vista aérea da área de lazer",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/04.webp",
        "legenda": "Piscina adulto",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/05.webp",
        "legenda": "Spa solar",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/06.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/07.webp",
        "legenda": "Pool bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/08.webp",
        "legenda": "Quadra recreativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/09.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/10.webp",
        "legenda": "Espaço gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/11.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/12.webp",
        "legenda": "Espaço kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/13.webp",
        "legenda": "Spa com banheira",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/14.webp",
        "legenda": "Espaço massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/15.webp",
        "legenda": "Workplace",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/16.webp",
        "legenda": "Grab and go (minimercado)",
        "cat": "lazer"
      },
      {
        "src": "img/e/grand-quartier/17.webp",
        "legenda": "Varanda com vista para a Pedra Branca",
        "cat": "vista"
      },
      {
        "src": "img/e/grand-quartier/18.webp",
        "legenda": "Sala do apartamento de 3 suítes",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/19.webp",
        "legenda": "Varanda do apartamento de 3 suítes",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/20.webp",
        "legenda": "Suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/21.webp",
        "legenda": "Cobertura do GQ 1.000",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/22.webp",
        "legenda": "Sala do apartamento de 4 suítes",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/23.webp",
        "legenda": "Cozinha integrada",
        "cat": "apartamento"
      },
      {
        "src": "img/e/grand-quartier/24.webp",
        "legenda": "Terraço da cobertura do GQ 2.000",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Bairro planejado Rio2",
      "14.000 m² de lazer",
      "Entrega a partir de mai/2027",
      "Patrimar e Carvalho Hosken"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "66 a 70 m²",
        "preco": 843099,
        "grupo": "2 quartos e 2 suítes"
      },
      {
        "tipo": "2q",
        "nome": "2 suítes",
        "area": "73 a 75 m²",
        "preco": 955830,
        "grupo": "2 quartos e 2 suítes"
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "94 m²",
        "preco": 1364719,
        "grupo": "3 quartos e 3 suítes"
      },
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "88 a 99 m²",
        "preco": 1135201,
        "grupo": "3 quartos e 3 suítes"
      },
      {
        "tipo": "4q",
        "nome": "4 suítes",
        "area": "131 a 145 m²",
        "preco": 1697390,
        "grupo": "4 suítes"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear 3 suítes",
        "area": "170 a 237 m²",
        "preco": 2180095,
        "tipos": [
          "3q"
        ],
        "grupo": "Coberturas"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura linear 4 suítes",
        "area": "135 a 293 m²",
        "preco": 2116231,
        "tipos": [
          "4q"
        ],
        "grupo": "Coberturas"
      }
    ],
    "lazer": [
      "Piscina adulto",
      "Piscina com raia de 25 m",
      "Piscina infantil com acqua play",
      "Pool bar",
      "Deck molhado",
      "Solarium",
      "Spa solar",
      "Spa com banheira",
      "Sauna a vapor",
      "Sauna seca",
      "Espaços de massagem",
      "Churrasqueiras",
      "Salão de festas",
      "Espaço gourmet",
      "Espaço kids",
      "Espaço jogos",
      "Salão de festas infantil",
      "Academia",
      "Crossfit zone",
      "Playground",
      "Quadra recreativa",
      "Gazebo",
      "Mini rampa de skate",
      "Workplace",
      "Studio para vídeos e podcasts",
      "Grab and go (minimercado)",
      "Pet place",
      "Bicicletário",
      "Pranchário"
    ],
    "proximidades": [
      "Shopping Rio2 – no bairro",
      "Praça Burle Marx e parque do Rio2",
      "Parque Olímpico e Jeunesse Arena",
      "Colégio Qi e Marista São José",
      "Shopping Metropolitano",
      "Hospital Sarah e Barra D'Or",
      "Terminal Alvorada"
    ]
  },
  {
    "slug": "icon",
    "status": "obras",
    "entrega": "Novembro de 2027",
    "nome": "Icon Golf",
    "assinatura": "Residence",
    "incorporadora": "Patrimar",
    "bairro": "Barra da Tijuca · Av. Ermanno Dallari",
    "endereco": "Av. Ermanno Dallari, 98 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#3D3A9E",
    "tema": {
      "escuro": "#1F1D5C",
      "acento": "#C9C6F5"
    },
    "chamada": "2 quartos e 3 suítes de 78 a 128 m², garden houses com piscina e coberturas, ao lado do Golfe Olímpico, com entrega em novembro de 2027.",
    "descricao": "Duas torres (Icon 1.000 e 2.000) em um terreno de 12.788 m² na Av. Ermanno Dallari, na região do Golfe Olímpico. Apartamentos de 2 quartos e 3 suítes de 78 a 128 m², garden houses de 104 a 194 m² e coberturas de 157 a 205 m², com piscina nos apartamentos do primeiro pavimento e nas coberturas. Lazer com quadra de tênis de saibro, piscina com jet swim, ring box e gestão desportiva da Companhia Athletica. Arquitetura Feu Arquitetura, interiores João Armentano e paisagismo Benedito Abbud. Realização Patrimar.",
    "pitch": {
      "titulo": "Ícone de um novo jeito de morar no Golfe Olímpico.",
      "desejos": [
        {
          "t": "Ao lado do Golfe Olímpico",
          "d": "Vista para o campo de golfe, as lagoas, o mar e as montanhas."
        },
        {
          "t": "Piscina privativa",
          "d": "Garden houses no primeiro pavimento e coberturas com piscina."
        },
        {
          "t": "Lazer de clube",
          "d": "Tênis de saibro, piscina com jet swim, ring box, quadra de areia e gestão desportiva da Companhia Athletica."
        }
      ],
      "escassez": "A disponibilidade nas duas torres é limitada.",
      "urgencia": "Tabela de dezembro de 2026, com entrega em novembro de 2027: 10% de entrada, 30% até as chaves em 3 mensais, 5 mensais e 1 intermediária, e 60% no financiamento.",
      "fomo": "Um ano para as chaves: é a fase de comprar na planta com prazo curto e entrar logo.",
      "local": "Na Av. Ermanno Dallari, 98, ao lado do Campo de Golfe Olímpico, com academia e hortifruti a pé, o Vogue Square a 750 m, o Zona Sul a 1,1 km e o Rio Design Barra a 2 km."
    },
    "capa": "img/e/icon/capa.webp",
    "localFoto": "img/e/icon/local.webp",
    "plantas": [
      {
        "src": "img/e/icon/planta-0.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/icon/00.webp",
        "legenda": "Fachada do Icon",
        "cat": "fachada"
      },
      {
        "src": "img/e/icon/01.webp",
        "legenda": "Icon 1.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/icon/02.webp",
        "legenda": "Icon 2.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/icon/03.webp",
        "legenda": "Piscina infantil com acqua play",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/04.webp",
        "legenda": "Solarium",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/05.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/06.webp",
        "legenda": "Pool bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/07.webp",
        "legenda": "Piscina com jet swim",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/08.webp",
        "legenda": "Quadra de tênis de saibro",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/09.webp",
        "legenda": "Quadra de areia",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/10.webp",
        "legenda": "Quadra poliesportiva",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/11.webp",
        "legenda": "Academia com ringue",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/12.webp",
        "legenda": "Lazer infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/13.webp",
        "legenda": "Espaço teen",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/14.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/15.webp",
        "legenda": "Espaço de jogos virtuais",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/16.webp",
        "legenda": "Piscina coberta climatizada",
        "cat": "lazer"
      },
      {
        "src": "img/e/icon/17.webp",
        "legenda": "Sala com varanda",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/18.webp",
        "legenda": "Varanda",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/19.webp",
        "legenda": "Suíte",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/20.webp",
        "legenda": "Sala integrada",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/21.webp",
        "legenda": "Terraço da cobertura",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/22.webp",
        "legenda": "Garden house com piscina",
        "cat": "apartamento"
      },
      {
        "src": "img/e/icon/23.webp",
        "legenda": "Vista da varanda",
        "cat": "vista"
      }
    ],
    "destaques": [
      "Golfe Olímpico",
      "Piscina no garden e na cobertura",
      "Entrega nov/2027",
      "Patrimar"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "78 a 79 m²",
        "preco": 1868188
      },
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "122 a 128 m²",
        "preco": 2531973
      },
      {
        "tipo": "garden",
        "nome": "Garden house com piscina",
        "area": "143 a 194 m²",
        "preco": 2720906
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura com piscina",
        "area": "184 m²",
        "preco": 5953858
      }
    ],
    "disponiveis": [
      {
        "edificio": "Icon 1.000",
        "unidade": "106",
        "tipologia": "Garden house",
        "area": "142,72 m²",
        "preco": 2720906
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "205",
        "tipologia": "A confirmar",
        "area": "87,61 m²",
        "preco": 1918329
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "206",
        "tipologia": "3 suítes",
        "area": "128,27 m²",
        "preco": 2698055
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "506",
        "tipologia": "3 suítes",
        "area": "128,27 m²",
        "preco": 2779808
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "807",
        "tipologia": "2 quartos",
        "area": "78,76 m²",
        "preco": 1868188
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "901",
        "tipologia": "2 quartos",
        "area": "78,52 m²",
        "preco": 1996819
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "1203",
        "tipologia": "2 quartos",
        "area": "78,01 m²",
        "preco": 1936221
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "1303",
        "tipologia": "2 quartos",
        "area": "78,01 m²",
        "preco": 1969069
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "1503",
        "tipologia": "2 quartos",
        "area": "78,01 m²",
        "preco": 2008664
      },
      {
        "edificio": "Icon 1.000",
        "unidade": "1601",
        "tipologia": "2 quartos",
        "area": "78,52 m²",
        "preco": 2204622
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "102",
        "tipologia": "Garden house 3 suítes",
        "area": "193,94 m²",
        "preco": 3577223
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "202",
        "tipologia": "3 suítes",
        "area": "121,91 m²",
        "preco": 2531973
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "206",
        "tipologia": "3 suítes",
        "area": "123,28 m²",
        "preco": 2723023
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "406",
        "tipologia": "3 suítes",
        "area": "123,30 m²",
        "preco": 2779458
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "506",
        "tipologia": "3 suítes",
        "area": "123,30 m²",
        "preco": 2804708
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "606",
        "tipologia": "3 suítes",
        "area": "123,30 m²",
        "preco": 2837441
      },
      {
        "edificio": "Icon 2.000",
        "unidade": "1803",
        "tipologia": "Cobertura",
        "area": "184,10 m²",
        "preco": 5953858
      }
    ],
    "lazer": [
      "Piscina adulto com raia de 25 m",
      "Piscina infantil com acqua play",
      "Piscina com jet swim",
      "Piscina coberta climatizada",
      "Deck molhado",
      "Solarium",
      "Pool bar",
      "Quadra de tênis de saibro",
      "Quadra de areia",
      "Quadra poliesportiva",
      "Academia com ring box",
      "Espaço teen",
      "Espaço de jogos virtuais",
      "Churrasqueira",
      "Salão de festas",
      "Playground",
      "Spa",
      "Coworking",
      "Bicicletário",
      "Pranchário",
      "Tool share"
    ],
    "proximidades": [
      "Campo de Golfe Olímpico – 600 m",
      "Academia DNA – 260 m a pé",
      "Vogue Square – 750 m",
      "Supermercado Zona Sul – 1,1 km",
      "Escola Carolina Patrício – 1,5 km",
      "Rio Design Barra – 2 km",
      "The British School – 2,1 km",
      "BarraShopping – 5,5 km"
    ]
  },
  {
    "slug": "epic",
    "status": "lancamento",
    "entrega": "Março de 2029",
    "nome": "Epic Golf",
    "assinatura": "Residence",
    "incorporadora": "Patrimar",
    "bairro": "Barra da Tijuca · Av. Ermanno Dallari",
    "endereco": "Av. Ermanno Dallari, 200 – Barra da Tijuca, Rio de Janeiro",
    "cor": "#D9822B",
    "tema": {
      "escuro": "#5A3210",
      "acento": "#FBE0C2"
    },
    "chamada": "2 e 3 suítes de 76 a 116 m², garden houses e coberturas com piscina, ao lado do Golfe Olímpico, com o exclusivo Epic Beach & Play.",
    "descricao": "Duas torres (Epic 1.000 e 2.000) em um terreno de 12.789 m² na Av. Ermanno Dallari, na região do Golfe Olímpico. Apartamentos de 2 e 3 suítes de 75 a 116 m², garden houses de 101 a 162 m² e coberturas lineares e duplex de 3 suítes de 160 a 208 m². O Epic Beach & Play reúne mais de 1.000 m² de areia com churrasqueira, deck molhado, quadra de areia e pool houses. Arquitetura Feu Arquitetura, interiores Carlos Rossi e paisagismo Benedito Abbud. Realização Patrimar.",
    "pitch": {
      "titulo": "Viver além do extraordinário.",
      "desejos": [
        {
          "t": "Epic Beach & Play",
          "d": "Mais de 1.000 m² de areia com churrasqueira, deck molhado, quadra de areia e pool houses."
        },
        {
          "t": "Lazer de clube",
          "d": "Piscina com raia de 25 m, piscina coberta com jet swim, tênis de saibro, academia com ring box e spa."
        },
        {
          "t": "Ao lado do Golfe Olímpico",
          "d": "Na Av. Ermanno Dallari, com vista para a Pedra da Gávea, a Lagoa de Jacarepaguá e o golfe."
        }
      ],
      "escassez": "As garden houses de 3 suítes e as coberturas duplex já estão 100% vendidas, e as coberturas lineares são poucas.",
      "urgencia": "Tabela de dezembro de 2026, com entrega em março de 2029: 10% de entrada, 30% até as chaves em 24 mensais e 3 intermediárias, e 60% no financiamento.",
      "fomo": "No lançamento estão as melhores condições e a maior escolha de andar e vista.",
      "local": "Na Av. Ermanno Dallari, 200, a 600 m do Campo de Golfe Olímpico, com academia e hortifruti a pé, o Vogue Square a 750 m, o Zona Sul a 1,1 km e o Rio Design Barra a 2 km."
    },
    "capa": "img/e/epic/capa.webp",
    "localFoto": "img/e/epic/local.webp",
    "plantas": [
      {
        "src": "img/e/epic/planta-0.webp",
        "tipo": "Implantação"
      }
    ],
    "galeria": [
      {
        "src": "img/e/epic/00.webp",
        "legenda": "Guarita de acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/epic/01.webp",
        "legenda": "Fachada do Epic 2.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/epic/02.webp",
        "legenda": "Epic 1.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/epic/03.webp",
        "legenda": "Epic 2.000",
        "cat": "fachada"
      },
      {
        "src": "img/e/epic/04.webp",
        "legenda": "Epic Beach & Play",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/05.webp",
        "legenda": "Churrasqueira com deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/06.webp",
        "legenda": "Pool bar",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/07.webp",
        "legenda": "Piscina infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/08.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/09.webp",
        "legenda": "Pool house",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/10.webp",
        "legenda": "Academia com ring box",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/11.webp",
        "legenda": "Quadra de tênis de saibro",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/12.webp",
        "legenda": "Quadra recreativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/13.webp",
        "legenda": "Futmesa",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/14.webp",
        "legenda": "Espaço teen",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/15.webp",
        "legenda": "Salão de festas infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/16.webp",
        "legenda": "Sala de massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/17.webp",
        "legenda": "Piscina coberta com jet swim",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/18.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/epic/19.webp",
        "legenda": "Terraço da cobertura linear",
        "cat": "apartamento"
      },
      {
        "src": "img/e/epic/20.webp",
        "legenda": "Suíte master",
        "cat": "apartamento"
      },
      {
        "src": "img/e/epic/21.webp",
        "legenda": "Garden house com piscina",
        "cat": "apartamento"
      },
      {
        "src": "img/e/epic/22.webp",
        "legenda": "Salas integradas com varanda",
        "cat": "apartamento"
      },
      {
        "src": "img/e/epic/23.webp",
        "legenda": "Varanda com vista",
        "cat": "vista"
      },
      {
        "src": "img/e/epic/24.webp",
        "legenda": "Cobertura duplex com piscina",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Epic Beach & Play",
      "Golfe Olímpico",
      "Entrega mar/2029",
      "Patrimar"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 suítes",
        "area": "76 a 79 m²",
        "preco": 1682264,
        "grupo": "2 suítes"
      },
      {
        "tipo": "2q",
        "nome": "2 suítes com terraço",
        "area": "80 a 86 m²",
        "preco": 1703087,
        "grupo": "2 suítes"
      },
      {
        "tipo": "3q",
        "nome": "3 suítes",
        "area": "115 a 116 m²",
        "preco": 2455683
      },
      {
        "tipo": "garden",
        "tipos": [
          "2q"
        ],
        "nome": "Garden house 2 suítes",
        "area": "102 a 109 m²",
        "preco": 1938275,
        "grupo": "Garden houses"
      },
      {
        "tipo": "garden",
        "tipos": [
          "3q"
        ],
        "nome": "Garden house 3 suítes",
        "area": "até 162 m²",
        "preco": null,
        "vendido": true,
        "grupo": "Garden houses"
      },
      {
        "tipo": "cobertura",
        "tipos": [
          "3q"
        ],
        "nome": "Cobertura linear 3 suítes",
        "area": "163 m²",
        "preco": 4553309,
        "grupo": "Coberturas"
      },
      {
        "tipo": "cobertura",
        "tipos": [
          "3q"
        ],
        "nome": "Cobertura duplex 3 suítes",
        "area": "até 208 m²",
        "preco": null,
        "vendido": true,
        "grupo": "Coberturas"
      }
    ],
    "lazer": [
      "Epic Beach & Play com mais de 1.000 m²",
      "Pool houses",
      "Churrasqueira com deck molhado",
      "Quadra de areia",
      "Piscina adulto com raia de 25 m",
      "Piscina infantil",
      "Aquaplay",
      "Deck molhado",
      "Solário",
      "Pool bar",
      "Piscina coberta com jet swim",
      "Spa",
      "Saunas seca e a vapor",
      "Sala de massagem",
      "Espaço beauty",
      "Academia com ring box",
      "Fitness externo",
      "Quadra de tênis de saibro",
      "Quadra recreativa",
      "Pista de cooper",
      "Playground",
      "Futmesa",
      "Espaço kids",
      "Espaço teen",
      "Game room",
      "Sports bar",
      "Salão de festas",
      "Salão de festas infantil",
      "Garden lounge",
      "Praça com espelho-d'água",
      "Coworking",
      "Espaço conteúdo",
      "Grab and go",
      "Lavanderia compartilhada",
      "Pet place e pet care"
    ],
    "proximidades": [
      "Campo de Golfe Olímpico – 600 m",
      "Academia DNA – 260 m a pé",
      "Vogue Square – 750 m",
      "Supermercado Zona Sul – 1,1 km",
      "Escola Carolina Patrício – 1,5 km",
      "Rio Design Barra – 2 km",
      "The British School – 2,1 km",
      "BarraShopping – 5,5 km"
    ]
  },
  {
    "slug": "arte-wood",
    "status": "lancamento",
    "assinatura": "Cidade Arte",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica · Cidade Arte",
    "entrega": "Fevereiro de 2030",
    "nome": "Arte Wood",
    "endereco": "Avenida Antônio Gallotti, 920 – Cidade Arte, Barra Olímpica, Rio de Janeiro",
    "cor": "#7A5A3A",
    "tema": {
      "escuro": "#2E2418",
      "acento": "#E6CFA8"
    },
    "chamada": "Studios, double suítes, 2 e 3 quartos, up gardens, townhouses e coberturas duplex de 30 a 166 m², com mais de 6 mil m² de verde e lazer no Cidade Arte.",
    "descricao": "Quatro edifícios na 5ª quadra do Cidade Arte, o bairro planejado da Calper na Barra Olímpica, cercados por natureza, lazer, serviços e comércio. Studios, double suítes com duas suítes independentes, apartamentos de 2 e 3 quartos, up gardens com terraço privativo, townhouses com pé-direito duplo, coberturas duplex e lojas voltadas para a rua. Parque aquático com piscina com raia, pool house, spa, academia, coworking e redário. Obra pelo regime de Gestão Compartilhada da Calper (preço de custo).",
    "pitch": {
      "titulo": "Mais do que morar, é investir em valor.",
      "desejos": [
        {
          "t": "Bairro planejado Cidade Arte",
          "d": "91.500 m² de lazer, 1.800 árvores, segurança integrada e ônibus exclusivo até o metrô."
        },
        {
          "t": "Parque aquático",
          "d": "Piscina com raia, piscina adulto e infantil, deck molhado, hidromassagem, biribol e pool house."
        },
        {
          "t": "Feito para morar ou alugar",
          "d": "Plantas compactas e inteligentes, com administradora de unidades para locação tradicional ou por temporada."
        }
      ],
      "escassez": "A disponibilidade nos quatro blocos é limitada.",
      "urgencia": "Tabela de dezembro de 2026, direto com a construtora: 10% de sinal, 37,5% em 37 mensais, 47,5% em 6 intermediárias e 5% em parcela única em fevereiro de 2030, com reajuste pelo INCC.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Na Avenida Antônio Gallotti, 920, dentro do Cidade Arte, perto da Av. Eng. Carlos Carvalho e da Av. Abelardo Bueno, entre a Linha Amarela e a Transolímpica, a poucos minutos do Parque Olímpico, do Riocentro e da Praia da Barra."
    },
    "capa": "img/e/arte-wood/capa.webp",
    "localFoto": "img/e/arte-wood/local.webp",
    "plantas": [
      {
        "src": "img/e/arte-wood/planta-0.webp",
        "tipo": "Studio",
        "disp": "Studio"
      },
      {
        "src": "img/e/arte-wood/planta-1.webp",
        "tipo": "Double suítes",
        "disp": "Double suítes"
      },
      {
        "src": "img/e/arte-wood/planta-2.webp",
        "tipo": "2 quartos",
        "disp": "2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-3.webp",
        "tipo": "3 quartos",
        "disp": "3 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-4.webp",
        "tipo": "Up garden studio",
        "disp": "Up garden studio"
      },
      {
        "src": "img/e/arte-wood/planta-5.webp",
        "tipo": "Up garden double suítes",
        "disp": "Up garden double suítes"
      },
      {
        "src": "img/e/arte-wood/planta-6.webp",
        "tipo": "Up garden 2 quartos",
        "disp": "Up garden 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-7.webp",
        "tipo": "Up garden 3 quartos",
        "disp": "Up garden 3 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-8.webp",
        "tipo": "Townhouse 1 quarto",
        "disp": "Townhouse studio"
      },
      {
        "src": "img/e/arte-wood/planta-9.webp",
        "tipo": "Townhouse 2 quartos",
        "disp": "Townhouse 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-10.webp",
        "tipo": "Townhouse 3 quartos",
        "disp": "Townhouse 3 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-11.webp",
        "tipo": "Cobertura duplex studio (1º e 2º pavimentos)",
        "disp": "Cobertura duplex studio"
      },
      {
        "src": "img/e/arte-wood/planta-12.webp",
        "tipo": "Cobertura duplex studio (1º e 2º pavimentos)",
        "disp": "Cobertura duplex studio"
      },
      {
        "src": "img/e/arte-wood/planta-13.webp",
        "tipo": "Cobertura duplex studio (1º e 2º pavimentos)",
        "disp": "Cobertura duplex studio"
      },
      {
        "src": "img/e/arte-wood/planta-14.webp",
        "tipo": "Cobertura duplex studio (1º e 2º pavimentos)",
        "disp": "Cobertura duplex studio"
      },
      {
        "src": "img/e/arte-wood/planta-15.webp",
        "tipo": "Cobertura duplex 2 quartos (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-16.webp",
        "tipo": "Cobertura duplex 2 quartos (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-17.webp",
        "tipo": "Cobertura duplex 2 quartos (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-18.webp",
        "tipo": "Cobertura duplex 2 quartos (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 2 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-19.webp",
        "tipo": "Cobertura duplex 3 quartos (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 3 quartos"
      },
      {
        "src": "img/e/arte-wood/planta-20.webp",
        "tipo": "Lojas",
        "disp": "Loja"
      },
      {
        "src": "img/e/arte-wood/planta-21.webp",
        "tipo": "Masterplan do térreo e do PUC"
      }
    ],
    "galeria": [
      {
        "src": "img/e/arte-wood/00.webp",
        "legenda": "Fachada do Arte Wood",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-wood/05.webp",
        "legenda": "Alameda do Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-wood/07.webp",
        "legenda": "Parque aquático",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/08.webp",
        "legenda": "Piscina com raia",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/09.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/10.webp",
        "legenda": "Pool house",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/11.webp",
        "legenda": "Redário",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/12.webp",
        "legenda": "Playground",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/13.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/14.webp",
        "legenda": "Salão de festas gourmet",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/15.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/16.webp",
        "legenda": "Spa com sauna e hidromassagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/17.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/18.webp",
        "legenda": "Pet place",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/19.webp",
        "legenda": "Quadra de tênis de saibro do bairro",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/20.webp",
        "legenda": "Quadra de beach tennis do bairro",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wood/21.webp",
        "legenda": "Studio",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wood/22.webp",
        "legenda": "Vista da varanda",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-wood/23.webp",
        "legenda": "Apartamento de 3 quartos",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wood/24.webp",
        "legenda": "Townhouse com pé-direito duplo",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wood/25.webp",
        "legenda": "Terraço do up garden",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wood/26.webp",
        "legenda": "Terraço da cobertura duplex",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Bairro planejado Cidade Arte",
      "Parque aquático com raia",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "studio",
        "nome": "Studio",
        "area": "30 m²",
        "preco": 331376
      },
      {
        "tipo": "2q",
        "nome": "Double suítes",
        "area": "36 m²",
        "preco": 457783
      },
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "54 m²",
        "preco": 481748
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "64 m²",
        "preco": 665308
      },
      {
        "tipo": "garden",
        "nome": "Up garden studio",
        "area": "54 a 64 m²",
        "preco": 454611,
        "tipos": [
          "studio"
        ],
        "grupo": "Up gardens"
      },
      {
        "tipo": "garden",
        "nome": "Up garden double suítes",
        "area": "107 m²",
        "preco": 641995,
        "tipos": [
          "2q"
        ],
        "grupo": "Up gardens"
      },
      {
        "tipo": "garden",
        "nome": "Up garden 3 quartos",
        "area": "82 a 166 m²",
        "preco": 701785,
        "tipos": [
          "3q"
        ],
        "grupo": "Up gardens"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex studio",
        "area": "58 a 67 m²",
        "preco": 525107,
        "tipos": [
          "studio"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 2 quartos",
        "area": "102 a 104 m²",
        "preco": 831390,
        "tipos": [
          "2q"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 3 quartos",
        "area": "123 m²",
        "preco": 1090205,
        "tipos": [
          "3q"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "tipo": "casa",
        "nome": "Townhouse studio",
        "area": "59 a 61 m²",
        "preco": 519282,
        "tipos": [
          "studio"
        ]
      },
      {
        "tipo": "loja",
        "nome": "Lojas",
        "area": "40 a 96 m²",
        "preco": 514509
      }
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "101",
        "tipologia": "Loja",
        "area": "45,10 m²",
        "preco": 584374
      },
      {
        "edificio": "Bloco 1",
        "unidade": "104",
        "tipologia": "Loja",
        "area": "54,92 m²",
        "preco": 711485
      },
      {
        "edificio": "Bloco 1",
        "unidade": "105",
        "tipologia": "Loja",
        "area": "55,77 m²",
        "preco": 722629
      },
      {
        "edificio": "Bloco 1",
        "unidade": "106",
        "tipologia": "Loja",
        "area": "64,87 m²",
        "preco": 840540
      },
      {
        "edificio": "Bloco 1",
        "unidade": "107",
        "tipologia": "Loja",
        "area": "72,01 m²",
        "preco": 933054
      },
      {
        "edificio": "Bloco 1",
        "unidade": "108",
        "tipologia": "Loja",
        "area": "54,92 m²",
        "preco": 711615
      },
      {
        "edificio": "Bloco 1",
        "unidade": "109",
        "tipologia": "Loja",
        "area": "54,16 m²",
        "preco": 701768
      },
      {
        "edificio": "Bloco 1",
        "unidade": "110",
        "tipologia": "Loja",
        "area": "56,29 m²",
        "preco": 729367
      },
      {
        "edificio": "Bloco 1",
        "unidade": "111",
        "tipologia": "Loja",
        "area": "54,56 m²",
        "preco": 706951
      },
      {
        "edificio": "Bloco 1",
        "unidade": "112",
        "tipologia": "Loja",
        "area": "96,24 m²",
        "preco": 1247010
      },
      {
        "edificio": "Bloco 1",
        "unidade": "113",
        "tipologia": "Loja",
        "area": "78,87 m²",
        "preco": 1021942
      },
      {
        "edificio": "Bloco 1",
        "unidade": "114",
        "tipologia": "Loja",
        "area": "76,14 m²",
        "preco": 986569
      },
      {
        "edificio": "Bloco 1",
        "unidade": "203",
        "tipologia": "Up garden studio",
        "area": "54,49 m²",
        "preco": 470531
      },
      {
        "edificio": "Bloco 1",
        "unidade": "204",
        "tipologia": "Up garden studio",
        "area": "54,06 m²",
        "preco": 469490
      },
      {
        "edificio": "Bloco 1",
        "unidade": "205",
        "tipologia": "Up garden studio",
        "area": "54,78 m²",
        "preco": 472559
      },
      {
        "edificio": "Bloco 1",
        "unidade": "207",
        "tipologia": "Up garden studio",
        "area": "63,88 m²",
        "preco": 522091
      },
      {
        "edificio": "Bloco 1",
        "unidade": "209",
        "tipologia": "Up garden studio",
        "area": "54,78 m²",
        "preco": 472559
      },
      {
        "edificio": "Bloco 1",
        "unidade": "210",
        "tipologia": "Up garden studio",
        "area": "54,78 m²",
        "preco": 472559
      },
      {
        "edificio": "Bloco 1",
        "unidade": "211",
        "tipologia": "Up garden studio",
        "area": "54,06 m²",
        "preco": 469490
      },
      {
        "edificio": "Bloco 1",
        "unidade": "212",
        "tipologia": "Up garden studio",
        "area": "54,70 m²",
        "preco": 471681
      },
      {
        "edificio": "Bloco 1",
        "unidade": "213",
        "tipologia": "Up garden double suítes",
        "area": "106,52 m²",
        "preco": 641995
      },
      {
        "edificio": "Bloco 1",
        "unidade": "303",
        "tipologia": "Studio",
        "area": "29,92 m²",
        "preco": 331376
      },
      {
        "edificio": "Bloco 1",
        "unidade": "313",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 457783
      },
      {
        "edificio": "Bloco 1",
        "unidade": "402",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 460163
      },
      {
        "edificio": "Bloco 1",
        "unidade": "502",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 462499
      },
      {
        "edificio": "Bloco 1",
        "unidade": "602",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 464835
      },
      {
        "edificio": "Bloco 1",
        "unidade": "702",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 467170
      },
      {
        "edificio": "Bloco 1",
        "unidade": "713",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 467125
      },
      {
        "edificio": "Bloco 1",
        "unidade": "813",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 469460
      },
      {
        "edificio": "Bloco 1",
        "unidade": "913",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 471796
      },
      {
        "edificio": "Bloco 1",
        "unidade": "914",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 481232
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1002",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 474178
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1013",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 474132
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1113",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 476468
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1203",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 535608
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1206",
        "tipologia": "Cobertura duplex studio",
        "area": "59,03 m²",
        "preco": 545580
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1207",
        "tipologia": "Cobertura duplex studio",
        "area": "61,73 m²",
        "preco": 584285
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1208",
        "tipologia": "Cobertura duplex studio",
        "area": "60,79 m²",
        "preco": 574921
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1209",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 536114
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1210",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 536114
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1211",
        "tipologia": "Cobertura duplex studio",
        "area": "58,71 m²",
        "preco": 540931
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1212",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 535608
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1213",
        "tipologia": "Cobertura duplex studio",
        "area": "67,34 m²",
        "preco": 610527
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1215",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 540860
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1216",
        "tipologia": "Cobertura duplex studio",
        "area": "58,71 m²",
        "preco": 546233
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1217",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1218",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1220",
        "tipologia": "Cobertura duplex studio",
        "area": "62,21 m²",
        "preco": 596518
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1222",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1224",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 525107
      },
      {
        "edificio": "Bloco 2",
        "unidade": "101",
        "tipologia": "Loja",
        "area": "71,17 m²",
        "preco": 907725
      },
      {
        "edificio": "Bloco 2",
        "unidade": "103",
        "tipologia": "Loja",
        "area": "48,12 m²",
        "preco": 613739
      },
      {
        "edificio": "Bloco 2",
        "unidade": "104",
        "tipologia": "Loja",
        "area": "65,95 m²",
        "preco": 841148
      },
      {
        "edificio": "Bloco 2",
        "unidade": "106",
        "tipologia": "Loja",
        "area": "57,60 m²",
        "preco": 734649
      },
      {
        "edificio": "Bloco 2",
        "unidade": "107",
        "tipologia": "Loja",
        "area": "53,88 m²",
        "preco": 687203
      },
      {
        "edificio": "Bloco 2",
        "unidade": "109",
        "tipologia": "Loja",
        "area": "57,59 m²",
        "preco": 734522
      },
      {
        "edificio": "Bloco 2",
        "unidade": "110",
        "tipologia": "Loja",
        "area": "40,34 m²",
        "preco": 514509
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1211",
        "tipologia": "Cobertura duplex 2 quartos",
        "area": "104,38 m²",
        "preco": 869310
      },
      {
        "edificio": "Bloco 3",
        "unidade": "104",
        "tipologia": "Townhouse studio",
        "area": "59,41 m²",
        "preco": 520739
      },
      {
        "edificio": "Bloco 3",
        "unidade": "105",
        "tipologia": "Townhouse studio",
        "area": "59,55 m²",
        "preco": 522011
      },
      {
        "edificio": "Bloco 3",
        "unidade": "107",
        "tipologia": "Townhouse studio",
        "area": "59,27 m²",
        "preco": 519282
      },
      {
        "edificio": "Bloco 3",
        "unidade": "108",
        "tipologia": "Townhouse studio",
        "area": "60,37 m²",
        "preco": 528589
      },
      {
        "edificio": "Bloco 3",
        "unidade": "110",
        "tipologia": "Townhouse studio",
        "area": "61,30 m²",
        "preco": 544620
      },
      {
        "edificio": "Bloco 3",
        "unidade": "111",
        "tipologia": "Townhouse studio",
        "area": "60,37 m²",
        "preco": 536491
      },
      {
        "edificio": "Bloco 3",
        "unidade": "113",
        "tipologia": "Townhouse studio",
        "area": "61,31 m²",
        "preco": 545174
      },
      {
        "edificio": "Bloco 3",
        "unidade": "206",
        "tipologia": "Up garden studio",
        "area": "55,63 m²",
        "preco": 462586
      },
      {
        "edificio": "Bloco 3",
        "unidade": "207",
        "tipologia": "Up garden studio",
        "area": "63,88 m²",
        "preco": 516032
      },
      {
        "edificio": "Bloco 3",
        "unidade": "208",
        "tipologia": "Up garden studio",
        "area": "63,03 m²",
        "preco": 508903
      },
      {
        "edificio": "Bloco 3",
        "unidade": "209",
        "tipologia": "Up garden studio",
        "area": "54,78 m²",
        "preco": 455455
      },
      {
        "edificio": "Bloco 3",
        "unidade": "210",
        "tipologia": "Up garden studio",
        "area": "54,78 m²",
        "preco": 455455
      },
      {
        "edificio": "Bloco 3",
        "unidade": "212",
        "tipologia": "Up garden studio",
        "area": "54,70 m²",
        "preco": 454611
      },
      {
        "edificio": "Bloco 3",
        "unidade": "401",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 469320
      },
      {
        "edificio": "Bloco 3",
        "unidade": "402",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 460117
      },
      {
        "edificio": "Bloco 3",
        "unidade": "501",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 471703
      },
      {
        "edificio": "Bloco 3",
        "unidade": "502",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 462453
      },
      {
        "edificio": "Bloco 3",
        "unidade": "601",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 474085
      },
      {
        "edificio": "Bloco 3",
        "unidade": "602",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 464789
      },
      {
        "edificio": "Bloco 3",
        "unidade": "701",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 476468
      },
      {
        "edificio": "Bloco 3",
        "unidade": "702",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 467125
      },
      {
        "edificio": "Bloco 3",
        "unidade": "801",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 478849
      },
      {
        "edificio": "Bloco 3",
        "unidade": "802",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 469460
      },
      {
        "edificio": "Bloco 3",
        "unidade": "902",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 471796
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1001",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 483614
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1013",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 460094
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1113",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 462360
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1114",
        "tipologia": "Double suítes",
        "area": "35,61 m²",
        "preco": 471796
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1207",
        "tipologia": "Cobertura duplex studio",
        "area": "61,73 m²",
        "preco": 544188
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1208",
        "tipologia": "Cobertura duplex studio",
        "area": "60,79 m²",
        "preco": 535464
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1215",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 540860
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1217",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1218",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1219",
        "tipologia": "Cobertura duplex studio",
        "area": "61,28 m²",
        "preco": 587185
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1220",
        "tipologia": "Cobertura duplex studio",
        "area": "62,21 m²",
        "preco": 596518
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1221",
        "tipologia": "Cobertura duplex studio",
        "area": "59,03 m²",
        "preco": 550929
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1222",
        "tipologia": "Cobertura duplex studio",
        "area": "58,08 m²",
        "preco": 541369
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1224",
        "tipologia": "Cobertura duplex studio",
        "area": "58,01 m²",
        "preco": 525107
      },
      {
        "edificio": "Bloco 4",
        "unidade": "203",
        "tipologia": "Up garden 3 quartos",
        "area": "81,51 m²",
        "preco": 701785
      },
      {
        "edificio": "Bloco 4",
        "unidade": "210",
        "tipologia": "Up garden 3 quartos",
        "area": "165,98 m²",
        "preco": 1038831
      },
      {
        "edificio": "Bloco 4",
        "unidade": "605",
        "tipologia": "2 quartos",
        "area": "53,84 m²",
        "preco": 481748
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1110",
        "tipologia": "3 quartos",
        "area": "63,96 m²",
        "preco": 665308
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1208",
        "tipologia": "Cobertura duplex 2 quartos",
        "area": "102,04 m²",
        "preco": 831390
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1210",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "122,78 m²",
        "preco": 1090205
      }
    ],
    "lazer": [
      "Parque aquático",
      "Piscina adulto",
      "Piscina com raia",
      "Piscina infantil",
      "Deck molhado",
      "Hidromassagem",
      "Biribol",
      "Bar da piscina*",
      "Solarium",
      "Pool house",
      "Churrasqueira",
      "Redário",
      "Playground",
      "Brinquedoteca",
      "Salão de jogos",
      "Salão de festas gourmet com lounge externo",
      "Academia",
      "Fitness externo",
      "Sala de lutas",
      "Sauna e spa com repouso",
      "Sala de massagem",
      "Coworking",
      "Sala de reunião",
      "Sala multiuso",
      "Espaço redes sociais",
      "Quadra de areia recreativa",
      "Quadra poliesportiva recreativa",
      "Pet place",
      "Pet care",
      "Lavanderia compartilhada*",
      "Espaço take it*",
      "Espaço ferramentas compartilhadas",
      "Guarda-entregas",
      "Bicicletário"
    ],
    "proximidades": [
      "Parque Olímpico e Farmasi Arena",
      "Riocentro",
      "Shopping Metropolitano",
      "Barra Shopping",
      "Hospital Perinatal Barra",
      "Aeroporto de Jacarepaguá",
      "Praia da Barra"
    ]
  },
  {
    "slug": "arte-wave",
    "status": "lancamento",
    "assinatura": "Surf Residences",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica · Cidade Arte",
    "entrega": "Julho de 2029",
    "nome": "Arte Wave",
    "endereco": "Avenida 8, 215 – Cidade Arte, Barra Olímpica, Rio de Janeiro",
    "cor": "#2F5D7C",
    "tema": {
      "escuro": "#14263A",
      "acento": "#BFE3F2"
    },
    "chamada": "Studios, double suítes, townhouses e coberturas duplex de 34 a 83 m², com piscina de surf indoor e rooftop com piscina de borda infinita.",
    "descricao": "Quatro edifícios na 4ª quadra do Cidade Arte, o bairro planejado da Calper na Barra Olímpica. Studios e double suítes com varanda, townhouses de 1 quarto com pé-direito duplo e terraço, up gardens, coberturas duplex com terraço e lojas. Piscina de surf indoor com tecnologia internacional, rooftop com piscina de borda infinita e sky lounge, restaurante exclusivo, spa, academia e coworking, com serviços de hotel para morar ou alugar. Obra pelo regime de Gestão Compartilhada da Calper (preço de custo).",
    "pitch": {
      "titulo": "Para morar, investir e surfar.",
      "desejos": [
        {
          "t": "Piscina de surf indoor",
          "d": "Ondas com tecnologia internacional dentro do condomínio, para surfar de prancha com quilha."
        },
        {
          "t": "Rooftop a mais de 40 m",
          "d": "Piscina com borda infinita, sky lounge, sky bar e churrasqueira com vista para a Pedra da Gávea."
        },
        {
          "t": "Compacto e rentável",
          "d": "Studios e double suítes com serviços de hotel e administradora de unidades para locação."
        }
      ],
      "escassez": "A disponibilidade é limitada na tabela de dezembro de 2026.",
      "urgencia": "Tabela de dezembro de 2026, direto com a construtora: 10% de sinal, 47,4% em 30 mensais, 32,6% em 5 intermediárias e 10% em parcela única em julho de 2029, com reajuste pelo INCC.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Dentro do Cidade Arte, na Barra Olímpica, perto da Av. Abelardo Bueno e da Av. Eng. Carlos Carvalho, a poucos minutos do Parque Olímpico, do Riocentro e da Praia da Barra."
    },
    "capa": "img/e/arte-wave/capa.webp",
    "localFoto": "img/e/arte-wave/local.webp",
    "plantas": [
      {
        "src": "img/e/arte-wave/planta-0.webp",
        "tipo": "Studio",
        "disp": "Studio"
      },
      {
        "src": "img/e/arte-wave/planta-1.webp",
        "tipo": "Double suítes",
        "disp": "Double suítes"
      },
      {
        "src": "img/e/arte-wave/planta-2.webp",
        "tipo": "Townhouse 1 quarto",
        "disp": "Townhouse 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-3.webp",
        "tipo": "Up garden",
        "disp": "Up garden"
      },
      {
        "src": "img/e/arte-wave/planta-4.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-5.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-6.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-7.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-8.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-9.webp",
        "tipo": "Cobertura duplex 1 quarto (1º e 2º pavimentos)",
        "disp": "Cobertura duplex 1 quarto"
      },
      {
        "src": "img/e/arte-wave/planta-10.webp",
        "tipo": "Lojas",
        "disp": "Loja"
      },
      {
        "src": "img/e/arte-wave/planta-11.webp",
        "tipo": "Térreo e jirau"
      },
      {
        "src": "img/e/arte-wave/planta-12.webp",
        "tipo": "PUC e rooftop"
      }
    ],
    "galeria": [
      {
        "src": "img/e/arte-wave/02.webp",
        "legenda": "Arquitetura com jogo de volumes",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-wave/03.webp",
        "legenda": "Fachada com vegetação",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-wave/04.webp",
        "legenda": "Pórtico do Cidade Arte",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-wave/05.webp",
        "legenda": "Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-wave/06.webp",
        "legenda": "Pet park do bairro",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-wave/07.webp",
        "legenda": "Piscina de surf indoor",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/08.webp",
        "legenda": "Piscina com borda infinita no rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/09.webp",
        "legenda": "Sky lounge",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/10.webp",
        "legenda": "Churrasqueira no rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/11.webp",
        "legenda": "Restaurante exclusivo",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/12.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/13.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/14.webp",
        "legenda": "Spa com hidromassagem e sauna",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/15.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/16.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-wave/17.webp",
        "legenda": "Townhouse com terraço privativo",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wave/18.webp",
        "legenda": "Up garden",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wave/19.webp",
        "legenda": "Studio",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wave/20.webp",
        "legenda": "Vista da double suíte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-wave/21.webp",
        "legenda": "Terraço da cobertura duplex",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-wave/22.webp",
        "legenda": "Lojas no térreo",
        "cat": "fachada"
      }
    ],
    "destaques": [
      "Piscina de surf indoor",
      "Rooftop com borda infinita",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "studio",
        "nome": "Studio",
        "area": "34 a 39 m²",
        "preco": 326835
      },
      {
        "tipo": "2q",
        "nome": "Double suítes",
        "area": "41 m²",
        "preco": 415930
      },
      {
        "tipo": "casa",
        "nome": "Townhouse 1 quarto",
        "area": "63 m²",
        "preco": 755002,
        "tipos": [
          "1q"
        ]
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 1 quarto",
        "area": "67 a 83 m²",
        "preco": 557988,
        "tipos": [
          "1q"
        ]
      },
      {
        "tipo": "loja",
        "nome": "Lojas",
        "area": "34 a 58 m²",
        "preco": 417350
      }
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "1329",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "82,58 m²",
        "preco": 691743
      },
      {
        "edificio": "Bloco 2",
        "unidade": "103",
        "tipologia": "Loja",
        "area": "49,39 m²",
        "preco": 556320
      },
      {
        "edificio": "Bloco 2",
        "unidade": "108",
        "tipologia": "Loja",
        "area": "41,93 m²",
        "preco": 537422
      },
      {
        "edificio": "Bloco 2",
        "unidade": "111",
        "tipologia": "Loja",
        "area": "33,61 m²",
        "preco": 448798
      },
      {
        "edificio": "Bloco 2",
        "unidade": "214",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 349524
      },
      {
        "edificio": "Bloco 2",
        "unidade": "223",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 349524
      },
      {
        "edificio": "Bloco 2",
        "unidade": "315",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 326835
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1321",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "67,24 m²",
        "preco": 617188
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1322",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "67,24 m²",
        "preco": 617188
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1329",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "82,58 m²",
        "preco": 691743
      },
      {
        "edificio": "Bloco 3",
        "unidade": "102",
        "tipologia": "Loja",
        "area": "34,30 m²",
        "preco": 417350
      },
      {
        "edificio": "Bloco 3",
        "unidade": "104",
        "tipologia": "Loja",
        "area": "49,39 m²",
        "preco": 536773
      },
      {
        "edificio": "Bloco 3",
        "unidade": "105",
        "tipologia": "Loja",
        "area": "58,20 m²",
        "preco": 600770
      },
      {
        "edificio": "Bloco 3",
        "unidade": "106",
        "tipologia": "Loja",
        "area": "58,20 m²",
        "preco": 599538
      },
      {
        "edificio": "Bloco 3",
        "unidade": "108",
        "tipologia": "Loja",
        "area": "34,30 m²",
        "preco": 417350
      },
      {
        "edificio": "Bloco 3",
        "unidade": "111",
        "tipologia": "Loja",
        "area": "33,61 m²",
        "preco": 448798
      },
      {
        "edificio": "Bloco 3",
        "unidade": "223",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 338115
      },
      {
        "edificio": "Bloco 3",
        "unidade": "823",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 344225
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1313",
        "tipologia": "Studio",
        "area": "38,84 m²",
        "preco": 416100
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1329",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "82,58 m²",
        "preco": 691743
      },
      {
        "edificio": "Bloco 4",
        "unidade": "110",
        "tipologia": "Townhouse 1 quarto",
        "area": "63,48 m²",
        "preco": 755002
      },
      {
        "edificio": "Bloco 4",
        "unidade": "223",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 338115
      },
      {
        "edificio": "Bloco 4",
        "unidade": "329",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 415930
      },
      {
        "edificio": "Bloco 4",
        "unidade": "414",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 340159
      },
      {
        "edificio": "Bloco 4",
        "unidade": "423",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 340159
      },
      {
        "edificio": "Bloco 4",
        "unidade": "523",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 341171
      },
      {
        "edificio": "Bloco 4",
        "unidade": "723",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 343214
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1214",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 350999
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1314",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "77,83 m²",
        "preco": 653656
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1315",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "67,24 m²",
        "preco": 586552
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1328",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "67,85 m²",
        "preco": 557988
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1329",
        "tipologia": "Cobertura duplex 1 quarto",
        "area": "82,58 m²",
        "preco": 691743
      }
    ],
    "lazer": [
      "Piscina de surf indoor",
      "Pranchário",
      "Lobby",
      "Piscina com borda infinita no rooftop",
      "Solarium",
      "Deck molhado",
      "Sky lounge",
      "Sky bar",
      "Churrasqueira",
      "Bar e restaurante*",
      "Sauna e spa com repouso",
      "Academia",
      "Espaço funcional",
      "Coworking",
      "Salão de festas gourmet",
      "Salão de festas",
      "Espaço externo do salão de festas",
      "Brinquedoteca",
      "Playground infantil",
      "Pet place",
      "Pet care",
      "Lavanderia compartilhada*",
      "Espaço take it*",
      "Espaço ferramentas",
      "Salão de beleza*",
      "Guarda-entregas",
      "Bicicletário"
    ],
    "proximidades": [
      "Parque Olímpico e Farmasi Arena",
      "Riocentro",
      "Shopping Metropolitano",
      "Barra Shopping",
      "Hospital Perinatal Barra",
      "Aeroporto de Jacarepaguá",
      "Praia da Barra"
    ]
  },
  {
    "slug": "arte-design",
    "status": "lancamento",
    "assinatura": "Residencial",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica · Cidade Arte",
    "entrega": "Dezembro de 2028",
    "nome": "Arte Design",
    "endereco": "Avenida 8, 115 – Cidade Arte, Barra Olímpica, Rio de Janeiro",
    "cor": "#5A4C40",
    "tema": {
      "escuro": "#2B241F",
      "acento": "#D9C3A5"
    },
    "chamada": "Studios, double suítes, townhouses, up gardens e coberturas duplex de 34 a 135 m², com rooftop e piscina de borda infinita no Cidade Arte.",
    "descricao": "Quatro edifícios na 3ª quadra do Cidade Arte, o bairro planejado da Calper na Barra Olímpica, com esquadrias do piso ao teto e varandas verdes nos pavimentos intermediários, de frente para a Pedra da Gávea, o Maciço da Pedra Branca e as lagoas. Studios, double suítes, townhouses com pé-direito duplo, up gardens com terraço, coberturas duplex e lojas. Rooftop com piscina de borda infinita e sky lounge, restaurante, spa, academia e coworking, com serviços de hotel. Obra pelo regime de Gestão Compartilhada da Calper (preço de custo).",
    "pitch": {
      "titulo": "O design cria o incomparável.",
      "desejos": [
        {
          "t": "Arquitetura de volumes",
          "d": "Fachada em vidro do piso ao teto e varandas verdes com vista para a Pedra da Gávea e as lagoas."
        },
        {
          "t": "Rooftop a mais de 40 m",
          "d": "Piscina com borda infinita, sky lounge, sky bar e churrasqueira em cada bloco."
        },
        {
          "t": "Para morar ou alugar",
          "d": "Unidades compactas com serviços de hotel e administradora de unidades da Calper."
        }
      ],
      "escassez": "A disponibilidade é limitada na tabela de dezembro de 2026.",
      "urgencia": "Tabela de dezembro de 2026, direto com a construtora: 10% de sinal, 47,4% em 23 mensais, 32,6% em 4 intermediárias e 10% em parcela única em dezembro de 2028, com reajuste pelo INCC.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Dentro do Cidade Arte, na Barra Olímpica, perto da Av. Abelardo Bueno e da Av. Eng. Carlos Carvalho, a poucos minutos do Parque Olímpico, do Riocentro e da Praia da Barra."
    },
    "capa": "img/e/arte-design/capa.webp",
    "localFoto": "img/e/arte-design/local.webp",
    "plantas": [
      {
        "src": "img/e/arte-design/planta-0.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|101",
          "Bloco 1|107",
          "Bloco 3|102",
          "Bloco 3|108",
          "Bloco 4|102",
          "Bloco 4|108"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-1.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|102",
          "Bloco 1|106",
          "Bloco 3|103",
          "Bloco 3|107",
          "Bloco 4|103",
          "Bloco 4|107"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-2.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|109",
          "Bloco 2|109",
          "Bloco 3|104",
          "Bloco 4|104"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-3.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|104",
          "Bloco 1|105",
          "Bloco 3|105",
          "Bloco 3|106",
          "Bloco 4|105",
          "Bloco 4|106"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-4.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|108",
          "Bloco 2|108",
          "Bloco 3|109",
          "Bloco 4|109"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-5.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|110",
          "Bloco 1|111",
          "Bloco 2|110",
          "Bloco 2|111",
          "Bloco 3|111",
          "Bloco 3|112",
          "Bloco 4|111",
          "Bloco 4|112"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-6.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|112",
          "Bloco 2|112",
          "Bloco 3|113",
          "Bloco 4|113"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-7.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 1|113",
          "Bloco 2|113",
          "Bloco 3|114",
          "Bloco 4|114"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-8.webp",
        "tipo": "Townhouse (pavimentos inferior e superior)",
        "unid": [
          "Bloco 3|101",
          "Bloco 4|101"
        ],
        "grupo": "Townhouses"
      },
      {
        "src": "img/e/arte-design/planta-9.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|206",
          "Bloco 2|206",
          "Bloco 3|206",
          "Bloco 4|206"
        ]
      },
      {
        "src": "img/e/arte-design/planta-10.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|207",
          "Bloco 1|229",
          "Bloco 1|230",
          "Bloco 2|207",
          "Bloco 2|229",
          "Bloco 2|230",
          "Bloco 3|207",
          "Bloco 3|229",
          "Bloco 3|230",
          "Bloco 4|207",
          "Bloco 4|229",
          "Bloco 4|230"
        ]
      },
      {
        "src": "img/e/arte-design/planta-11.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|208",
          "Bloco 1|209",
          "Bloco 1|210",
          "Bloco 1|225",
          "Bloco 1|228",
          "Bloco 1|231",
          "Bloco 2|208",
          "Bloco 2|209",
          "Bloco 2|210",
          "Bloco 2|225",
          "Bloco 2|228",
          "Bloco 2|231",
          "Bloco 3|208",
          "Bloco 3|209",
          "Bloco 3|210",
          "Bloco 3|225",
          "Bloco 3|228",
          "Bloco 3|231",
          "Bloco 4|208",
          "Bloco 4|209",
          "Bloco 4|210",
          "Bloco 4|225",
          "Bloco 4|228",
          "Bloco 4|231"
        ]
      },
      {
        "src": "img/e/arte-design/planta-12.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|212",
          "Bloco 1|226",
          "Bloco 2|212",
          "Bloco 2|226",
          "Bloco 3|212",
          "Bloco 3|226",
          "Bloco 4|212",
          "Bloco 4|226"
        ]
      },
      {
        "src": "img/e/arte-design/planta-13.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|213",
          "Bloco 1|224",
          "Bloco 2|213",
          "Bloco 2|224",
          "Bloco 3|213",
          "Bloco 3|224",
          "Bloco 4|213",
          "Bloco 4|224"
        ]
      },
      {
        "src": "img/e/arte-design/planta-14.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|218",
          "Bloco 1|232",
          "Bloco 2|218",
          "Bloco 2|232",
          "Bloco 3|218",
          "Bloco 3|232",
          "Bloco 4|218",
          "Bloco 4|232"
        ]
      },
      {
        "src": "img/e/arte-design/planta-15.webp",
        "tipo": "Up garden",
        "unid": [
          "Bloco 1|219",
          "Bloco 2|219",
          "Bloco 3|219",
          "Bloco 4|219"
        ]
      },
      {
        "src": "img/e/arte-design/planta-16.webp",
        "tipo": "Studio",
        "unid": [
          "Bloco 1|201",
          "Bloco 1|301",
          "Bloco 1|401",
          "Bloco 1|501",
          "Bloco 1|801",
          "Bloco 1|901",
          "Bloco 1|1001",
          "Bloco 1|1101",
          "Bloco 1|1201",
          "Bloco 1|1301",
          "Bloco 1|202",
          "Bloco 1|302",
          "Bloco 1|402",
          "Bloco 1|502",
          "Bloco 1|602",
          "Bloco 1|702",
          "Bloco 1|802",
          "Bloco 1|902",
          "Bloco 1|1002",
          "Bloco 1|1102",
          "Bloco 1|1202",
          "Bloco 1|1302",
          "Bloco 1|318",
          "Bloco 1|418",
          "Bloco 1|518",
          "Bloco 1|618",
          "Bloco 1|718",
          "Bloco 1|818",
          "Bloco 1|918",
          "Bloco 1|1018",
          "Bloco 1|1118",
          "Bloco 1|1218",
          "Bloco 1|332",
          "Bloco 1|432",
          "Bloco 1|532",
          "Bloco 1|632",
          "Bloco 1|732",
          "Bloco 1|832",
          "Bloco 1|932",
          "Bloco 1|1032",
          "Bloco 1|1132",
          "Bloco 1|1232",
          "Bloco 2|201",
          "Bloco 2|301",
          "Bloco 2|401",
          "Bloco 2|501",
          "Bloco 2|801",
          "Bloco 2|901",
          "Bloco 2|1001",
          "Bloco 2|1101",
          "Bloco 2|1201",
          "Bloco 2|1301",
          "Bloco 2|202",
          "Bloco 2|302",
          "Bloco 2|402",
          "Bloco 2|502",
          "Bloco 2|602",
          "Bloco 2|702",
          "Bloco 2|802",
          "Bloco 2|902",
          "Bloco 2|1002",
          "Bloco 2|1102",
          "Bloco 2|1202",
          "Bloco 2|1302",
          "Bloco 2|318",
          "Bloco 2|418",
          "Bloco 2|518",
          "Bloco 2|618",
          "Bloco 2|718",
          "Bloco 2|818",
          "Bloco 2|918",
          "Bloco 2|1018",
          "Bloco 2|1118",
          "Bloco 2|1218",
          "Bloco 2|332",
          "Bloco 2|432",
          "Bloco 2|532",
          "Bloco 2|632",
          "Bloco 2|732",
          "Bloco 2|832",
          "Bloco 2|932",
          "Bloco 2|1032",
          "Bloco 2|1132",
          "Bloco 2|1232",
          "Bloco 3|201",
          "Bloco 3|301",
          "Bloco 3|401",
          "Bloco 3|501",
          "Bloco 3|801",
          "Bloco 3|901",
          "Bloco 3|1001",
          "Bloco 3|1101",
          "Bloco 3|1201",
          "Bloco 3|1301",
          "Bloco 3|202",
          "Bloco 3|302",
          "Bloco 3|402",
          "Bloco 3|502",
          "Bloco 3|602",
          "Bloco 3|702",
          "Bloco 3|802",
          "Bloco 3|902",
          "Bloco 3|1002",
          "Bloco 3|1102",
          "Bloco 3|1202",
          "Bloco 3|1302",
          "Bloco 3|318",
          "Bloco 3|418",
          "Bloco 3|518",
          "Bloco 3|618",
          "Bloco 3|718",
          "Bloco 3|818",
          "Bloco 3|918",
          "Bloco 3|1018",
          "Bloco 3|1118",
          "Bloco 3|1218",
          "Bloco 3|332",
          "Bloco 3|432",
          "Bloco 3|532",
          "Bloco 3|632",
          "Bloco 3|732",
          "Bloco 3|832",
          "Bloco 3|932",
          "Bloco 3|1032",
          "Bloco 3|1132",
          "Bloco 3|1232",
          "Bloco 4|201",
          "Bloco 4|301",
          "Bloco 4|401",
          "Bloco 4|501",
          "Bloco 4|801",
          "Bloco 4|901",
          "Bloco 4|1001",
          "Bloco 4|1101",
          "Bloco 4|1201",
          "Bloco 4|1301",
          "Bloco 4|202",
          "Bloco 4|302",
          "Bloco 4|402",
          "Bloco 4|502",
          "Bloco 4|602",
          "Bloco 4|702",
          "Bloco 4|802",
          "Bloco 4|902",
          "Bloco 4|1002",
          "Bloco 4|1102",
          "Bloco 4|1202",
          "Bloco 4|1302",
          "Bloco 4|318",
          "Bloco 4|418",
          "Bloco 4|518",
          "Bloco 4|618",
          "Bloco 4|718",
          "Bloco 4|818",
          "Bloco 4|918",
          "Bloco 4|1018",
          "Bloco 4|1118",
          "Bloco 4|1218",
          "Bloco 4|332",
          "Bloco 4|432",
          "Bloco 4|532",
          "Bloco 4|632",
          "Bloco 4|732",
          "Bloco 4|832",
          "Bloco 4|932",
          "Bloco 4|1032",
          "Bloco 4|1132",
          "Bloco 4|1232"
        ]
      },
      {
        "src": "img/e/arte-design/planta-17.webp",
        "tipo": "Studio",
        "unid": [
          "Bloco 1|601",
          "Bloco 1|701",
          "Bloco 2|601",
          "Bloco 2|701",
          "Bloco 3|601",
          "Bloco 3|701",
          "Bloco 4|601",
          "Bloco 4|701"
        ]
      },
      {
        "src": "img/e/arte-design/planta-18.webp",
        "tipo": "Studio",
        "unid": [
          "Bloco 1|203",
          "Bloco 1|303",
          "Bloco 1|403",
          "Bloco 1|503",
          "Bloco 1|603",
          "Bloco 1|703",
          "Bloco 1|803",
          "Bloco 1|903",
          "Bloco 1|1003",
          "Bloco 1|1103",
          "Bloco 1|1203",
          "Bloco 1|1303",
          "Bloco 1|204",
          "Bloco 1|304",
          "Bloco 1|404",
          "Bloco 1|504",
          "Bloco 1|604",
          "Bloco 1|704",
          "Bloco 1|804",
          "Bloco 1|904",
          "Bloco 1|1004",
          "Bloco 1|1104",
          "Bloco 1|1204",
          "Bloco 1|1304",
          "Bloco 1|205",
          "Bloco 1|305",
          "Bloco 1|405",
          "Bloco 1|505",
          "Bloco 1|605",
          "Bloco 1|705",
          "Bloco 1|805",
          "Bloco 1|905",
          "Bloco 1|1005",
          "Bloco 1|1105",
          "Bloco 1|1205",
          "Bloco 1|1305",
          "Bloco 1|308",
          "Bloco 1|408",
          "Bloco 1|508",
          "Bloco 1|608",
          "Bloco 1|708",
          "Bloco 1|808",
          "Bloco 1|908",
          "Bloco 1|1008",
          "Bloco 1|1108",
          "Bloco 1|1208",
          "Bloco 1|1308",
          "Bloco 1|309",
          "Bloco 1|409",
          "Bloco 1|509",
          "Bloco 1|609",
          "Bloco 1|709",
          "Bloco 1|809",
          "Bloco 1|909",
          "Bloco 1|1009",
          "Bloco 1|1109",
          "Bloco 1|1209",
          "Bloco 1|1309",
          "Bloco 1|310",
          "Bloco 1|410",
          "Bloco 1|510",
          "Bloco 1|610",
          "Bloco 1|710",
          "Bloco 1|810",
          "Bloco 1|910",
          "Bloco 1|1010",
          "Bloco 1|1110",
          "Bloco 1|1210",
          "Bloco 1|1310",
          "Bloco 1|311",
          "Bloco 1|411",
          "Bloco 1|511",
          "Bloco 1|611",
          "Bloco 1|711",
          "Bloco 1|811",
          "Bloco 1|911",
          "Bloco 1|1011",
          "Bloco 1|1111",
          "Bloco 1|1211",
          "Bloco 1|1311",
          "Bloco 1|215",
          "Bloco 1|315",
          "Bloco 1|415",
          "Bloco 1|515",
          "Bloco 1|615",
          "Bloco 1|715",
          "Bloco 1|815",
          "Bloco 1|915",
          "Bloco 1|1015",
          "Bloco 1|1115",
          "Bloco 1|1215",
          "Bloco 1|216",
          "Bloco 1|316",
          "Bloco 1|416",
          "Bloco 1|516",
          "Bloco 1|816",
          "Bloco 1|916",
          "Bloco 1|1016",
          "Bloco 1|1116",
          "Bloco 1|1216",
          "Bloco 1|220",
          "Bloco 1|320",
          "Bloco 1|420",
          "Bloco 1|520",
          "Bloco 1|620",
          "Bloco 1|720",
          "Bloco 1|820",
          "Bloco 1|920",
          "Bloco 1|1020",
          "Bloco 1|1120",
          "Bloco 1|1220",
          "Bloco 1|221",
          "Bloco 1|321",
          "Bloco 1|421",
          "Bloco 1|521",
          "Bloco 1|621",
          "Bloco 1|721",
          "Bloco 1|821",
          "Bloco 1|921",
          "Bloco 1|1021",
          "Bloco 1|1121",
          "Bloco 1|1221",
          "Bloco 1|222",
          "Bloco 1|322",
          "Bloco 1|422",
          "Bloco 1|522",
          "Bloco 1|622",
          "Bloco 1|722",
          "Bloco 1|822",
          "Bloco 1|922",
          "Bloco 1|1022",
          "Bloco 1|1122",
          "Bloco 1|1222",
          "Bloco 1|325",
          "Bloco 1|425",
          "Bloco 1|525",
          "Bloco 1|625",
          "Bloco 1|725",
          "Bloco 1|825",
          "Bloco 1|925",
          "Bloco 1|1025",
          "Bloco 1|1125",
          "Bloco 1|1225",
          "Bloco 1|1325",
          "Bloco 1|327",
          "Bloco 1|427",
          "Bloco 1|527",
          "Bloco 1|627",
          "Bloco 1|727",
          "Bloco 1|827",
          "Bloco 1|927",
          "Bloco 1|1027",
          "Bloco 1|1127",
          "Bloco 1|1227",
          "Bloco 1|1327",
          "Bloco 1|328",
          "Bloco 1|428",
          "Bloco 1|528",
          "Bloco 1|628",
          "Bloco 1|728",
          "Bloco 1|828",
          "Bloco 1|928",
          "Bloco 1|1028",
          "Bloco 1|1128",
          "Bloco 1|1228",
          "Bloco 1|331",
          "Bloco 1|431",
          "Bloco 1|531",
          "Bloco 1|631",
          "Bloco 1|731",
          "Bloco 1|831",
          "Bloco 1|931",
          "Bloco 1|1031",
          "Bloco 1|1131",
          "Bloco 1|1231",
          "Bloco 2|203",
          "Bloco 2|303",
          "Bloco 2|403",
          "Bloco 2|503",
          "Bloco 2|603",
          "Bloco 2|703",
          "Bloco 2|803",
          "Bloco 2|903",
          "Bloco 2|1003",
          "Bloco 2|1103",
          "Bloco 2|1203",
          "Bloco 2|1303",
          "Bloco 2|204",
          "Bloco 2|304",
          "Bloco 2|404",
          "Bloco 2|504",
          "Bloco 2|604",
          "Bloco 2|704",
          "Bloco 2|804",
          "Bloco 2|904",
          "Bloco 2|1004",
          "Bloco 2|1104",
          "Bloco 2|1204",
          "Bloco 2|1304",
          "Bloco 2|205",
          "Bloco 2|305",
          "Bloco 2|405",
          "Bloco 2|505",
          "Bloco 2|605",
          "Bloco 2|705",
          "Bloco 2|805",
          "Bloco 2|905",
          "Bloco 2|1005",
          "Bloco 2|1105",
          "Bloco 2|1205",
          "Bloco 2|1305",
          "Bloco 2|308",
          "Bloco 2|408",
          "Bloco 2|508",
          "Bloco 2|608",
          "Bloco 2|708",
          "Bloco 2|808",
          "Bloco 2|908",
          "Bloco 2|1008",
          "Bloco 2|1108",
          "Bloco 2|1208",
          "Bloco 2|1308",
          "Bloco 2|309",
          "Bloco 2|409",
          "Bloco 2|509",
          "Bloco 2|609",
          "Bloco 2|709",
          "Bloco 2|809",
          "Bloco 2|909",
          "Bloco 2|1009",
          "Bloco 2|1109",
          "Bloco 2|1209",
          "Bloco 2|1309",
          "Bloco 2|310",
          "Bloco 2|410",
          "Bloco 2|510",
          "Bloco 2|610",
          "Bloco 2|710",
          "Bloco 2|810",
          "Bloco 2|910",
          "Bloco 2|1010",
          "Bloco 2|1110",
          "Bloco 2|1210",
          "Bloco 2|1310",
          "Bloco 2|311",
          "Bloco 2|411",
          "Bloco 2|511",
          "Bloco 2|611",
          "Bloco 2|711",
          "Bloco 2|811",
          "Bloco 2|911",
          "Bloco 2|1011",
          "Bloco 2|1111",
          "Bloco 2|1211",
          "Bloco 2|1311",
          "Bloco 2|215",
          "Bloco 2|315",
          "Bloco 2|415",
          "Bloco 2|515",
          "Bloco 2|615",
          "Bloco 2|715",
          "Bloco 2|815",
          "Bloco 2|915",
          "Bloco 2|1015",
          "Bloco 2|1115",
          "Bloco 2|1215",
          "Bloco 2|216",
          "Bloco 2|316",
          "Bloco 2|416",
          "Bloco 2|516",
          "Bloco 2|816",
          "Bloco 2|916",
          "Bloco 2|1016",
          "Bloco 2|1116",
          "Bloco 2|1216",
          "Bloco 2|220",
          "Bloco 2|320",
          "Bloco 2|420",
          "Bloco 2|520",
          "Bloco 2|620",
          "Bloco 2|720",
          "Bloco 2|820",
          "Bloco 2|920",
          "Bloco 2|1020",
          "Bloco 2|1120",
          "Bloco 2|1220",
          "Bloco 2|221",
          "Bloco 2|321",
          "Bloco 2|421",
          "Bloco 2|521",
          "Bloco 2|621",
          "Bloco 2|721",
          "Bloco 2|821",
          "Bloco 2|921",
          "Bloco 2|1021",
          "Bloco 2|1121",
          "Bloco 2|1221",
          "Bloco 2|222",
          "Bloco 2|322",
          "Bloco 2|422",
          "Bloco 2|522",
          "Bloco 2|622",
          "Bloco 2|722",
          "Bloco 2|822",
          "Bloco 2|922",
          "Bloco 2|1022",
          "Bloco 2|1122",
          "Bloco 2|1222",
          "Bloco 2|325",
          "Bloco 2|425",
          "Bloco 2|525",
          "Bloco 2|625",
          "Bloco 2|725",
          "Bloco 2|825",
          "Bloco 2|925",
          "Bloco 2|1025",
          "Bloco 2|1125",
          "Bloco 2|1225",
          "Bloco 2|1325",
          "Bloco 2|327",
          "Bloco 2|427",
          "Bloco 2|527",
          "Bloco 2|627",
          "Bloco 2|727",
          "Bloco 2|827",
          "Bloco 2|927",
          "Bloco 2|1027",
          "Bloco 2|1127",
          "Bloco 2|1227",
          "Bloco 2|1327",
          "Bloco 2|328",
          "Bloco 2|428",
          "Bloco 2|528",
          "Bloco 2|628",
          "Bloco 2|728",
          "Bloco 2|828",
          "Bloco 2|928",
          "Bloco 2|1028",
          "Bloco 2|1128",
          "Bloco 2|1228",
          "Bloco 2|331",
          "Bloco 2|431",
          "Bloco 2|531",
          "Bloco 2|631",
          "Bloco 2|731",
          "Bloco 2|831",
          "Bloco 2|931",
          "Bloco 2|1031",
          "Bloco 2|1131",
          "Bloco 2|1231",
          "Bloco 3|203",
          "Bloco 3|303",
          "Bloco 3|403",
          "Bloco 3|503",
          "Bloco 3|603",
          "Bloco 3|703",
          "Bloco 3|803",
          "Bloco 3|903",
          "Bloco 3|1003",
          "Bloco 3|1103",
          "Bloco 3|1203",
          "Bloco 3|1303",
          "Bloco 3|204",
          "Bloco 3|304",
          "Bloco 3|404",
          "Bloco 3|504",
          "Bloco 3|604",
          "Bloco 3|704",
          "Bloco 3|804",
          "Bloco 3|904",
          "Bloco 3|1004",
          "Bloco 3|1104",
          "Bloco 3|1204",
          "Bloco 3|1304",
          "Bloco 3|205",
          "Bloco 3|305",
          "Bloco 3|405",
          "Bloco 3|505",
          "Bloco 3|605",
          "Bloco 3|705",
          "Bloco 3|805",
          "Bloco 3|905",
          "Bloco 3|1005",
          "Bloco 3|1105",
          "Bloco 3|1205",
          "Bloco 3|1305",
          "Bloco 3|308",
          "Bloco 3|408",
          "Bloco 3|508",
          "Bloco 3|608",
          "Bloco 3|708",
          "Bloco 3|808",
          "Bloco 3|908",
          "Bloco 3|1008",
          "Bloco 3|1108",
          "Bloco 3|1208",
          "Bloco 3|1308",
          "Bloco 3|309",
          "Bloco 3|409",
          "Bloco 3|509",
          "Bloco 3|609",
          "Bloco 3|709",
          "Bloco 3|809",
          "Bloco 3|909",
          "Bloco 3|1009",
          "Bloco 3|1109",
          "Bloco 3|1209",
          "Bloco 3|1309",
          "Bloco 3|310",
          "Bloco 3|410",
          "Bloco 3|510",
          "Bloco 3|610",
          "Bloco 3|710",
          "Bloco 3|810",
          "Bloco 3|910",
          "Bloco 3|1010",
          "Bloco 3|1110",
          "Bloco 3|1210",
          "Bloco 3|1310",
          "Bloco 3|311",
          "Bloco 3|411",
          "Bloco 3|511",
          "Bloco 3|611",
          "Bloco 3|711",
          "Bloco 3|811",
          "Bloco 3|911",
          "Bloco 3|1011",
          "Bloco 3|1111",
          "Bloco 3|1211",
          "Bloco 3|1311",
          "Bloco 3|215",
          "Bloco 3|315",
          "Bloco 3|415",
          "Bloco 3|515",
          "Bloco 3|615",
          "Bloco 3|715",
          "Bloco 3|815",
          "Bloco 3|915",
          "Bloco 3|1015",
          "Bloco 3|1115",
          "Bloco 3|1215",
          "Bloco 3|216",
          "Bloco 3|316",
          "Bloco 3|416",
          "Bloco 3|516",
          "Bloco 3|816",
          "Bloco 3|916",
          "Bloco 3|1016",
          "Bloco 3|1116",
          "Bloco 3|1216",
          "Bloco 3|220",
          "Bloco 3|320",
          "Bloco 3|420",
          "Bloco 3|520",
          "Bloco 3|620",
          "Bloco 3|720",
          "Bloco 3|820",
          "Bloco 3|920",
          "Bloco 3|1020",
          "Bloco 3|1120",
          "Bloco 3|1220",
          "Bloco 3|221",
          "Bloco 3|321",
          "Bloco 3|421",
          "Bloco 3|521",
          "Bloco 3|621",
          "Bloco 3|721",
          "Bloco 3|821",
          "Bloco 3|921",
          "Bloco 3|1021",
          "Bloco 3|1121",
          "Bloco 3|1221",
          "Bloco 3|222",
          "Bloco 3|322",
          "Bloco 3|422",
          "Bloco 3|522",
          "Bloco 3|622",
          "Bloco 3|722",
          "Bloco 3|822",
          "Bloco 3|922",
          "Bloco 3|1022",
          "Bloco 3|1122",
          "Bloco 3|1222",
          "Bloco 3|325",
          "Bloco 3|425",
          "Bloco 3|525",
          "Bloco 3|625",
          "Bloco 3|725",
          "Bloco 3|825",
          "Bloco 3|925",
          "Bloco 3|1025",
          "Bloco 3|1125",
          "Bloco 3|1225",
          "Bloco 3|1325",
          "Bloco 3|327",
          "Bloco 3|427",
          "Bloco 3|527",
          "Bloco 3|627",
          "Bloco 3|727",
          "Bloco 3|827",
          "Bloco 3|927",
          "Bloco 3|1027",
          "Bloco 3|1127",
          "Bloco 3|1227",
          "Bloco 3|1327",
          "Bloco 3|328",
          "Bloco 3|428",
          "Bloco 3|528",
          "Bloco 3|628",
          "Bloco 3|728",
          "Bloco 3|828",
          "Bloco 3|928",
          "Bloco 3|1028",
          "Bloco 3|1128",
          "Bloco 3|1228",
          "Bloco 3|331",
          "Bloco 3|431",
          "Bloco 3|531",
          "Bloco 3|631",
          "Bloco 3|731",
          "Bloco 3|831",
          "Bloco 3|931",
          "Bloco 3|1031",
          "Bloco 3|1131",
          "Bloco 3|1231",
          "Bloco 4|203",
          "Bloco 4|303",
          "Bloco 4|403",
          "Bloco 4|503",
          "Bloco 4|603",
          "Bloco 4|703",
          "Bloco 4|803",
          "Bloco 4|903",
          "Bloco 4|1003",
          "Bloco 4|1103",
          "Bloco 4|1203",
          "Bloco 4|1303",
          "Bloco 4|204",
          "Bloco 4|304",
          "Bloco 4|404",
          "Bloco 4|504",
          "Bloco 4|604",
          "Bloco 4|704",
          "Bloco 4|804",
          "Bloco 4|904",
          "Bloco 4|1004",
          "Bloco 4|1104",
          "Bloco 4|1204",
          "Bloco 4|1304",
          "Bloco 4|205",
          "Bloco 4|305",
          "Bloco 4|405",
          "Bloco 4|505",
          "Bloco 4|605",
          "Bloco 4|705",
          "Bloco 4|805",
          "Bloco 4|905",
          "Bloco 4|1005",
          "Bloco 4|1105",
          "Bloco 4|1205",
          "Bloco 4|1305",
          "Bloco 4|308",
          "Bloco 4|408",
          "Bloco 4|508",
          "Bloco 4|608",
          "Bloco 4|708",
          "Bloco 4|808",
          "Bloco 4|908",
          "Bloco 4|1008",
          "Bloco 4|1108",
          "Bloco 4|1208",
          "Bloco 4|1308",
          "Bloco 4|309",
          "Bloco 4|409",
          "Bloco 4|509",
          "Bloco 4|609",
          "Bloco 4|709",
          "Bloco 4|809",
          "Bloco 4|909",
          "Bloco 4|1009",
          "Bloco 4|1109",
          "Bloco 4|1209",
          "Bloco 4|1309",
          "Bloco 4|310",
          "Bloco 4|410",
          "Bloco 4|510",
          "Bloco 4|610",
          "Bloco 4|710",
          "Bloco 4|810",
          "Bloco 4|910",
          "Bloco 4|1010",
          "Bloco 4|1110",
          "Bloco 4|1210",
          "Bloco 4|1310",
          "Bloco 4|311",
          "Bloco 4|411",
          "Bloco 4|511",
          "Bloco 4|611",
          "Bloco 4|711",
          "Bloco 4|811",
          "Bloco 4|911",
          "Bloco 4|1011",
          "Bloco 4|1111",
          "Bloco 4|1211",
          "Bloco 4|1311",
          "Bloco 4|215",
          "Bloco 4|315",
          "Bloco 4|415",
          "Bloco 4|515",
          "Bloco 4|615",
          "Bloco 4|715",
          "Bloco 4|815",
          "Bloco 4|915",
          "Bloco 4|1015",
          "Bloco 4|1115",
          "Bloco 4|1215",
          "Bloco 4|216",
          "Bloco 4|316",
          "Bloco 4|416",
          "Bloco 4|516",
          "Bloco 4|816",
          "Bloco 4|916",
          "Bloco 4|1016",
          "Bloco 4|1116",
          "Bloco 4|1216",
          "Bloco 4|220",
          "Bloco 4|320",
          "Bloco 4|420",
          "Bloco 4|520",
          "Bloco 4|620",
          "Bloco 4|720",
          "Bloco 4|820",
          "Bloco 4|920",
          "Bloco 4|1020",
          "Bloco 4|1120",
          "Bloco 4|1220",
          "Bloco 4|221",
          "Bloco 4|321",
          "Bloco 4|421",
          "Bloco 4|521",
          "Bloco 4|621",
          "Bloco 4|721",
          "Bloco 4|821",
          "Bloco 4|921",
          "Bloco 4|1021",
          "Bloco 4|1121",
          "Bloco 4|1221",
          "Bloco 4|222",
          "Bloco 4|322",
          "Bloco 4|422",
          "Bloco 4|522",
          "Bloco 4|622",
          "Bloco 4|722",
          "Bloco 4|822",
          "Bloco 4|922",
          "Bloco 4|1022",
          "Bloco 4|1122",
          "Bloco 4|1222",
          "Bloco 4|325",
          "Bloco 4|425",
          "Bloco 4|525",
          "Bloco 4|625",
          "Bloco 4|725",
          "Bloco 4|825",
          "Bloco 4|925",
          "Bloco 4|1025",
          "Bloco 4|1125",
          "Bloco 4|1225",
          "Bloco 4|1325",
          "Bloco 4|327",
          "Bloco 4|427",
          "Bloco 4|527",
          "Bloco 4|627",
          "Bloco 4|727",
          "Bloco 4|827",
          "Bloco 4|927",
          "Bloco 4|1027",
          "Bloco 4|1127",
          "Bloco 4|1227",
          "Bloco 4|1327",
          "Bloco 4|328",
          "Bloco 4|428",
          "Bloco 4|528",
          "Bloco 4|628",
          "Bloco 4|728",
          "Bloco 4|828",
          "Bloco 4|928",
          "Bloco 4|1028",
          "Bloco 4|1128",
          "Bloco 4|1228",
          "Bloco 4|331",
          "Bloco 4|431",
          "Bloco 4|531",
          "Bloco 4|631",
          "Bloco 4|731",
          "Bloco 4|831",
          "Bloco 4|931",
          "Bloco 4|1031",
          "Bloco 4|1131",
          "Bloco 4|1231"
        ]
      },
      {
        "src": "img/e/arte-design/planta-19.webp",
        "tipo": "Studio",
        "unid": [
          "Bloco 1|616",
          "Bloco 1|716",
          "Bloco 2|616",
          "Bloco 2|716",
          "Bloco 3|616",
          "Bloco 3|716",
          "Bloco 4|616",
          "Bloco 4|716"
        ]
      },
      {
        "src": "img/e/arte-design/planta-20.webp",
        "tipo": "Studio",
        "unid": [
          "Bloco 1|313",
          "Bloco 1|413",
          "Bloco 1|513",
          "Bloco 1|613",
          "Bloco 1|713",
          "Bloco 1|813",
          "Bloco 1|913",
          "Bloco 1|1013",
          "Bloco 1|1113",
          "Bloco 1|1213",
          "Bloco 1|1313",
          "Bloco 1|214",
          "Bloco 1|314",
          "Bloco 1|414",
          "Bloco 1|514",
          "Bloco 1|614",
          "Bloco 1|714",
          "Bloco 1|814",
          "Bloco 1|914",
          "Bloco 1|1014",
          "Bloco 1|1114",
          "Bloco 1|1214",
          "Bloco 1|223",
          "Bloco 1|323",
          "Bloco 1|423",
          "Bloco 1|523",
          "Bloco 1|623",
          "Bloco 1|723",
          "Bloco 1|823",
          "Bloco 1|923",
          "Bloco 1|1023",
          "Bloco 1|1123",
          "Bloco 1|1223",
          "Bloco 1|324",
          "Bloco 1|424",
          "Bloco 1|524",
          "Bloco 1|624",
          "Bloco 1|724",
          "Bloco 1|824",
          "Bloco 1|924",
          "Bloco 1|1024",
          "Bloco 1|1124",
          "Bloco 1|1224",
          "Bloco 1|1324",
          "Bloco 2|313",
          "Bloco 2|413",
          "Bloco 2|513",
          "Bloco 2|613",
          "Bloco 2|713",
          "Bloco 2|813",
          "Bloco 2|913",
          "Bloco 2|1013",
          "Bloco 2|1113",
          "Bloco 2|1213",
          "Bloco 2|1313",
          "Bloco 2|214",
          "Bloco 2|314",
          "Bloco 2|414",
          "Bloco 2|514",
          "Bloco 2|614",
          "Bloco 2|714",
          "Bloco 2|814",
          "Bloco 2|914",
          "Bloco 2|1014",
          "Bloco 2|1114",
          "Bloco 2|1214",
          "Bloco 2|223",
          "Bloco 2|323",
          "Bloco 2|423",
          "Bloco 2|523",
          "Bloco 2|623",
          "Bloco 2|723",
          "Bloco 2|823",
          "Bloco 2|923",
          "Bloco 2|1023",
          "Bloco 2|1123",
          "Bloco 2|1223",
          "Bloco 2|324",
          "Bloco 2|424",
          "Bloco 2|524",
          "Bloco 2|624",
          "Bloco 2|724",
          "Bloco 2|824",
          "Bloco 2|924",
          "Bloco 2|1024",
          "Bloco 2|1124",
          "Bloco 2|1224",
          "Bloco 2|1324",
          "Bloco 3|313",
          "Bloco 3|413",
          "Bloco 3|513",
          "Bloco 3|613",
          "Bloco 3|713",
          "Bloco 3|813",
          "Bloco 3|913",
          "Bloco 3|1013",
          "Bloco 3|1113",
          "Bloco 3|1213",
          "Bloco 3|1313",
          "Bloco 3|214",
          "Bloco 3|314",
          "Bloco 3|414",
          "Bloco 3|514",
          "Bloco 3|614",
          "Bloco 3|714",
          "Bloco 3|814",
          "Bloco 3|914",
          "Bloco 3|1014",
          "Bloco 3|1114",
          "Bloco 3|1214",
          "Bloco 3|223",
          "Bloco 3|323",
          "Bloco 3|423",
          "Bloco 3|523",
          "Bloco 3|623",
          "Bloco 3|723",
          "Bloco 3|823",
          "Bloco 3|923",
          "Bloco 3|1023",
          "Bloco 3|1123",
          "Bloco 3|1223",
          "Bloco 3|324",
          "Bloco 3|424",
          "Bloco 3|524",
          "Bloco 3|624",
          "Bloco 3|724",
          "Bloco 3|824",
          "Bloco 3|924",
          "Bloco 3|1024",
          "Bloco 3|1124",
          "Bloco 3|1224",
          "Bloco 3|1324",
          "Bloco 4|313",
          "Bloco 4|413",
          "Bloco 4|513",
          "Bloco 4|613",
          "Bloco 4|713",
          "Bloco 4|813",
          "Bloco 4|913",
          "Bloco 4|1013",
          "Bloco 4|1113",
          "Bloco 4|1213",
          "Bloco 4|1313",
          "Bloco 4|214",
          "Bloco 4|314",
          "Bloco 4|414",
          "Bloco 4|514",
          "Bloco 4|614",
          "Bloco 4|714",
          "Bloco 4|814",
          "Bloco 4|914",
          "Bloco 4|1014",
          "Bloco 4|1114",
          "Bloco 4|1214",
          "Bloco 4|223",
          "Bloco 4|323",
          "Bloco 4|423",
          "Bloco 4|523",
          "Bloco 4|623",
          "Bloco 4|723",
          "Bloco 4|823",
          "Bloco 4|923",
          "Bloco 4|1023",
          "Bloco 4|1123",
          "Bloco 4|1223",
          "Bloco 4|324",
          "Bloco 4|424",
          "Bloco 4|524",
          "Bloco 4|624",
          "Bloco 4|724",
          "Bloco 4|824",
          "Bloco 4|924",
          "Bloco 4|1024",
          "Bloco 4|1124",
          "Bloco 4|1224",
          "Bloco 4|1324"
        ]
      },
      {
        "src": "img/e/arte-design/planta-21.webp",
        "tipo": "Double suítes",
        "unid": [
          "Bloco 1|306",
          "Bloco 1|406",
          "Bloco 1|506",
          "Bloco 1|606",
          "Bloco 1|706",
          "Bloco 1|806",
          "Bloco 1|906",
          "Bloco 1|1006",
          "Bloco 1|1106",
          "Bloco 1|307",
          "Bloco 1|407",
          "Bloco 1|507",
          "Bloco 1|607",
          "Bloco 1|707",
          "Bloco 1|807",
          "Bloco 1|907",
          "Bloco 1|1007",
          "Bloco 1|1107",
          "Bloco 1|1207",
          "Bloco 1|1307",
          "Bloco 1|329",
          "Bloco 1|429",
          "Bloco 1|529",
          "Bloco 1|629",
          "Bloco 1|729",
          "Bloco 1|829",
          "Bloco 1|929",
          "Bloco 1|1029",
          "Bloco 1|1129",
          "Bloco 1|1229",
          "Bloco 1|330",
          "Bloco 1|430",
          "Bloco 1|530",
          "Bloco 1|630",
          "Bloco 1|730",
          "Bloco 1|830",
          "Bloco 1|930",
          "Bloco 1|1030",
          "Bloco 1|1130",
          "Bloco 1|1230",
          "Bloco 2|306",
          "Bloco 2|406",
          "Bloco 2|506",
          "Bloco 2|606",
          "Bloco 2|706",
          "Bloco 2|806",
          "Bloco 2|906",
          "Bloco 2|1006",
          "Bloco 2|1106",
          "Bloco 2|307",
          "Bloco 2|407",
          "Bloco 2|507",
          "Bloco 2|607",
          "Bloco 2|707",
          "Bloco 2|807",
          "Bloco 2|907",
          "Bloco 2|1007",
          "Bloco 2|1107",
          "Bloco 2|1207",
          "Bloco 2|1307",
          "Bloco 2|329",
          "Bloco 2|429",
          "Bloco 2|529",
          "Bloco 2|629",
          "Bloco 2|729",
          "Bloco 2|829",
          "Bloco 2|929",
          "Bloco 2|1029",
          "Bloco 2|1129",
          "Bloco 2|1229",
          "Bloco 2|330",
          "Bloco 2|430",
          "Bloco 2|530",
          "Bloco 2|630",
          "Bloco 2|730",
          "Bloco 2|830",
          "Bloco 2|930",
          "Bloco 2|1030",
          "Bloco 2|1130",
          "Bloco 2|1230",
          "Bloco 3|306",
          "Bloco 3|406",
          "Bloco 3|506",
          "Bloco 3|606",
          "Bloco 3|706",
          "Bloco 3|806",
          "Bloco 3|906",
          "Bloco 3|1006",
          "Bloco 3|1106",
          "Bloco 3|307",
          "Bloco 3|407",
          "Bloco 3|507",
          "Bloco 3|607",
          "Bloco 3|707",
          "Bloco 3|807",
          "Bloco 3|907",
          "Bloco 3|1007",
          "Bloco 3|1107",
          "Bloco 3|1207",
          "Bloco 3|1307",
          "Bloco 3|329",
          "Bloco 3|429",
          "Bloco 3|529",
          "Bloco 3|629",
          "Bloco 3|729",
          "Bloco 3|829",
          "Bloco 3|929",
          "Bloco 3|1029",
          "Bloco 3|1129",
          "Bloco 3|1229",
          "Bloco 3|330",
          "Bloco 3|430",
          "Bloco 3|530",
          "Bloco 3|630",
          "Bloco 3|730",
          "Bloco 3|830",
          "Bloco 3|930",
          "Bloco 3|1030",
          "Bloco 3|1130",
          "Bloco 3|1230",
          "Bloco 4|306",
          "Bloco 4|406",
          "Bloco 4|506",
          "Bloco 4|606",
          "Bloco 4|706",
          "Bloco 4|806",
          "Bloco 4|906",
          "Bloco 4|1006",
          "Bloco 4|1106",
          "Bloco 4|307",
          "Bloco 4|407",
          "Bloco 4|507",
          "Bloco 4|607",
          "Bloco 4|707",
          "Bloco 4|807",
          "Bloco 4|907",
          "Bloco 4|1007",
          "Bloco 4|1107",
          "Bloco 4|1207",
          "Bloco 4|1307",
          "Bloco 4|329",
          "Bloco 4|429",
          "Bloco 4|529",
          "Bloco 4|629",
          "Bloco 4|729",
          "Bloco 4|829",
          "Bloco 4|929",
          "Bloco 4|1029",
          "Bloco 4|1129",
          "Bloco 4|1229",
          "Bloco 4|330",
          "Bloco 4|430",
          "Bloco 4|530",
          "Bloco 4|630",
          "Bloco 4|730",
          "Bloco 4|830",
          "Bloco 4|930",
          "Bloco 4|1030",
          "Bloco 4|1130",
          "Bloco 4|1230"
        ]
      },
      {
        "src": "img/e/arte-design/planta-22.webp",
        "tipo": "Double suítes",
        "unid": [
          "Bloco 1|312",
          "Bloco 1|412",
          "Bloco 1|512",
          "Bloco 1|612",
          "Bloco 1|712",
          "Bloco 1|812",
          "Bloco 1|912",
          "Bloco 1|1012",
          "Bloco 1|1112",
          "Bloco 1|1212",
          "Bloco 1|1312",
          "Bloco 1|326",
          "Bloco 1|426",
          "Bloco 1|526",
          "Bloco 1|626",
          "Bloco 1|726",
          "Bloco 1|826",
          "Bloco 1|926",
          "Bloco 1|1026",
          "Bloco 1|1126",
          "Bloco 1|1226",
          "Bloco 1|1326",
          "Bloco 2|312",
          "Bloco 2|412",
          "Bloco 2|512",
          "Bloco 2|612",
          "Bloco 2|712",
          "Bloco 2|812",
          "Bloco 2|912",
          "Bloco 2|1012",
          "Bloco 2|1112",
          "Bloco 2|1212",
          "Bloco 2|1312",
          "Bloco 2|326",
          "Bloco 2|426",
          "Bloco 2|526",
          "Bloco 2|626",
          "Bloco 2|726",
          "Bloco 2|826",
          "Bloco 2|926",
          "Bloco 2|1026",
          "Bloco 2|1126",
          "Bloco 2|1226",
          "Bloco 2|1326",
          "Bloco 3|312",
          "Bloco 3|412",
          "Bloco 3|512",
          "Bloco 3|612",
          "Bloco 3|712",
          "Bloco 3|812",
          "Bloco 3|912",
          "Bloco 3|1012",
          "Bloco 3|1112",
          "Bloco 3|1212",
          "Bloco 3|1312",
          "Bloco 3|326",
          "Bloco 3|426",
          "Bloco 3|526",
          "Bloco 3|626",
          "Bloco 3|726",
          "Bloco 3|826",
          "Bloco 3|926",
          "Bloco 3|1026",
          "Bloco 3|1126",
          "Bloco 3|1226",
          "Bloco 3|1326",
          "Bloco 4|312",
          "Bloco 4|412",
          "Bloco 4|512",
          "Bloco 4|612",
          "Bloco 4|712",
          "Bloco 4|812",
          "Bloco 4|912",
          "Bloco 4|1012",
          "Bloco 4|1112",
          "Bloco 4|1212",
          "Bloco 4|1312",
          "Bloco 4|326",
          "Bloco 4|426",
          "Bloco 4|526",
          "Bloco 4|626",
          "Bloco 4|726",
          "Bloco 4|826",
          "Bloco 4|926",
          "Bloco 4|1026",
          "Bloco 4|1126",
          "Bloco 4|1226",
          "Bloco 4|1326"
        ]
      },
      {
        "src": "img/e/arte-design/planta-23.webp",
        "tipo": "Double suítes",
        "unid": [
          "Bloco 1|217",
          "Bloco 1|317",
          "Bloco 1|417",
          "Bloco 1|817",
          "Bloco 1|917",
          "Bloco 1|1017",
          "Bloco 1|1117",
          "Bloco 1|1217",
          "Bloco 1|1317",
          "Bloco 1|319",
          "Bloco 1|419",
          "Bloco 1|519",
          "Bloco 1|619",
          "Bloco 1|719",
          "Bloco 1|819",
          "Bloco 1|919",
          "Bloco 1|1019",
          "Bloco 1|1119",
          "Bloco 2|217",
          "Bloco 2|317",
          "Bloco 2|417",
          "Bloco 2|817",
          "Bloco 2|917",
          "Bloco 2|1017",
          "Bloco 2|1117",
          "Bloco 2|1217",
          "Bloco 2|1317",
          "Bloco 2|319",
          "Bloco 2|419",
          "Bloco 2|519",
          "Bloco 2|619",
          "Bloco 2|719",
          "Bloco 2|819",
          "Bloco 2|919",
          "Bloco 2|1019",
          "Bloco 2|1119",
          "Bloco 3|217",
          "Bloco 3|317",
          "Bloco 3|417",
          "Bloco 3|817",
          "Bloco 3|917",
          "Bloco 3|1017",
          "Bloco 3|1117",
          "Bloco 3|1217",
          "Bloco 3|1317",
          "Bloco 3|319",
          "Bloco 3|419",
          "Bloco 3|519",
          "Bloco 3|619",
          "Bloco 3|719",
          "Bloco 3|819",
          "Bloco 3|919",
          "Bloco 3|1019",
          "Bloco 3|1119",
          "Bloco 4|217",
          "Bloco 4|317",
          "Bloco 4|417",
          "Bloco 4|817",
          "Bloco 4|917",
          "Bloco 4|1017",
          "Bloco 4|1117",
          "Bloco 4|1217",
          "Bloco 4|1317",
          "Bloco 4|319",
          "Bloco 4|419",
          "Bloco 4|519",
          "Bloco 4|619",
          "Bloco 4|719",
          "Bloco 4|819",
          "Bloco 4|919",
          "Bloco 4|1019",
          "Bloco 4|1119"
        ]
      },
      {
        "src": "img/e/arte-design/planta-24.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1314",
          "Bloco 1|1323",
          "Bloco 2|1314",
          "Bloco 2|1323",
          "Bloco 3|1314",
          "Bloco 3|1323",
          "Bloco 4|1314",
          "Bloco 4|1323"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-25.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1315",
          "Bloco 1|1316",
          "Bloco 1|1321",
          "Bloco 1|1322",
          "Bloco 1|1328",
          "Bloco 1|1331",
          "Bloco 2|1315",
          "Bloco 2|1316",
          "Bloco 2|1321",
          "Bloco 2|1322",
          "Bloco 2|1328",
          "Bloco 2|1331",
          "Bloco 3|1315",
          "Bloco 3|1316",
          "Bloco 3|1321",
          "Bloco 3|1322",
          "Bloco 3|1328",
          "Bloco 3|1331",
          "Bloco 4|1315",
          "Bloco 4|1316",
          "Bloco 4|1321",
          "Bloco 4|1322",
          "Bloco 4|1328",
          "Bloco 4|1331"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-26.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1318",
          "Bloco 2|1318",
          "Bloco 3|1318",
          "Bloco 4|1318"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-27.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1320",
          "Bloco 2|1320",
          "Bloco 3|1320",
          "Bloco 4|1320"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-28.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1329",
          "Bloco 1|1330",
          "Bloco 2|1329",
          "Bloco 2|1330",
          "Bloco 3|1329",
          "Bloco 3|1330",
          "Bloco 4|1329",
          "Bloco 4|1330"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-29.webp",
        "tipo": "Cobertura duplex (1º e 2º pavimentos)",
        "unid": [
          "Bloco 1|1332",
          "Bloco 2|1332",
          "Bloco 3|1332",
          "Bloco 4|1332"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "src": "img/e/arte-design/planta-30.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|101",
          "Bloco 2|107"
        ],
        "rot": "Lojas 101 e 107 · térreo"
      },
      {
        "src": "img/e/arte-design/planta-31.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|101",
          "Bloco 2|107"
        ],
        "rot": "Lojas 101 e 107 · jirau"
      },
      {
        "src": "img/e/arte-design/planta-32.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|102",
          "Bloco 2|106"
        ],
        "rot": "Lojas 102 e 106 · térreo"
      },
      {
        "src": "img/e/arte-design/planta-33.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|102",
          "Bloco 2|106"
        ],
        "rot": "Lojas 102 e 106 · jirau"
      },
      {
        "src": "img/e/arte-design/planta-34.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|103"
        ],
        "rot": "Loja 103 · térreo"
      },
      {
        "src": "img/e/arte-design/planta-35.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|103"
        ],
        "rot": "Loja 103 · jirau"
      },
      {
        "src": "img/e/arte-design/planta-36.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|104",
          "Bloco 2|105"
        ],
        "rot": "Lojas 104 e 105 · térreo"
      },
      {
        "src": "img/e/arte-design/planta-37.webp",
        "tipo": "Lojas",
        "unid": [
          "Bloco 2|104",
          "Bloco 2|105"
        ],
        "rot": "Lojas 104 e 105 · jirau"
      },
      {
        "src": "img/e/arte-design/planta-38.webp",
        "tipo": "Térreo e jirau",
        "grupo": "Áreas comuns"
      },
      {
        "src": "img/e/arte-design/planta-39.webp",
        "tipo": "PUC e rooftop",
        "grupo": "Áreas comuns"
      }
    ],
    "galeria": [
      {
        "src": "img/e/arte-design/00.webp",
        "legenda": "Fachada do Arte Design",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-design/01.webp",
        "legenda": "Varandas de contemplação com vegetação",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-design/02.webp",
        "legenda": "Arquitetura inspirada no amanhã",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-design/03.webp",
        "legenda": "Pórtico do Cidade Arte",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-design/04.webp",
        "legenda": "Comércio no térreo",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-design/05.webp",
        "legenda": "Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-design/06.webp",
        "legenda": "Ruas arborizadas do bairro",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-design/07.webp",
        "legenda": "Lazer do Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-design/08.webp",
        "legenda": "Piscina com borda infinita no rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/09.webp",
        "legenda": "Sky lounge",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/10.webp",
        "legenda": "Restaurante exclusivo",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/11.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/12.webp",
        "legenda": "Salão de festas",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/13.webp",
        "legenda": "Spa com hidromassagem e sauna",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/14.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/15.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/16.webp",
        "legenda": "Pet place",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/17.webp",
        "legenda": "Playground inclusivo do bairro",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/18.webp",
        "legenda": "Quadra de tênis de saibro do bairro",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-design/19.webp",
        "legenda": "Lobby",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-design/20.webp",
        "legenda": "Varanda com vista",
        "cat": "vista"
      }
    ],
    "destaques": [
      "Rooftop com borda infinita",
      "Vista para a Pedra da Gávea",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "studio",
        "nome": "Studio",
        "area": "34 a 39 m²",
        "preco": 385245
      },
      {
        "tipo": "2q",
        "nome": "Double suítes",
        "area": "41 a 50 m²",
        "preco": 455510
      },
      {
        "tipo": "casa",
        "nome": "Townhouses",
        "area": "74 a 135 m²",
        "preco": 666676
      },
      {
        "tipo": "garden",
        "nome": "Up garden double suítes",
        "area": "61 a 82 m²",
        "preco": 572160,
        "tipos": [
          "2q"
        ],
        "grupo": "Up gardens"
      },
      {
        "tipo": "garden",
        "nome": "Up garden",
        "area": "47 m²",
        "preco": 466790,
        "grupo": "Up gardens"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex",
        "area": "68 m²",
        "preco": 583725
      },
      {
        "tipo": "loja",
        "nome": "Lojas",
        "area": "80 m²",
        "preco": 930740
      }
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "108",
        "tipologia": "Townhouse",
        "area": "95,92 m²",
        "preco": 705361
      },
      {
        "edificio": "Bloco 1",
        "unidade": "109",
        "tipologia": "Townhouse",
        "area": "104,21 m²",
        "preco": 804769
      },
      {
        "edificio": "Bloco 1",
        "unidade": "110",
        "tipologia": "Townhouse",
        "area": "73,98 m²",
        "preco": 677429
      },
      {
        "edificio": "Bloco 1",
        "unidade": "111",
        "tipologia": "Townhouse",
        "area": "73,98 m²",
        "preco": 677429
      },
      {
        "edificio": "Bloco 1",
        "unidade": "112",
        "tipologia": "Townhouse",
        "area": "134,90 m²",
        "preco": 1209996
      },
      {
        "edificio": "Bloco 1",
        "unidade": "201",
        "tipologia": "Studio",
        "area": "37,46 m²",
        "preco": 420390
      },
      {
        "edificio": "Bloco 1",
        "unidade": "226",
        "tipologia": "Up garden double suítes",
        "area": "61,17 m²",
        "preco": 572160
      },
      {
        "edificio": "Bloco 1",
        "unidade": "230",
        "tipologia": "Up garden double suítes",
        "area": "81,74 m²",
        "preco": 653950
      },
      {
        "edificio": "Bloco 1",
        "unidade": "307",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 500270
      },
      {
        "edificio": "Bloco 1",
        "unidade": "430",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 507470
      },
      {
        "edificio": "Bloco 1",
        "unidade": "809",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 413680
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1007",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 513630
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1301",
        "tipologia": "Studio",
        "area": "37,46 m²",
        "preco": 404270
      },
      {
        "edificio": "Bloco 2",
        "unidade": "105",
        "tipologia": "Loja",
        "area": "80,30 m²",
        "preco": 930740
      },
      {
        "edificio": "Bloco 2",
        "unidade": "208",
        "tipologia": "Up garden",
        "area": "47,23 m²",
        "preco": 466790
      },
      {
        "edificio": "Bloco 2",
        "unidade": "529",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 513260
      },
      {
        "edificio": "Bloco 2",
        "unidade": "829",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 515170
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1124",
        "tipologia": "Studio",
        "area": "38,61 m²",
        "preco": 434770
      },
      {
        "edificio": "Bloco 3",
        "unidade": "102",
        "tipologia": "Townhouse",
        "area": "75,81 m²",
        "preco": 693443
      },
      {
        "edificio": "Bloco 3",
        "unidade": "104",
        "tipologia": "Townhouse",
        "area": "103,85 m²",
        "preco": 809762
      },
      {
        "edificio": "Bloco 3",
        "unidade": "108",
        "tipologia": "Townhouse",
        "area": "75,81 m²",
        "preco": 693443
      },
      {
        "edificio": "Bloco 3",
        "unidade": "111",
        "tipologia": "Townhouse",
        "area": "73,98 m²",
        "preco": 670744
      },
      {
        "edificio": "Bloco 3",
        "unidade": "112",
        "tipologia": "Townhouse",
        "area": "73,98 m²",
        "preco": 670744
      },
      {
        "edificio": "Bloco 3",
        "unidade": "602",
        "tipologia": "Studio",
        "area": "37,46 m²",
        "preco": 423050
      },
      {
        "edificio": "Bloco 3",
        "unidade": "712",
        "tipologia": "Double suítes",
        "area": "50,14 m²",
        "preco": 533100
      },
      {
        "edificio": "Bloco 3",
        "unidade": "920",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 407300
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1001",
        "tipologia": "Studio",
        "area": "37,46 m²",
        "preco": 385245
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1205",
        "tipologia": "Studio",
        "area": "34,20 m²",
        "preco": 417600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1301",
        "tipologia": "Studio",
        "area": "37,46 m²",
        "preco": 430990
      },
      {
        "edificio": "Bloco 4",
        "unidade": "102",
        "tipologia": "Townhouse",
        "area": "75,81 m²",
        "preco": 693443
      },
      {
        "edificio": "Bloco 4",
        "unidade": "112",
        "tipologia": "Townhouse",
        "area": "73,98 m²",
        "preco": 666676
      },
      {
        "edificio": "Bloco 4",
        "unidade": "113",
        "tipologia": "Townhouse",
        "area": "134,90 m²",
        "preco": 1199300
      },
      {
        "edificio": "Bloco 4",
        "unidade": "205",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 385550
      },
      {
        "edificio": "Bloco 4",
        "unidade": "630",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 455510
      },
      {
        "edificio": "Bloco 4",
        "unidade": "722",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 404120
      },
      {
        "edificio": "Bloco 4",
        "unidade": "809",
        "tipologia": "Studio",
        "area": "33,61 m²",
        "preco": 413330
      },
      {
        "edificio": "Bloco 4",
        "unidade": "907",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 495664
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1129",
        "tipologia": "Double suítes",
        "area": "41,29 m²",
        "preco": 498895
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1305",
        "tipologia": "Studio",
        "area": "34,20 m²",
        "preco": 437550
      },
      {
        "edificio": "Bloco 4",
        "unidade": "1316",
        "tipologia": "Cobertura duplex",
        "area": "67,85 m²",
        "preco": 583725
      }
    ],
    "lazer": [
      "Lobby",
      "Piscina com borda infinita no rooftop",
      "Solarium",
      "Deck molhado",
      "Sky lounge",
      "Sky bar",
      "Churrasqueira",
      "Bar e restaurante*",
      "Sauna e spa com repouso",
      "Academia",
      "Espaço funcional",
      "Coworking",
      "Salão de festas gourmet",
      "Salão de festas",
      "Espaço externo do salão de festas",
      "Brinquedoteca",
      "Playground infantil",
      "Pet place",
      "Pet care",
      "Lavanderia compartilhada*",
      "Espaço take it*",
      "Espaço ferramentas",
      "Salão de beleza*",
      "Guarda-entregas",
      "Bicicletário"
    ],
    "proximidades": [
      "Parque Olímpico e Farmasi Arena",
      "Riocentro",
      "Shopping Metropolitano",
      "Barra Shopping",
      "Hospital Perinatal Barra",
      "Aeroporto de Jacarepaguá",
      "Praia da Barra"
    ],
    "soDisp": true
  },
  {
    "slug": "murano",
    "status": "obras",
    "entrega": "Julho de 2027",
    "nome": "Murano",
    "assinatura": "Residencial",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica · Parque Frans Krajcberg",
    "endereco": "Av. Salvador Allende – Barra Olímpica, Rio de Janeiro",
    "cor": "#3E5560",
    "tema": {
      "escuro": "#1B262C",
      "acento": "#C9DCE3"
    },
    "chamada": "2 e 3 quartos com suíte, de 54 a 119 m², com varanda com fechamento de vidro e rooftop com piscina de borda infinita, ao lado do Parque Frans Krajcberg.",
    "descricao": "Três blocos da Calper na Barra Olímpica, ao lado do Parque Frans Krajcberg, com mais de 72 mil m², lagos e ciclovia. Apartamentos de 2 e 3 quartos com suíte e varanda entregue com fechamento de vidro, todos com vaga. Rooftop com piscina de borda infinita e deck molhado, piscina infantil, bar da piscina, sauna, churrasqueira e salão de festas gourmet, e no térreo academia, coworking, salão de jogos, quadra recreativa, brinquedoteca, play kids, pet place e minimercado. Projeto de Casé Lima, com obra por Gestão Compartilhada (preço de custo).",
    "pitch": {
      "titulo": "A excelência em evolução.",
      "desejos": [
        {
          "t": "Ao lado do Parque Frans Krajcberg",
          "d": "Mais de 72 mil m² de lazer com lagos, ciclovia e paisagismo, na porta de casa."
        },
        {
          "t": "Rooftop com borda infinita",
          "d": "Piscina com deck molhado, bar da piscina, sauna e churrasqueira com vista para a Barra Olímpica."
        },
        {
          "t": "Facilities completas",
          "d": "Coworking, minimercado, lavanderia compartilhada, ônibus privativo até o metrô Jardim Oceânico e carrinho de golfe."
        }
      ],
      "escassez": "A disponibilidade nos três blocos é limitada.",
      "urgencia": "Tabela de dezembro de 2026, direto com a construtora. Bloco 1: 10% de sinal, 32,5% em 6 mensais, 32,5% em intermediária em março de 2027 e 25% em julho de 2027. Bloco 3: 75% de sinal e 25% em parcela única.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Na Barra Olímpica, com acesso pela Av. Salvador Allende e pela Estrada dos Bandeirantes, perto do Parque Olímpico, do Riocentro, do Shopping Metropolitano, da Transolímpica e da Linha Amarela."
    },
    "capa": "img/e/murano/capa.webp",
    "localFoto": "img/e/murano/local.webp",
    "plantas": [
      {
        "src": "img/e/murano/planta-0.webp",
        "tipo": "Planta-tipo das colunas 1 e 2"
      },
      {
        "src": "img/e/murano/planta-1.webp",
        "tipo": "Planta-tipo das colunas 3 e 4"
      },
      {
        "src": "img/e/murano/planta-2.webp",
        "tipo": "Planta-tipo da coluna 5"
      },
      {
        "src": "img/e/murano/planta-3.webp",
        "tipo": "Planta-tipo das colunas 6 e 7"
      },
      {
        "src": "img/e/murano/planta-4.webp",
        "tipo": "Planta-tipo da coluna 8"
      },
      {
        "src": "img/e/murano/planta-5.webp",
        "tipo": "Planta-tipo das colunas 9 e 10"
      },
      {
        "src": "img/e/murano/planta-6.webp",
        "tipo": "Masterplan do térreo"
      },
      {
        "src": "img/e/murano/planta-7.webp",
        "tipo": "Masterplan do rooftop"
      }
    ],
    "galeria": [
      {
        "src": "img/e/murano/00.webp",
        "legenda": "Fachada do Murano",
        "cat": "fachada"
      },
      {
        "src": "img/e/murano/01.webp",
        "legenda": "Edifícios ao anoitecer",
        "cat": "fachada"
      },
      {
        "src": "img/e/murano/02.webp",
        "legenda": "Fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/murano/03.webp",
        "legenda": "Controle de acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/murano/04.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/murano/05.webp",
        "legenda": "Parque Frans Krajcberg, ao lado",
        "cat": "vista"
      },
      {
        "src": "img/e/murano/06.webp",
        "legenda": "Piscina com borda infinita no rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/07.webp",
        "legenda": "Rooftop à noite",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/08.webp",
        "legenda": "Espaço take it",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/09.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/10.webp",
        "legenda": "Salão de festas gourmet com lounge externo",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/11.webp",
        "legenda": "Salão de festas gourmet e coworking no térreo",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/12.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/13.webp",
        "legenda": "Quadra recreativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/14.webp",
        "legenda": "Salão de jogos",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/15.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/16.webp",
        "legenda": "Play kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/17.webp",
        "legenda": "Pet place",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/18.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/19.webp",
        "legenda": "Ônibus privativo até o metrô Jardim Oceânico",
        "cat": "lazer"
      },
      {
        "src": "img/e/murano/20.webp",
        "legenda": "Espaço ferramentas compartilhadas",
        "cat": "lazer"
      }
    ],
    "destaques": [
      "Ao lado do Parque Frans Krajcberg",
      "Rooftop com borda infinita",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos com suíte",
        "area": "54 a 56 m²",
        "preco": 429760
      },
      {
        "tipo": "3q",
        "nome": "3 quartos com suíte",
        "area": "61 a 119 m²",
        "preco": 471725
      }
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "407",
        "tipologia": "3 quartos",
        "area": "66,15 m²",
        "preco": 555038
      },
      {
        "edificio": "Bloco 1",
        "unidade": "502",
        "tipologia": "3 quartos",
        "area": "60,75 m²",
        "preco": 526695
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1607",
        "tipologia": "3 quartos",
        "area": "66,15 m²",
        "preco": 631349
      },
      {
        "edificio": "Bloco 2",
        "unidade": "210",
        "tipologia": "2 quartos",
        "area": "55,83 m²",
        "preco": 457830
      },
      {
        "edificio": "Bloco 2",
        "unidade": "708",
        "tipologia": "2 quartos",
        "area": "53,58 m²",
        "preco": 429760
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1003",
        "tipologia": "2 quartos",
        "area": "55,65 m²",
        "preco": 440975
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1110",
        "tipologia": "2 quartos",
        "area": "55,83 m²",
        "preco": 568305
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1302",
        "tipologia": "3 quartos",
        "area": "60,75 m²",
        "preco": 592086
      },
      {
        "edificio": "Bloco 3",
        "unidade": "106",
        "tipologia": "3 quartos",
        "area": "66,30 m²",
        "preco": 471725
      },
      {
        "edificio": "Bloco 3",
        "unidade": "201",
        "tipologia": "3 quartos",
        "area": "60,75 m²",
        "preco": 518722
      },
      {
        "edificio": "Bloco 3",
        "unidade": "507",
        "tipologia": "3 quartos",
        "area": "66,15 m²",
        "preco": 538980
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1102",
        "tipologia": "3 quartos",
        "area": "60,75 m²",
        "preco": 566556
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1202",
        "tipologia": "3 quartos",
        "area": "60,75 m²",
        "preco": 589579
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1701",
        "tipologia": "3 quartos",
        "area": "119,22 m²",
        "preco": 812060
      }
    ],
    "lazer": [
      "Piscina com borda infinita no rooftop",
      "Deck molhado",
      "Piscina infantil",
      "Bar da piscina*",
      "Sauna a vapor e espaço relax",
      "Churrasqueira",
      "Churrasqueira com forno de pizza",
      "Salão de festas gourmet com lounge externo",
      "Academia",
      "Coworking",
      "Salão de jogos",
      "Quadra recreativa",
      "Brinquedoteca",
      "Play kids",
      "Pet place",
      "Área de convivência",
      "Minimercado*",
      "Lavanderia compartilhada*",
      "Espaço take it",
      "Espaço ferramentas compartilhadas",
      "Guarda-entregas",
      "Bicicletário com tomadas para recarga",
      "Vagas com tomadas para carros elétricos",
      "Ônibus privativo até o metrô Jardim Oceânico",
      "Carrinho de golfe para locomoção"
    ],
    "proximidades": [
      "Parque Frans Krajcberg – ao lado",
      "Parque Olímpico e Farmasi Arena",
      "Riocentro",
      "Shopping Metropolitano",
      "Transolímpica e Linha Amarela",
      "Praia da Barra"
    ]
  },
  {
    "slug": "etehe",
    "status": null,
    "entrega": null,
    "nome": "Etehe",
    "assinatura": "Residencial",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica",
    "endereco": "Via Projetada 5 do PA 12.604 – Barra Olímpica, Rio de Janeiro",
    "cor": "#4A5A63",
    "tema": {
      "escuro": "#1E262B",
      "acento": "#D3DEE3"
    },
    "chamada": "Última unidade: 3 quartos com suíte de 65 m², com varanda com fechamento de vidro e rooftop com piscina de borda infinita.",
    "descricao": "Três edifícios da Calper (Heto, Isã e Oby) na Barra Olímpica, com apartamentos e coberturas duplex de 2 e 3 quartos com suíte e varanda entregue com fechamento de vidro, todos com vaga. Rooftop com piscina de borda infinita e deck molhado, piscina infantil, bar da piscina, sauna, churrasqueira e salão de festas gourmet, e no térreo academia, coworking, quadra recreativa, brinquedoteca, play kids, pet place e minimercado. Obra por Gestão Compartilhada (preço de custo).",
    "pitch": {
      "titulo": "Um novo olhar. Encontre o seu horizonte.",
      "desejos": [
        {
          "t": "Rooftop com borda infinita",
          "d": "Piscina com deck molhado e vista para a lagoa e as montanhas da Barra Olímpica."
        },
        {
          "t": "Varanda com fechamento de vidro",
          "d": "Todas as unidades com suíte, varanda entregue com vidro e vaga."
        },
        {
          "t": "Facilities completas",
          "d": "Coworking, minimercado, lavanderia compartilhada e ônibus privativo até o metrô Jardim Oceânico."
        }
      ],
      "escassez": "Resta 1 unidade na tabela de dezembro de 2026: o apartamento 1207 do edifício Heto.",
      "urgencia": "Tabela de dezembro de 2026, com reajuste mensal pelo INCC. Consulte a condição de pagamento.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Na Barra Olímpica, perto do Parque Olímpico, do Riocentro, do Shopping Metropolitano, de escolas como Marista e QI e dos hospitais Sarah e Barra D'Or."
    },
    "capa": "img/e/etehe/capa.webp",
    "localFoto": "img/e/etehe/local.webp",
    "plantas": [
      {
        "src": "img/e/etehe/planta-0.webp",
        "tipo": "Planta-tipo das colunas 6 e 7 (unidade 1207)"
      },
      {
        "src": "img/e/etehe/planta-1.webp",
        "tipo": "Masterplan do térreo"
      },
      {
        "src": "img/e/etehe/planta-2.webp",
        "tipo": "Masterplan do rooftop dos edifícios Heto e Isã"
      }
    ],
    "galeria": [
      {
        "src": "img/e/etehe/00.webp",
        "legenda": "Fachada do Etehe",
        "cat": "fachada"
      },
      {
        "src": "img/e/etehe/01.webp",
        "legenda": "Edifício com varandas de vidro",
        "cat": "fachada"
      },
      {
        "src": "img/e/etehe/02.webp",
        "legenda": "Pórtico",
        "cat": "fachada"
      },
      {
        "src": "img/e/etehe/03.webp",
        "legenda": "Lobby",
        "cat": "fachada"
      },
      {
        "src": "img/e/etehe/04.webp",
        "legenda": "Piscina com borda infinita no rooftop",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/05.webp",
        "legenda": "Salão de festas gourmet com lounge externo",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/06.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/07.webp",
        "legenda": "Salão de festas gourmet do térreo",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/08.webp",
        "legenda": "Play kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/09.webp",
        "legenda": "Quadra recreativa",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/10.webp",
        "legenda": "Pet place",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/11.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/12.webp",
        "legenda": "Brinquedoteca",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/13.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/14.webp",
        "legenda": "Ônibus privativo até o metrô Jardim Oceânico",
        "cat": "lazer"
      },
      {
        "src": "img/e/etehe/15.webp",
        "legenda": "Sala do apartamento decorado",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Última unidade",
      "Rooftop com borda infinita",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "3q",
        "nome": "3 quartos com suíte",
        "area": "65 m²",
        "preco": 659450
      }
    ],
    "disponiveis": [
      {
        "edificio": "Heto",
        "unidade": "1207",
        "tipologia": "3 quartos",
        "area": "64,88 m²",
        "preco": 659450
      }
    ],
    "lazer": [
      "Piscina com borda infinita no rooftop",
      "Deck molhado",
      "Piscina infantil",
      "Bar da piscina*",
      "Sauna a vapor",
      "Churrasqueira",
      "Churrasqueira com forno de pizza",
      "Salão de festas gourmet com lounge externo",
      "Academia",
      "Coworking",
      "Quadra recreativa",
      "Brinquedoteca",
      "Play kids",
      "Pet place",
      "Área de convivência",
      "Minimercado*",
      "Lavanderia compartilhada*",
      "Espaço ferramentas compartilhadas",
      "Guarda-entregas",
      "Bicicletário com tomadas para recarga",
      "Vagas com tomadas para carros elétricos",
      "Ônibus privativo até o metrô Jardim Oceânico"
    ],
    "proximidades": [
      "Parque Olímpico e Farmasi Arena",
      "Riocentro",
      "Shopping Metropolitano",
      "Colégio Marista e Colégio QI",
      "Hospital Sarah e Barra D'Or",
      "Transolímpica e Linha Amarela"
    ]
  },
  {
    "slug": "arte-botanica",
    "status": "obras",
    "entrega": "Maio de 2028",
    "nome": "Arte Botânica",
    "assinatura": "Cidade Arte",
    "incorporadora": "Calper",
    "bairro": "Barra Olímpica · Cidade Arte",
    "endereco": "Avenida Antônio Gallotti, 2.4 SE – Cidade Arte, Barra Olímpica, Rio de Janeiro",
    "cor": "#4E6B3A",
    "tema": {
      "escuro": "#1F2A17",
      "acento": "#D6E4B8"
    },
    "chamada": "2 e 3 quartos com suíte, townhouses de 2 e 4 quartos e coberturas duplex de 60 a 163 m², com parque aquático e mais de 8 mil m² de verde e lazer.",
    "descricao": "Quatro edifícios na 2ª quadra do Cidade Arte, o bairro planejado da Calper na Barra Olímpica, com jardineiras na fachada e o paisagismo da Mata Atlântica como protagonista. Apartamentos de 2 e 3 quartos com suíte e varanda, townhouses com pé-direito duplo e terraço, up gardens, coberturas duplex e lojas na esquina do projeto. Parque aquático com piscina com raia de 25 m, piscina infantil com toboágua, spa, academia, home cinema, espaço gamer e coworking. Obra pelo regime de Gestão Compartilhada da Calper (preço de custo).",
    "pitch": {
      "titulo": "A natureza da Mata Atlântica para dentro da sua vida.",
      "desejos": [
        {
          "t": "Parque aquático",
          "d": "Piscina adulto, raia de 25 m, deck molhado, biribol e piscina infantil com toboágua, com vista para a Pedra da Gávea."
        },
        {
          "t": "Fachada verde",
          "d": "Jardineiras em todos os andares, grandes vãos de vidro e mais de 8 mil m² de verde e lazer."
        },
        {
          "t": "Bairro planejado Cidade Arte",
          "d": "Segurança integrada, comércio em todas as quadras e transporte até o metrô Jardim Oceânico."
        }
      ],
      "escassez": "A disponibilidade nos quatro blocos é limitada.",
      "urgencia": "Tabela de dezembro de 2026, direto com a construtora: 10% de sinal, 35% em 17 mensais, 30% em 3 intermediárias e 25% em parcela única em maio de 2028, com reajuste pelo INCC.",
      "fomo": "Na Gestão Compartilhada da Calper, você paga o preço de custo da obra, sem juros e sem intermediários financeiros.",
      "local": "Na Avenida Antônio Gallotti, dentro do Cidade Arte, a 6 minutos do Parque Olímpico e do Centro Internacional Sarah, a 5 minutos da Av. Ayrton Senna e a 10 minutos da Transolímpica."
    },
    "capa": "img/e/arte-botanica/capa.webp",
    "localFoto": "img/e/arte-botanica/local.webp",
    "plantas": [
      {
        "src": "img/e/arte-botanica/planta-1.webp",
        "tipo": "Townhouse 104 · Bloco 1 · 2 quartos com espaço inteligente",
        "unid": [
          "Bloco 1|104"
        ],
        "grupo": "Townhouses",
        "rot": "104 · Bloco 1 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-2.webp",
        "tipo": "Townhouse 107 · Bloco 1 · 2 quartos com espaço inteligente",
        "unid": [
          "Bloco 1|107"
        ],
        "grupo": "Townhouses",
        "rot": "107 · Bloco 1 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-3.webp",
        "tipo": "Townhouse 102 · Bloco 2 · 4 quartos",
        "unid": [
          "Bloco 2|102"
        ],
        "grupo": "Townhouses",
        "rot": "102 · Bloco 2 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-4.webp",
        "tipo": "Townhouse 103 · Bloco 2 · 4 quartos",
        "unid": [
          "Bloco 2|103"
        ],
        "grupo": "Townhouses",
        "rot": "103 · Bloco 2 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-5.webp",
        "tipo": "Townhouse 104 · Bloco 2 · 4 quartos",
        "unid": [
          "Bloco 2|104"
        ],
        "grupo": "Townhouses",
        "rot": "104 · Bloco 2 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-6.webp",
        "tipo": "Townhouse 105 · Bloco 2 · 3 quartos",
        "unid": [
          "Bloco 2|105"
        ],
        "grupo": "Townhouses",
        "rot": "105 · Bloco 2 · 3 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-7.webp",
        "tipo": "Townhouse 106 · Bloco 2 · 4 quartos",
        "unid": [
          "Bloco 2|106"
        ],
        "grupo": "Townhouses",
        "rot": "106 · Bloco 2 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-8.webp",
        "tipo": "Townhouse 108 · Bloco 2 · 2 quartos",
        "unid": [
          "Bloco 2|108"
        ],
        "grupo": "Townhouses",
        "rot": "108 · Bloco 2 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-9.webp",
        "tipo": "Townhouse 102 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|102"
        ],
        "grupo": "Townhouses",
        "rot": "102 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-10.webp",
        "tipo": "Townhouse 103 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|103"
        ],
        "grupo": "Townhouses",
        "rot": "103 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-11.webp",
        "tipo": "Townhouse 104 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|104"
        ],
        "grupo": "Townhouses",
        "rot": "104 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-12.webp",
        "tipo": "Townhouse 105 · Bloco 3 · 6 quartos",
        "unid": [
          "Bloco 3|105"
        ],
        "grupo": "Townhouses",
        "rot": "105 · Bloco 3 · 6 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-13.webp",
        "tipo": "Townhouse 107 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|107"
        ],
        "grupo": "Townhouses",
        "rot": "107 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-14.webp",
        "tipo": "Townhouse 108 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|108"
        ],
        "grupo": "Townhouses",
        "rot": "108 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-15.webp",
        "tipo": "Townhouse 109 · Bloco 3 · 2 quartos",
        "unid": [
          "Bloco 3|109"
        ],
        "grupo": "Townhouses",
        "rot": "109 · Bloco 3 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-16.webp",
        "tipo": "Townhouse 110 · Bloco 3 · 2 quartos",
        "unid": [
          "Bloco 3|110"
        ],
        "grupo": "Townhouses",
        "rot": "110 · Bloco 3 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-17.webp",
        "tipo": "Townhouse 111 · Bloco 3 · 4 quartos",
        "unid": [
          "Bloco 3|111"
        ],
        "grupo": "Townhouses",
        "rot": "111 · Bloco 3 · 4 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-18.webp",
        "tipo": "Apartamento 3 quartos (Bloco 2: 301, 501 e 607 · Bloco 3: 301, 407, 508 e 807)",
        "unid": [
          "Bloco 2|301",
          "Bloco 2|501",
          "Bloco 2|607",
          "Bloco 3|301",
          "Bloco 3|407",
          "Bloco 3|508",
          "Bloco 3|807"
        ],
        "grupo": "Apartamentos",
        "rot": "3 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-19.webp",
        "tipo": "Apartamento 2 quartos (plantas das unidades 503 do Bloco 2 e 411 do Bloco 3)",
        "disp": "2 quartos",
        "grupo": "Apartamentos",
        "rot": "2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-20.webp",
        "tipo": "Cobertura duplex 1210 · Bloco 1 · 2 quartos",
        "unid": [
          "Bloco 1|1210"
        ],
        "grupo": "Coberturas duplex",
        "rot": "1210 · Bloco 1 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-21.webp",
        "tipo": "Cobertura duplex 1210 · Bloco 2 · 2 quartos",
        "unid": [
          "Bloco 2|1210"
        ],
        "grupo": "Coberturas duplex",
        "rot": "1210 · Bloco 2 · 2 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-22.webp",
        "tipo": "Cobertura duplex 1201 · Bloco 3 · 3 quartos",
        "unid": [
          "Bloco 3|1201"
        ],
        "grupo": "Coberturas duplex",
        "rot": "1201 · Bloco 3 · 3 quartos"
      },
      {
        "src": "img/e/arte-botanica/planta-23.webp",
        "tipo": "Loja C · Bloco 4",
        "unid": [
          "Bloco 4|C"
        ],
        "grupo": "Lojas",
        "rot": "Loja C"
      },
      {
        "src": "img/e/arte-botanica/planta-24.webp",
        "tipo": "Loja D · Bloco 4",
        "unid": [
          "Bloco 4|D"
        ],
        "grupo": "Lojas",
        "rot": "Loja D"
      },
      {
        "src": "img/e/arte-botanica/planta-25.webp",
        "tipo": "Loja E · Bloco 4",
        "unid": [
          "Bloco 4|E"
        ],
        "grupo": "Lojas",
        "rot": "Loja E"
      },
      {
        "src": "img/e/arte-botanica/planta-26.webp",
        "tipo": "Loja F · Bloco 4",
        "unid": [
          "Bloco 4|F"
        ],
        "grupo": "Lojas",
        "rot": "Loja F"
      },
      {
        "src": "img/e/arte-botanica/planta-0.webp",
        "tipo": "Masterplan do PUC e do térreo"
      }
    ],
    "galeria": [
      {
        "src": "img/e/arte-botanica/00.webp",
        "legenda": "Fachada do Arte Botânica",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-botanica/01.webp",
        "legenda": "Jardineiras na fachada",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-botanica/02.webp",
        "legenda": "Pórtico do Cidade Arte",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-botanica/03.webp",
        "legenda": "Comércio no térreo",
        "cat": "fachada"
      },
      {
        "src": "img/e/arte-botanica/04.webp",
        "legenda": "Alameda do Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-botanica/05.webp",
        "legenda": "Cidade Arte",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-botanica/06.webp",
        "legenda": "Vista da varanda para o parque aquático",
        "cat": "vista"
      },
      {
        "src": "img/e/arte-botanica/07.webp",
        "legenda": "Parque aquático",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/08.webp",
        "legenda": "Piscina infantil com toboágua",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/09.webp",
        "legenda": "Piscina com raia de 25 m",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/10.webp",
        "legenda": "Piscina adulto",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/11.webp",
        "legenda": "Quadra de areia e beach tennis",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/12.webp",
        "legenda": "Churrasqueira",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/13.webp",
        "legenda": "Play kids",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/14.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/15.webp",
        "legenda": "Spa com sauna e espaço massagem",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/16.webp",
        "legenda": "Salão de festas com lounge externo",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/17.webp",
        "legenda": "Espaço gamer",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/18.webp",
        "legenda": "Salão de jogos adulto",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/19.webp",
        "legenda": "Home cinema",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/20.webp",
        "legenda": "Coworking",
        "cat": "lazer"
      },
      {
        "src": "img/e/arte-botanica/21.webp",
        "legenda": "Townhouse com terraço",
        "cat": "apartamento"
      },
      {
        "src": "img/e/arte-botanica/22.webp",
        "legenda": "Terraço da cobertura duplex",
        "cat": "apartamento"
      }
    ],
    "destaques": [
      "Parque aquático com raia de 25 m",
      "Fachada com jardineiras",
      "Preço de custo (Gestão Compartilhada)",
      "Calper"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos com suíte",
        "area": "60 a 61 m²",
        "preco": 514920
      },
      {
        "tipo": "3q",
        "nome": "3 quartos com suíte",
        "area": "74 m²",
        "preco": 717260
      },
      {
        "tipo": "casa",
        "nome": "Townhouse 2 quartos",
        "area": "103 a 122 m²",
        "preco": 904953,
        "tipos": [
          "2q"
        ],
        "grupo": "Townhouses"
      },
      {
        "tipo": "casa",
        "nome": "Townhouse 2 quartos com subsolo",
        "area": "163 m²",
        "preco": 1508770,
        "tipos": [
          "2q"
        ],
        "grupo": "Townhouses"
      },
      {
        "tipo": "casa",
        "nome": "Townhouse 4 quartos com jirau",
        "area": "126 a 144 m²",
        "preco": 998296,
        "tipos": [
          "4q"
        ],
        "grupo": "Townhouses"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 2 quartos",
        "area": "120 m²",
        "preco": 1207660,
        "tipos": [
          "2q"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "tipo": "cobertura",
        "nome": "Cobertura duplex 3 quartos",
        "area": "145 m²",
        "preco": 1396790,
        "tipos": [
          "3q"
        ],
        "grupo": "Coberturas duplex"
      },
      {
        "tipo": "loja",
        "nome": "Lojas",
        "area": "76 a 98 m²",
        "preco": 870704
      }
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "107",
        "tipologia": "Townhouse 2 quartos com subsolo",
        "area": "163,06 m²",
        "preco": 1508770
      },
      {
        "edificio": "Bloco 1",
        "unidade": "1210",
        "tipologia": "Cobertura duplex 2 quartos",
        "area": "119,70 m²",
        "preco": 1252790
      },
      {
        "edificio": "Bloco 2",
        "unidade": "102",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "130,07 m²",
        "preco": 1043075
      },
      {
        "edificio": "Bloco 2",
        "unidade": "103",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "143,45 m²",
        "preco": 1143390
      },
      {
        "edificio": "Bloco 2",
        "unidade": "104",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "129,96 m²",
        "preco": 1042282
      },
      {
        "edificio": "Bloco 2",
        "unidade": "106",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "125,85 m²",
        "preco": 998296
      },
      {
        "edificio": "Bloco 2",
        "unidade": "108",
        "tipologia": "Townhouse 2 quartos",
        "area": "121,94 m²",
        "preco": 956215
      },
      {
        "edificio": "Bloco 2",
        "unidade": "301",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 868920
      },
      {
        "edificio": "Bloco 2",
        "unidade": "412",
        "tipologia": "2 quartos",
        "area": "59,76 m²",
        "preco": 549792
      },
      {
        "edificio": "Bloco 2",
        "unidade": "501",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 873340
      },
      {
        "edificio": "Bloco 2",
        "unidade": "607",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 867840
      },
      {
        "edificio": "Bloco 2",
        "unidade": "1210",
        "tipologia": "Cobertura duplex 2 quartos",
        "area": "119,70 m²",
        "preco": 1207660
      },
      {
        "edificio": "Bloco 3",
        "unidade": "102",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "130,40 m²",
        "preco": 1041121
      },
      {
        "edificio": "Bloco 3",
        "unidade": "103",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "143,67 m²",
        "preco": 1128511
      },
      {
        "edificio": "Bloco 3",
        "unidade": "104",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "130,13 m²",
        "preco": 1039310
      },
      {
        "edificio": "Bloco 3",
        "unidade": "107",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "137,65 m²",
        "preco": 1084633
      },
      {
        "edificio": "Bloco 3",
        "unidade": "108",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "136,96 m²",
        "preco": 1102378
      },
      {
        "edificio": "Bloco 3",
        "unidade": "109",
        "tipologia": "Townhouse 2 quartos",
        "area": "103,27 m²",
        "preco": 904953
      },
      {
        "edificio": "Bloco 3",
        "unidade": "110",
        "tipologia": "Townhouse 2 quartos",
        "area": "103,27 m²",
        "preco": 911819
      },
      {
        "edificio": "Bloco 3",
        "unidade": "111",
        "tipologia": "Townhouse 4 quartos com jirau",
        "area": "137,82 m²",
        "preco": 1100916
      },
      {
        "edificio": "Bloco 3",
        "unidade": "301",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 738840
      },
      {
        "edificio": "Bloco 3",
        "unidade": "405",
        "tipologia": "2 quartos",
        "area": "61,30 m²",
        "preco": 514920
      },
      {
        "edificio": "Bloco 3",
        "unidade": "407",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 717260
      },
      {
        "edificio": "Bloco 3",
        "unidade": "508",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 778820
      },
      {
        "edificio": "Bloco 3",
        "unidade": "807",
        "tipologia": "3 quartos",
        "area": "73,60 m²",
        "preco": 794895
      },
      {
        "edificio": "Bloco 3",
        "unidade": "1201",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "145,37 m²",
        "preco": 1396790
      },
      {
        "edificio": "Bloco 4",
        "unidade": "C",
        "tipologia": "Loja",
        "area": "97,90 m²",
        "preco": 1163990
      },
      {
        "edificio": "Bloco 4",
        "unidade": "D",
        "tipologia": "Loja",
        "area": "76,49 m²",
        "preco": 879429
      },
      {
        "edificio": "Bloco 4",
        "unidade": "E",
        "tipologia": "Loja",
        "area": "75,71 m²",
        "preco": 870704
      },
      {
        "edificio": "Bloco 4",
        "unidade": "F",
        "tipologia": "Loja",
        "area": "77,27 m²",
        "preco": 887142
      }
    ],
    "lazer": [
      "Piscina adulto",
      "Solarium",
      "Piscina com raia de 25 m",
      "Deck molhado",
      "Biribol",
      "Piscina infantil com toboágua",
      "Bar da piscina*",
      "Play teen",
      "Play kids",
      "Quadra de areia recreativa",
      "Quadra poliesportiva recreativa",
      "Churrasqueiras",
      "Lounge externo",
      "Pet place",
      "Pet care",
      "Coworking",
      "Academia",
      "Fitness externo",
      "Salão de festas com lounge externo",
      "Brinquedoteca",
      "Espaço redes sociais",
      "Salão de jogos adulto",
      "Home cinema",
      "Sala multiuso",
      "Espaço gamer",
      "Sauna",
      "Espaço massagem",
      "Spa com espaço repouso",
      "Lavanderia compartilhada*",
      "Espaço ferramentas compartilhadas",
      "Take it*",
      "Guarda-entregas"
    ],
    "proximidades": [
      "Parque Olímpico – 6 min",
      "Centro Internacional Sarah – 6 min",
      "Av. Ayrton Senna – 5 min",
      "Via Parque Shopping – 7 min",
      "Transolímpica – 10 min",
      "Riocentro e Farmasi Arena"
    ],
    "soDisp": true
  },
  {
    "slug": "niemeyer-360",
    "status": "pronto",
    "entrega": "Pronto para morar",
    "nome": "Niemeyer 360",
    "assinatura": "Residences",
    "incorporadora": "Capital 1 · Elvas",
    "bairro": "Barra da Tijuca · Centro da Barra",
    "endereco": "Avenida das Américas, 1685 – Barra da Tijuca, Rio de Janeiro",
    "chamada": "Studios de 40 m² com sacada e mobília inclusa no prédio residencial mais alto do Rio, com projeto de Oscar Niemeyer.",
    "descricao": "Retrofit da torre projetada por Oscar Niemeyer no Centro da Barra, com habite-se expedido em janeiro de 2026, com projeto de Paulo Niemeyer e paisagismo de Fabio Camargo. São 448 unidades: studios de 40 m² com sacada, duplos de 72 m² no 1º andar e coberturas duplex de 80 m². No 37º andar ficam o Lounge Niemeyer e o rooftop com vista de 360° da Barra, das lagoas e das montanhas. Os studios podem ser unidos para formar apartamentos de 80 m².",
    "cor": "#A7804B",
    "tema": {
      "escuro": "#2B2620",
      "acento": "#C9A46A"
    },
    "pitch": {
      "titulo": "Morar ou investir em um ícone de Niemeyer.",
      "desejos": [
        {
          "t": "Rooftop com vista 360°",
          "d": "O lounge residencial mais alto do Rio, no 37º andar, com pôr do sol na Pedra da Gávea."
        },
        {
          "t": "Studio com mobília inclusa",
          "d": "Kit mobília de R$ 50.000 já incluso no preço de tabela."
        },
        {
          "t": "Assinatura Niemeyer",
          "d": "Projeto de Oscar Niemeyer, retrofit de Paulo Niemeyer e paisagismo de Fabio Camargo."
        }
      ],
      "escassez": "Uma torre única, com studios de 40 m² e poucas coberturas duplex.",
      "urgencia": "Tabela de dezembro de 2026: studios a partir de R$ 851.000 com o kit mobília incluso.",
      "fomo": "Não há outro prédio residencial assinado por Niemeyer com essa altura na Barra.",
      "local": "Na Av. das Américas, 1685, no Centro da Barra: metrô a 3 minutos, BRT a 2 minutos, Barra Shopping a 7 minutos e Village Mall a 6 minutos."
    },
    "capa": "img/e/niemeyer-360/capa.webp",
    "localFoto": "img/e/niemeyer-360/local.webp",
    "plantas": [
      {
        "src": "img/e/niemeyer-360/planta-0.webp",
        "tipo": "Studio padrão 40 m²"
      },
      {
        "src": "img/e/niemeyer-360/planta-1.webp",
        "tipo": "Studio closet 40 m²"
      },
      {
        "src": "img/e/niemeyer-360/planta-2.webp",
        "tipo": "Quarto e sala 40 m²"
      },
      {
        "src": "img/e/niemeyer-360/planta-3.webp",
        "tipo": "2 quartos compacto"
      },
      {
        "src": "img/e/niemeyer-360/planta-4.webp",
        "tipo": "Junção de 2 unidades 80 m²"
      },
      {
        "src": "img/e/niemeyer-360/planta-5.webp",
        "tipo": "Junção de 2 unidades 80 m² (opção)"
      },
      {
        "src": "img/e/niemeyer-360/planta-6.webp",
        "tipo": "Cobertura duplex 80 m²"
      },
      {
        "src": "img/e/niemeyer-360/planta-7.webp",
        "tipo": "Masterplan"
      },
      {
        "src": "img/e/niemeyer-360/planta-8.webp",
        "tipo": "Lounge 37º andar, colunas e rooftop"
      }
    ],
    "galeria": [
      {
        "src": "img/e/niemeyer-360/00.webp",
        "legenda": "Fachada do Niemeyer 360",
        "cat": "fachada"
      },
      {
        "src": "img/e/niemeyer-360/01.webp",
        "legenda": "Torre do Niemeyer 360",
        "cat": "fachada"
      },
      {
        "src": "img/e/niemeyer-360/02.webp",
        "legenda": "Boulevard de acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/niemeyer-360/03.webp",
        "legenda": "Pôr do sol na Pedra da Gávea",
        "cat": "vista"
      },
      {
        "src": "img/e/niemeyer-360/04.webp",
        "legenda": "Vista da Lagoa e das montanhas",
        "cat": "vista"
      },
      {
        "src": "img/e/niemeyer-360/05.webp",
        "legenda": "Vistas da Barra",
        "cat": "vista"
      },
      {
        "src": "img/e/niemeyer-360/06.webp",
        "legenda": "Piscina com raia semiolímpica",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/07.webp",
        "legenda": "Deck molhado",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/08.webp",
        "legenda": "Piscina com borda infinita",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/09.webp",
        "legenda": "Spa",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/10.webp",
        "legenda": "Parquinho infantil",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/11.webp",
        "legenda": "Espaço gourmet com forno de pizza",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/12.webp",
        "legenda": "Quadra de areia",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/13.webp",
        "legenda": "Academia",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/14.webp",
        "legenda": "Gazebos",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/15.webp",
        "legenda": "Espaço zen",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/16.webp",
        "legenda": "Praça do fogo",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/17.webp",
        "legenda": "Lounge Niemeyer no 37º andar",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/18.webp",
        "legenda": "Lounge residencial",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/19.webp",
        "legenda": "Lounge com 270 m²",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/20.webp",
        "legenda": "Rooftop exclusivo",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/21.webp",
        "legenda": "Rooftop com vista",
        "cat": "lazer"
      },
      {
        "src": "img/e/niemeyer-360/22.webp",
        "legenda": "Studio padrão 40 m²",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/23.webp",
        "legenda": "Studio padrão",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/24.webp",
        "legenda": "Studio closet 40 m²",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/25.webp",
        "legenda": "Studio closet",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/26.webp",
        "legenda": "Quarto e sala 40 m²",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/27.webp",
        "legenda": "Quarto do quarto e sala",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/28.webp",
        "legenda": "Junção de 2 unidades 80 m²",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/29.webp",
        "legenda": "Junção de 2 unidades",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/30.webp",
        "legenda": "Cobertura duplex 80 m²",
        "cat": "apartamento"
      },
      {
        "src": "img/e/niemeyer-360/31.webp",
        "legenda": "Suíte da cobertura duplex",
        "cat": "vista"
      }
    ],
    "destaques": [
      "Projeto de Oscar Niemeyer",
      "Rooftop e lounge no 37º andar",
      "Kit mobília incluso",
      "Metrô a 3 minutos"
    ],
    "unidades": [
      {
        "tipo": "studio",
        "nome": "Studio com sacada (kit mobília incluso)",
        "area": "40 m²",
        "preco": 851000
      }
    ],
    "lazer": [
      "Rooftop 360°",
      "Lounge Niemeyer no 37º andar",
      "Piscina com raia semiolímpica",
      "Deck molhado",
      "Piscina com borda infinita",
      "Sauna e spa",
      "Parquinho infantil",
      "Espaço gourmet com forno de pizza",
      "Quadra de areia",
      "Academia Companhia Athletica",
      "Gazebos",
      "Espaço zen",
      "Praça do fogo",
      "Coworking",
      "Lavanderia",
      "Minimercado",
      "Salão de beleza",
      "Sala de influenciador",
      "Carregador para carro elétrico",
      "Fechadura digital",
      "Energia solar"
    ],
    "proximidades": [
      "Metrô Jardim Oceânico (3 min)",
      "BRT (2 min)",
      "Barra Shopping (7 min)",
      "Village Mall (6 min)",
      "Praia da Barra (20 min)"
    ],
    "disponiveis": [
      {
        "edificio": "Niemeyer 360",
        "unidade": "205",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 892000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "211",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 851000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "306",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 898000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "403",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 857000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "405",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 904000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "407",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 904000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "508",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 910000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "604",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 869000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "606",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 917000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "702",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 875000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "705",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 923000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "711",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 871000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "803",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 881000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "806",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 929000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "813",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 857000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "909",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 935000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1013",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 869000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1103",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 899000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1109",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 948000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1110",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 948000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1202",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 905000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1210",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 954000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1213",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 880000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1303",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 911000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1311",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 895000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1402",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 917000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1501",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 923000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1503",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 923000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1510",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 973000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1513",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 897000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1602",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 929000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1701",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 934000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1709",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 985000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1713",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 909000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1802",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 940000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1810",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 992000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1812",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 874000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1901",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 946000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1911",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 919000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "1913",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 920000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2010",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 1004000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2012",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 881000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2201",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 964000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2213",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 938000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2312",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 893000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2402",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 976000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2410",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 1029000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2411",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 939000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2413",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 949000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2512",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 900000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2710",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 1048000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2811",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 955000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "2910",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 1061000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "3011",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 963000
      },
      {
        "edificio": "Niemeyer 360",
        "unidade": "3110",
        "tipologia": "Studio",
        "area": "40 m²",
        "preco": 1073000
      }
    ]
  },
  {
    "slug": "green-view",
    "status": "obras",
    "entrega": "Setembro de 2028",
    "nome": "Green View",
    "assinatura": "Green Park Barra",
    "incorporadora": "Opportunity",
    "bairro": "Barra da Tijuca · Av. das Américas",
    "endereco": "Avenida das Américas, 1300 – Barra da Tijuca, Rio de Janeiro",
    "chamada": "Apartamentos de 2 e 3 quartos, gardens e coberturas duplex em um condomínio clube no Green Park Barra.",
    "descricao": "Primeira fase do Green Park Barra, bairro planejado da Opportunity na Av. das Américas, 1300. São seis blocos com apartamentos de 2 e 3 quartos, gardens e coberturas duplex de 3 e 4 quartos. A arquitetura é da Cité Arquitetura, o paisagismo da Takeda Design e os interiores das áreas comuns de Debora Aguiar. O Bloco 1 tem um rooftop com piscina de raia e vista para a Pedra da Gávea.",
    "cor": "#1F5C3A",
    "tema": {
      "escuro": "#17301F",
      "acento": "#D4B46A"
    },
    "pitch": {
      "titulo": "Um condomínio clube dentro de um bairro planejado.",
      "desejos": [
        {
          "t": "Lazer de clube",
          "d": "Mais de 35 itens de lazer, com piscinas, parque aquático infantil, quadras, spa e cinema."
        },
        {
          "t": "Green Rooftop",
          "d": "Piscina com raia, bar e espaço gourmet no alto do Bloco 1, com vista para a Pedra da Gávea."
        },
        {
          "t": "Alameda Central",
          "d": "Pórtico, praças, ciclofaixa, splash pad e pet place no bairro planejado Green Park Barra."
        }
      ],
      "escassez": "Seis blocos na primeira fase, com poucos gardens e coberturas duplex por bloco.",
      "urgencia": "Tabela de dezembro de 2026, válida até 31/12/2026.",
      "fomo": "Bairro planejado na Av. das Américas, perto de tudo o que a Barra oferece.",
      "local": "Na Av. das Américas, 1300, Barra da Tijuca."
    },
    "capa": "img/e/green-view/capa.webp",
    "localFoto": "img/e/green-view/local.webp",
    "plantas": [
      {
        "src": "img/e/green-view/planta-0.webp",
        "tipo": "Bloco 1 · 2 quartos"
      },
      {
        "src": "img/e/green-view/planta-1.webp",
        "tipo": "Bloco 2 · 2 quartos"
      },
      {
        "src": "img/e/green-view/planta-2.webp",
        "tipo": "Bloco 2 · 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-3.webp",
        "tipo": "Bloco 2 · Garden 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-4.webp",
        "tipo": "Bloco 2 · Cobertura duplex 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-5.webp",
        "tipo": "Bloco 2 · Cobertura duplex 4 quartos"
      },
      {
        "src": "img/e/green-view/planta-6.webp",
        "tipo": "Blocos 3 e 5 · 2 quartos"
      },
      {
        "src": "img/e/green-view/planta-7.webp",
        "tipo": "Blocos 3 e 5 · Garden"
      },
      {
        "src": "img/e/green-view/planta-8.webp",
        "tipo": "Blocos 3 e 5 · Cobertura duplex 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-9.webp",
        "tipo": "Bloco 4 · 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-10.webp",
        "tipo": "Bloco 4 · Cobertura duplex 4 quartos"
      },
      {
        "src": "img/e/green-view/planta-11.webp",
        "tipo": "Bloco 6 · 3 quartos"
      },
      {
        "src": "img/e/green-view/planta-12.webp",
        "tipo": "Bloco 6 · Cobertura duplex 4 quartos"
      },
      {
        "src": "img/e/green-view/planta-13.webp",
        "tipo": "Masterplan do lazer"
      },
      {
        "src": "img/e/green-view/planta-14.webp",
        "tipo": "Masterplan do Green Rooftop (Bloco 1)"
      }
    ],
    "galeria": [
      {
        "src": "img/e/green-view/00.webp",
        "legenda": "Alameda Central e pórtico de acesso",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/01.webp",
        "legenda": "Fachada do Bloco 1",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/02.webp",
        "legenda": "Fachada do Bloco 2",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/03.webp",
        "legenda": "Blocos 3 e 5",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/04.webp",
        "legenda": "Fachada do Bloco 4",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/05.webp",
        "legenda": "Fachada do Bloco 6",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/06.webp",
        "legenda": "Edifícios do Green View",
        "cat": "fachada"
      },
      {
        "src": "img/e/green-view/07.webp",
        "legenda": "Vista da Pedra da Gávea",
        "cat": "vista"
      },
      {
        "src": "img/e/green-view/08.webp",
        "legenda": "Praça de boas-vindas",
        "cat": "lazer"
      },
      {
        "src": "img/e/green-view/09.webp",
        "legenda": "Área de lazer",
        "cat": "lazer"
      },
      {
        "src": "img/e/green-view/10.webp",
        "legenda": "Piscina do rooftop com vista",
        "cat": "lazer"
      },
      {
        "src": "img/e/green-view/11.webp",
        "legenda": "Sala de apartamento de 2 quartos",
        "cat": "apartamento"
      },
      {
        "src": "img/e/green-view/12.webp",
        "legenda": "Sala de apartamento de 2 quartos",
        "cat": "apartamento"
      },
      {
        "src": "img/e/green-view/13.webp",
        "legenda": "Sala de apartamento de 3 quartos",
        "cat": "apartamento"
      },
      {
        "src": "img/e/green-view/14.webp",
        "legenda": "Sala de apartamento de 3 quartos",
        "cat": "apartamento"
      },
      {
        "src": "img/e/green-view/15.webp",
        "legenda": "Terraço de cobertura de 4 quartos",
        "cat": "vista"
      }
    ],
    "destaques": [
      "Condomínio clube",
      "Green Rooftop no Bloco 1",
      "Gardens e coberturas duplex",
      "Bairro planejado Green Park Barra"
    ],
    "unidades": [
      {
        "tipo": "2q",
        "nome": "2 quartos",
        "area": "67 a 82 m²",
        "preco": 1242800
      },
      {
        "tipo": "3q",
        "nome": "3 quartos",
        "area": "98 a 135 m²",
        "preco": 1864000
      },
      {
        "tipo": "garden",
        "tipos": [
          "3q"
        ],
        "nome": "Garden 3 quartos",
        "area": "109 a 154 m²",
        "preco": 2148200
      },
      {
        "tipo": "cobertura",
        "tipos": [
          "3q",
          "4q"
        ],
        "nome": "Cobertura duplex 3 e 4 quartos",
        "area": "152 a 263 m²",
        "preco": 2500200
      }
    ],
    "lazer": [
      "Piscina adulto",
      "Deck molhado",
      "Solarium",
      "Piscina infantil com parque aquático",
      "Splash pad",
      "Pool party house",
      "Bar da piscina",
      "Churrasqueiras",
      "Espaço gourmet",
      "Salão gourmet",
      "Wine gourmet",
      "Spa com massagem e sauna seca",
      "Espaço beauty",
      "Espaço fitness",
      "Sala de pilates",
      "Espaço yoga",
      "Fitness externo",
      "Quadra poliesportiva",
      "Quadra de pickleball",
      "Salão de festas adulto",
      "Salão de festas infantil",
      "Brinquedoteca",
      "Playground",
      "Salão de jogos adulto",
      "Salão de jogos jovem",
      "Cinema",
      "Coworking com sala de reunião",
      "Sala multifuncional",
      "Minimercado",
      "Espaço delivery",
      "Espaço pomar com piquenique",
      "Web garden",
      "Green Rooftop com piscina de raia (Bloco 1)"
    ],
    "proximidades": [
      "Av. das Américas",
      "Alameda Central do Green Park Barra",
      "Pedra da Gávea"
    ],
    "disponiveis": [
      {
        "edificio": "Bloco 1",
        "unidade": "709",
        "tipologia": "2 quartos",
        "area": "67,10 m²",
        "preco": 1242800
      },
      {
        "edificio": "Bloco 2",
        "unidade": "102",
        "tipologia": "Garden 3 quartos",
        "area": "128,83 m²",
        "preco": 2191000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "103",
        "tipologia": "Garden 3 quartos",
        "area": "109,46 m²",
        "preco": 2208700
      },
      {
        "edificio": "Bloco 2",
        "unidade": "104",
        "tipologia": "Garden 3 quartos",
        "area": "110,94 m²",
        "preco": 2267200
      },
      {
        "edificio": "Bloco 2",
        "unidade": "105",
        "tipologia": "Garden 3 quartos",
        "area": "109,61 m²",
        "preco": 2240200
      },
      {
        "edificio": "Bloco 2",
        "unidade": "106",
        "tipologia": "Garden 3 quartos",
        "area": "128,83 m²",
        "preco": 2275700
      },
      {
        "edificio": "Bloco 2",
        "unidade": "202",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2064600
      },
      {
        "edificio": "Bloco 2",
        "unidade": "203",
        "tipologia": "3 quartos",
        "area": "109,42 m²",
        "preco": 2238000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "204",
        "tipologia": "3 quartos",
        "area": "111,04 m²",
        "preco": 2300700
      },
      {
        "edificio": "Bloco 2",
        "unidade": "205",
        "tipologia": "3 quartos",
        "area": "109,69 m²",
        "preco": 2271500
      },
      {
        "edificio": "Bloco 2",
        "unidade": "206",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2256900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "208",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1423100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "209",
        "tipologia": "2 quartos",
        "area": "76,09 m²",
        "preco": 1401200
      },
      {
        "edificio": "Bloco 2",
        "unidade": "210",
        "tipologia": "2 quartos",
        "area": "79,26 m²",
        "preco": 1445100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "302",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2127300
      },
      {
        "edificio": "Bloco 2",
        "unidade": "304",
        "tipologia": "3 quartos",
        "area": "101,88 m²",
        "preco": 2225500
      },
      {
        "edificio": "Bloco 2",
        "unidade": "305",
        "tipologia": "3 quartos",
        "area": "100,42 m²",
        "preco": 2193100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "306",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2325000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "308",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1466100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "309",
        "tipologia": "2 quartos",
        "area": "76,09 m²",
        "preco": 1443000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "310",
        "tipologia": "2 quartos",
        "area": "79,26 m²",
        "preco": 1488000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "402",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2147200
      },
      {
        "edificio": "Bloco 2",
        "unidade": "404",
        "tipologia": "3 quartos",
        "area": "101,88 m²",
        "preco": 2247500
      },
      {
        "edificio": "Bloco 2",
        "unidade": "406",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2347000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "408",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1480400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "410",
        "tipologia": "2 quartos",
        "area": "79,26 m²",
        "preco": 1503400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "411",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1436400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "502",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2168100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "504",
        "tipologia": "3 quartos",
        "area": "101,88 m²",
        "preco": 2268400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "505",
        "tipologia": "3 quartos",
        "area": "100,42 m²",
        "preco": 2235900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "509",
        "tipologia": "2 quartos",
        "area": "76,09 m²",
        "preco": 1471600
      },
      {
        "edificio": "Bloco 2",
        "unidade": "602",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2188900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "603",
        "tipologia": "3 quartos",
        "area": "109,42 m²",
        "preco": 2374900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "608",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1509000
      },
      {
        "edificio": "Bloco 2",
        "unidade": "609",
        "tipologia": "2 quartos",
        "area": "76,09 m²",
        "preco": 1485900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "702",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2209800
      },
      {
        "edificio": "Bloco 2",
        "unidade": "703",
        "tipologia": "3 quartos",
        "area": "100,21 m²",
        "preco": 2246300
      },
      {
        "edificio": "Bloco 2",
        "unidade": "704",
        "tipologia": "3 quartos",
        "area": "101,88 m²",
        "preco": 2311200
      },
      {
        "edificio": "Bloco 2",
        "unidade": "705",
        "tipologia": "3 quartos",
        "area": "100,42 m²",
        "preco": 2277700
      },
      {
        "edificio": "Bloco 2",
        "unidade": "707",
        "tipologia": "2 quartos",
        "area": "81,93 m²",
        "preco": 1629900
      },
      {
        "edificio": "Bloco 2",
        "unidade": "708",
        "tipologia": "2 quartos",
        "area": "77,29 m²",
        "preco": 1523300
      },
      {
        "edificio": "Bloco 2",
        "unidade": "710",
        "tipologia": "2 quartos",
        "area": "79,26 m²",
        "preco": 1546300
      },
      {
        "edificio": "Bloco 2",
        "unidade": "802",
        "tipologia": "3 quartos",
        "area": "98,34 m²",
        "preco": 2250600
      },
      {
        "edificio": "Bloco 2",
        "unidade": "803",
        "tipologia": "3 quartos",
        "area": "100,21 m²",
        "preco": 2288100
      },
      {
        "edificio": "Bloco 2",
        "unidade": "805",
        "tipologia": "3 quartos",
        "area": "100,42 m²",
        "preco": 2321600
      },
      {
        "edificio": "Bloco 2",
        "unidade": "809",
        "tipologia": "2 quartos",
        "area": "76,09 m²",
        "preco": 1527700
      },
      {
        "edificio": "Bloco 2",
        "unidade": "902",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "198,84 m²",
        "preco": 3842800
      },
      {
        "edificio": "Bloco 2",
        "unidade": "903",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "216,65 m²",
        "preco": 4158400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "904",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "216,91 m²",
        "preco": 4204300
      },
      {
        "edificio": "Bloco 2",
        "unidade": "905",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "216,99 m²",
        "preco": 4215800
      },
      {
        "edificio": "Bloco 2",
        "unidade": "908",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "157,69 m²",
        "preco": 2802400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "909",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "157,77 m²",
        "preco": 2802400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "910",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "163,07 m²",
        "preco": 2880400
      },
      {
        "edificio": "Bloco 2",
        "unidade": "911",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "157,72 m²",
        "preco": 2718800
      },
      {
        "edificio": "Bloco 3",
        "unidade": "203",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1319800
      },
      {
        "edificio": "Bloco 3",
        "unidade": "204",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1309900
      },
      {
        "edificio": "Bloco 3",
        "unidade": "207",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1329700
      },
      {
        "edificio": "Bloco 3",
        "unidade": "212",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1524300
      },
      {
        "edificio": "Bloco 3",
        "unidade": "213",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1492400
      },
      {
        "edificio": "Bloco 3",
        "unidade": "214",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1500200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "303",
        "tipologia": "2 quartos",
        "area": "74,40 m²",
        "preco": 1328600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "304",
        "tipologia": "2 quartos",
        "area": "74,21 m²",
        "preco": 1316500
      },
      {
        "edificio": "Bloco 3",
        "unidade": "306",
        "tipologia": "2 quartos",
        "area": "72,50 m²",
        "preco": 1315400
      },
      {
        "edificio": "Bloco 3",
        "unidade": "310",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1516700
      },
      {
        "edificio": "Bloco 3",
        "unidade": "312",
        "tipologia": "2 quartos",
        "area": "77,68 m²",
        "preco": 1534300
      },
      {
        "edificio": "Bloco 3",
        "unidade": "313",
        "tipologia": "2 quartos",
        "area": "76,19 m²",
        "preco": 1502400
      },
      {
        "edificio": "Bloco 3",
        "unidade": "314",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1509000
      },
      {
        "edificio": "Bloco 3",
        "unidade": "403",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1373700
      },
      {
        "edificio": "Bloco 3",
        "unidade": "406",
        "tipologia": "2 quartos",
        "area": "74,24 m²",
        "preco": 1360500
      },
      {
        "edificio": "Bloco 3",
        "unidade": "407",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1381400
      },
      {
        "edificio": "Bloco 3",
        "unidade": "411",
        "tipologia": "2 quartos",
        "area": "76,21 m²",
        "preco": 1521000
      },
      {
        "edificio": "Bloco 3",
        "unidade": "413",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1551900
      },
      {
        "edificio": "Bloco 3",
        "unidade": "414",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1559600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "505",
        "tipologia": "2 quartos",
        "area": "77,68 m²",
        "preco": 1407800
      },
      {
        "edificio": "Bloco 3",
        "unidade": "506",
        "tipologia": "2 quartos",
        "area": "72,50 m²",
        "preco": 1340700
      },
      {
        "edificio": "Bloco 3",
        "unidade": "511",
        "tipologia": "2 quartos",
        "area": "74,47 m²",
        "preco": 1500200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "512",
        "tipologia": "2 quartos",
        "area": "77,68 m²",
        "preco": 1565000
      },
      {
        "edificio": "Bloco 3",
        "unidade": "514",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1537600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "603",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1400100
      },
      {
        "edificio": "Bloco 3",
        "unidade": "703",
        "tipologia": "2 quartos",
        "area": "74,40 m²",
        "preco": 1379200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "706",
        "tipologia": "2 quartos",
        "area": "72,50 m²",
        "preco": 1367100
      },
      {
        "edificio": "Bloco 3",
        "unidade": "707",
        "tipologia": "2 quartos",
        "area": "74,40 m²",
        "preco": 1389100
      },
      {
        "edificio": "Bloco 3",
        "unidade": "713",
        "tipologia": "2 quartos",
        "area": "76,19 m²",
        "preco": 1560600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "803",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1439700
      },
      {
        "edificio": "Bloco 3",
        "unidade": "807",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1448400
      },
      {
        "edificio": "Bloco 3",
        "unidade": "808",
        "tipologia": "2 quartos",
        "area": "80,53 m²",
        "preco": 1531000
      },
      {
        "edificio": "Bloco 3",
        "unidade": "812",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1660800
      },
      {
        "edificio": "Bloco 3",
        "unidade": "813",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1626600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "903",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,23 m²",
        "preco": 2624200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "905",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "164,44 m²",
        "preco": 2713200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "906",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "151,53 m²",
        "preco": 2554900
      },
      {
        "edificio": "Bloco 3",
        "unidade": "907",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,23 m²",
        "preco": 2639600
      },
      {
        "edificio": "Bloco 3",
        "unidade": "910",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "155,84 m²",
        "preco": 2840800
      },
      {
        "edificio": "Bloco 3",
        "unidade": "911",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "156,16 m²",
        "preco": 2879300
      },
      {
        "edificio": "Bloco 3",
        "unidade": "912",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "164,40 m²",
        "preco": 3013500
      },
      {
        "edificio": "Bloco 3",
        "unidade": "913",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "157,47 m²",
        "preco": 2900200
      },
      {
        "edificio": "Bloco 3",
        "unidade": "914",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "155,82 m²",
        "preco": 2825400
      },
      {
        "edificio": "Bloco 4",
        "unidade": "102",
        "tipologia": "Garden 3 quartos",
        "area": "148,83 m²",
        "preco": 2927700
      },
      {
        "edificio": "Bloco 4",
        "unidade": "103",
        "tipologia": "Garden 3 quartos",
        "area": "134,83 m²",
        "preco": 2626600
      },
      {
        "edificio": "Bloco 4",
        "unidade": "202",
        "tipologia": "3 quartos",
        "area": "120,41 m²",
        "preco": 2785800
      },
      {
        "edificio": "Bloco 4",
        "unidade": "203",
        "tipologia": "3 quartos",
        "area": "134,83 m²",
        "preco": 2777100
      },
      {
        "edificio": "Bloco 4",
        "unidade": "302",
        "tipologia": "3 quartos",
        "area": "120,41 m²",
        "preco": 2833100
      },
      {
        "edificio": "Bloco 4",
        "unidade": "303",
        "tipologia": "3 quartos",
        "area": "121,05 m²",
        "preco": 2669500
      },
      {
        "edificio": "Bloco 4",
        "unidade": "304",
        "tipologia": "3 quartos",
        "area": "123,41 m²",
        "preco": 2721800
      },
      {
        "edificio": "Bloco 4",
        "unidade": "403",
        "tipologia": "3 quartos",
        "area": "121,05 m²",
        "preco": 2695600
      },
      {
        "edificio": "Bloco 4",
        "unidade": "404",
        "tipologia": "3 quartos",
        "area": "123,41 m²",
        "preco": 2747900
      },
      {
        "edificio": "Bloco 4",
        "unidade": "503",
        "tipologia": "3 quartos",
        "area": "121,05 m²",
        "preco": 2721800
      },
      {
        "edificio": "Bloco 4",
        "unidade": "704",
        "tipologia": "3 quartos",
        "area": "123,41 m²",
        "preco": 2827200
      },
      {
        "edificio": "Bloco 4",
        "unidade": "807",
        "tipologia": "3 quartos",
        "area": "99,89 m²",
        "preco": 2053400
      },
      {
        "edificio": "Bloco 4",
        "unidade": "809",
        "tipologia": "3 quartos",
        "area": "99,95 m²",
        "preco": 2054500
      },
      {
        "edificio": "Bloco 4",
        "unidade": "903",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "263,34 m²",
        "preco": 5185400
      },
      {
        "edificio": "Bloco 4",
        "unidade": "907",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "215,09 m²",
        "preco": 3671200
      },
      {
        "edificio": "Bloco 4",
        "unidade": "909",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "215,51 m²",
        "preco": 3681000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "201",
        "tipologia": "2 quartos",
        "area": "80,63 m²",
        "preco": 1573400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "205",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1341900
      },
      {
        "edificio": "Bloco 5",
        "unidade": "210",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1464500
      },
      {
        "edificio": "Bloco 5",
        "unidade": "211",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1457000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "212",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1488700
      },
      {
        "edificio": "Bloco 5",
        "unidade": "213",
        "tipologia": "2 quartos",
        "area": "76,21 m²",
        "preco": 1456000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "310",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1473900
      },
      {
        "edificio": "Bloco 5",
        "unidade": "312",
        "tipologia": "2 quartos",
        "area": "77,68 m²",
        "preco": 1498200
      },
      {
        "edificio": "Bloco 5",
        "unidade": "313",
        "tipologia": "2 quartos",
        "area": "74,47 m²",
        "preco": 1466500
      },
      {
        "edificio": "Bloco 5",
        "unidade": "403",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1351500
      },
      {
        "edificio": "Bloco 5",
        "unidade": "404",
        "tipologia": "2 quartos",
        "area": "74,24 m²",
        "preco": 1330400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "407",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1344100
      },
      {
        "edificio": "Bloco 5",
        "unidade": "411",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1515100
      },
      {
        "edificio": "Bloco 5",
        "unidade": "412",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1547800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "413",
        "tipologia": "2 quartos",
        "area": "76,21 m²",
        "preco": 1515100
      },
      {
        "edificio": "Bloco 5",
        "unidade": "414",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1531000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "511",
        "tipologia": "2 quartos",
        "area": "76,19 m²",
        "preco": 1495000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "513",
        "tipologia": "2 quartos",
        "area": "74,47 m²",
        "preco": 1494000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "607",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1369400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "610",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1552100
      },
      {
        "edificio": "Bloco 5",
        "unidade": "611",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1545800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "612",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1577400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "613",
        "tipologia": "2 quartos",
        "area": "76,21 m²",
        "preco": 1544700
      },
      {
        "edificio": "Bloco 5",
        "unidade": "711",
        "tipologia": "2 quartos",
        "area": "76,19 m²",
        "preco": 1524700
      },
      {
        "edificio": "Bloco 5",
        "unidade": "712",
        "tipologia": "2 quartos",
        "area": "77,68 m²",
        "preco": 1556300
      },
      {
        "edificio": "Bloco 5",
        "unidade": "713",
        "tipologia": "2 quartos",
        "area": "74,47 m²",
        "preco": 1523500
      },
      {
        "edificio": "Bloco 5",
        "unidade": "714",
        "tipologia": "2 quartos",
        "area": "75,99 m²",
        "preco": 1538400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "803",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1418000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "804",
        "tipologia": "2 quartos",
        "area": "74,24 m²",
        "preco": 1395800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "805",
        "tipologia": "2 quartos",
        "area": "79,44 m²",
        "preco": 1463400
      },
      {
        "edificio": "Bloco 5",
        "unidade": "807",
        "tipologia": "2 quartos",
        "area": "76,20 m²",
        "preco": 1408500
      },
      {
        "edificio": "Bloco 5",
        "unidade": "811",
        "tipologia": "2 quartos",
        "area": "77,97 m²",
        "preco": 1589000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "813",
        "tipologia": "2 quartos",
        "area": "76,21 m²",
        "preco": 1588000
      },
      {
        "edificio": "Bloco 5",
        "unidade": "814",
        "tipologia": "2 quartos",
        "area": "77,79 m²",
        "preco": 1603800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "901",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,88 m²",
        "preco": 2939800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "902",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,78 m²",
        "preco": 2650200
      },
      {
        "edificio": "Bloco 5",
        "unidade": "903",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,23 m²",
        "preco": 2583600
      },
      {
        "edificio": "Bloco 5",
        "unidade": "904",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "151,53 m²",
        "preco": 2500200
      },
      {
        "edificio": "Bloco 5",
        "unidade": "905",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "164,44 m²",
        "preco": 2654300
      },
      {
        "edificio": "Bloco 5",
        "unidade": "907",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "160,23 m²",
        "preco": 2566700
      },
      {
        "edificio": "Bloco 5",
        "unidade": "911",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "157,47 m²",
        "preco": 2832800
      },
      {
        "edificio": "Bloco 5",
        "unidade": "913",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "156,16 m²",
        "preco": 2868700
      },
      {
        "edificio": "Bloco 5",
        "unidade": "914",
        "tipologia": "Cobertura duplex 3 quartos",
        "area": "155,84 m²",
        "preco": 2773700
      },
      {
        "edificio": "Bloco 6",
        "unidade": "101",
        "tipologia": "Garden 3 quartos",
        "area": "145,22 m²",
        "preco": 2479400
      },
      {
        "edificio": "Bloco 6",
        "unidade": "103",
        "tipologia": "Garden 3 quartos",
        "area": "131,33 m²",
        "preco": 2148200
      },
      {
        "edificio": "Bloco 6",
        "unidade": "104",
        "tipologia": "Garden 3 quartos",
        "area": "135,17 m²",
        "preco": 2275700
      },
      {
        "edificio": "Bloco 6",
        "unidade": "105",
        "tipologia": "Garden 3 quartos",
        "area": "137,98 m²",
        "preco": 2603700
      },
      {
        "edificio": "Bloco 6",
        "unidade": "106",
        "tipologia": "Garden 3 quartos",
        "area": "135,17 m²",
        "preco": 2275700
      },
      {
        "edificio": "Bloco 6",
        "unidade": "107",
        "tipologia": "Garden 3 quartos",
        "area": "131,33 m²",
        "preco": 2148200
      },
      {
        "edificio": "Bloco 6",
        "unidade": "108",
        "tipologia": "Garden 3 quartos",
        "area": "154,22 m²",
        "preco": 2922400
      },
      {
        "edificio": "Bloco 6",
        "unidade": "109",
        "tipologia": "Garden 3 quartos",
        "area": "143,48 m²",
        "preco": 2904600
      },
      {
        "edificio": "Bloco 6",
        "unidade": "202",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2130400
      },
      {
        "edificio": "Bloco 6",
        "unidade": "204",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 1924600
      },
      {
        "edificio": "Bloco 6",
        "unidade": "205",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2116800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "206",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 1924600
      },
      {
        "edificio": "Bloco 6",
        "unidade": "209",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2495500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "211",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2025900
      },
      {
        "edificio": "Bloco 6",
        "unidade": "212",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2228300
      },
      {
        "edificio": "Bloco 6",
        "unidade": "213",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2025900
      },
      {
        "edificio": "Bloco 6",
        "unidade": "301",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2194100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "304",
        "tipologia": "3 quartos",
        "area": "101,40 m²",
        "preco": 1864000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "305",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2180500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "306",
        "tipologia": "3 quartos",
        "area": "101,40 m²",
        "preco": 1864000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "308",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2440800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "402",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2216100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "403",
        "tipologia": "3 quartos",
        "area": "103,98 m²",
        "preco": 1984100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "404",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2000800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "405",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2201400
      },
      {
        "edificio": "Bloco 6",
        "unidade": "406",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2000800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "407",
        "tipologia": "3 quartos",
        "area": "103,98 m²",
        "preco": 1984100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "408",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2464800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "411",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2106100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "412",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2317300
      },
      {
        "edificio": "Bloco 6",
        "unidade": "413",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2106100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "501",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2237000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "502",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2237000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "504",
        "tipologia": "3 quartos",
        "area": "101,40 m²",
        "preco": 1899500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "506",
        "tipologia": "3 quartos",
        "area": "101,40 m²",
        "preco": 1899500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "508",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2488700
      },
      {
        "edificio": "Bloco 6",
        "unidade": "602",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2259000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "603",
        "tipologia": "3 quartos",
        "area": "103,98 m²",
        "preco": 2021500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "604",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2039500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "605",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2243200
      },
      {
        "edificio": "Bloco 6",
        "unidade": "606",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2039500
      },
      {
        "edificio": "Bloco 6",
        "unidade": "608",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2512800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "612",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2361300
      },
      {
        "edificio": "Bloco 6",
        "unidade": "701",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2279900
      },
      {
        "edificio": "Bloco 6",
        "unidade": "702",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2279900
      },
      {
        "edificio": "Bloco 6",
        "unidade": "703",
        "tipologia": "3 quartos",
        "area": "97,66 m²",
        "preco": 1917000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "705",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2265200
      },
      {
        "edificio": "Bloco 6",
        "unidade": "711",
        "tipologia": "3 quartos",
        "area": "101,40 m²",
        "preco": 2037900
      },
      {
        "edificio": "Bloco 6",
        "unidade": "802",
        "tipologia": "3 quartos",
        "area": "112,22 m²",
        "preco": 2322800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "803",
        "tipologia": "3 quartos",
        "area": "103,98 m²",
        "preco": 2079800
      },
      {
        "edificio": "Bloco 6",
        "unidade": "804",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2097000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "805",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2307000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "806",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2097000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "811",
        "tipologia": "3 quartos",
        "area": "107,81 m²",
        "preco": 2207300
      },
      {
        "edificio": "Bloco 6",
        "unidade": "812",
        "tipologia": "3 quartos",
        "area": "113,86 m²",
        "preco": 2428400
      },
      {
        "edificio": "Bloco 6",
        "unidade": "901",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "234,23 m²",
        "preco": 4100100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "904",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "215,14 m²",
        "preco": 3593100
      },
      {
        "edificio": "Bloco 6",
        "unidade": "905",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "231,13 m²",
        "preco": 3969300
      },
      {
        "edificio": "Bloco 6",
        "unidade": "907",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "208,33 m²",
        "preco": 3559000
      },
      {
        "edificio": "Bloco 6",
        "unidade": "912",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "231,13 m²",
        "preco": 4178200
      },
      {
        "edificio": "Bloco 6",
        "unidade": "913",
        "tipologia": "Cobertura duplex 4 quartos",
        "area": "215,14 m²",
        "preco": 3782200
      }
    ]
  }
];
