/* =========================================================================
   CONFIGURAÇÃO GERAL
   -------------------------------------------------------------------------
   whatsapp      → número que recebe as conversas (só dígitos, com 55 + DDD)
   O CRM com todos os leads fica em /admin.
   ========================================================================= */
window.CONFIG = {
  marca: "Barra Imóveis",
  whatsapp: "5521999999999"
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
window.TIPOLOGIAS = [
  { id: "studio",    label: "Studio" },
  { id: "1q",        label: "1 quarto" },
  { id: "2q",        label: "2 quartos" },
  { id: "3q",        label: "3 quartos" },
  { id: "4q",        label: "4 quartos" },
  { id: "garden",    label: "Garden" },
  { id: "cobertura", label: "Cobertura" }
];

/* =========================================================================
   MOSAICO DA ENTRADA (fotos flutuantes no topo da home)
   Até 6 fotos de tipos diferentes; cada uma leva à página do empreendimento.
   "r" é a leve inclinação em graus.
   ========================================================================= */
window.HERO_MOSAICO = [
  { slug: "coupe-tower", src: "img/cou-torre.jpg",  r: -2 },
  { slug: "woods",       src: "img/woo-parque.jpg", r: 1.5 },
  { slug: "wave-by-yoo", src: "img/wave-apto.jpg",  r: -1 },
  { slug: "endless",     src: "img/end-indoor.jpg", r: 2.5 },
  { slug: "latitud",     src: "img/lat-noite.jpg",  r: -2.5 },
  { slug: "orygem",      src: "img/ory-apto.jpg",   r: 3 }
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
    nome: "In The Park",
    assinatura: "Cidade Jardim",
    incorporadora: "RJZ Cyrela e Leblon Realty",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Av. Vice-Presidente José Alencar, 1.245 – Barra Olímpica, Rio de Janeiro",
    chamada: "Studios, 2 e 3 quartos dentro do bairro planejado Cidade Jardim, com pool houses debruçadas no Parque Linear.",
    descricao: "Dois edifícios (Boulevard e Park) num terreno de 14.664 m², com 6 mil m² de lazer e acesso a toda a estrutura do Cidade Jardim: parques, ciclovias, 5 quadras de tênis, campos society e a Jardineira que leva os moradores à praia todos os dias. Unidades compactas e eficientes, pensadas também para quem investe.",
    cor: "#2F6B4F",
    capa: "img/itp-hero.jpg",
    galeria: [
      { src: "img/itp-piscina.jpg",   legenda: "Vista aérea das piscinas" },
      { src: "img/itp-poolhouse.jpg", legenda: "Pool house" },
      { src: "img/itp-bairro.jpg",    legenda: "Bairro planejado Cidade Jardim" },
      { src: "img/itp-fitness.jpg",   legenda: "Fitness" },
      { src: "img/itp-kids.jpg",      legenda: "Brinquedoteca" },
      { src: "img/itp-apto.jpg",      legenda: "Apartamento decorado" }
    ],
    destaques: ["6 mil m² de lazer", "Bairro planejado", "Airbnb-friendly", "Transporte para metrô e praia"],
    unidades: [
      { tipo: "studio", nome: "Studio",     area: "32 a 36 m²",  preco: 420000 },
      { tipo: "2q",     nome: "2 quartos",  area: "54 a 55 m²",  preco: 590000 },
      { tipo: "3q",     nome: "3 quartos",  area: "64 a 65 m²",  preco: 690000 }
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
    nome: "WE",
    assinatura: "Barra Living",
    incorporadora: "Living (Grupo Cyrela) e Leblon Realty",
    bairro: "Barra da Tijuca · Av. das Américas",
    endereco: "Av. das Américas, 12.800 – Barra da Tijuca, Rio de Janeiro",
    chamada: "2, 3 e 4 quartos, gardens e coberturas inspirados nos hotéis W, a um minuto da Av. das Américas.",
    descricao: "Cinco edifícios (Miami, Roma, Maldivas, Dubai e Ibiza) com mais de 5 mil m² de lazer, rooftop com sky lounge e sky gourmet, wellness spa e piscina de raia de 25 m. Plantas de 63 m² a 232 m², com opções de garden com piscina e coberturas duplex e lineares.",
    cor: "#9A6A3A",
    capa: "img/we-sky.jpg",
    galeria: [
      { src: "img/we-piscina.jpg",  legenda: "Piscina com deck molhado" },
      { src: "img/we-lounge.jpg",   legenda: "Lounge WE" },
      { src: "img/we-gourmet.jpg",  legenda: "Espaço gourmet" },
      { src: "img/we-fitness.jpg",  legenda: "Fitness" },
      { src: "img/we-sky.jpg",      legenda: "Sky lounge" },
      { src: "img/we-garden.jpg",   legenda: "Garden com piscina" },
      { src: "img/we-apto.jpg",     legenda: "Apartamento decorado" }
    ],
    destaques: ["5.254 m² de lazer", "Rooftop sky lounge", "Gardens e coberturas", "BRT a 1 min"],
    unidades: [
      { tipo: "2q",        nome: "2 quartos",                 area: "63 a 84 m²",   preco: 850000 },
      { tipo: "3q",        nome: "3 quartos",                 area: "83 a 101 m²",  preco: 1150000 },
      { tipo: "4q",        nome: "4 quartos",                 area: "118 a 126 m²", preco: 1600000 },
      { tipo: "garden",    nome: "Garden 2 a 4 quartos",      area: "100 a 200 m²", preco: 1350000 },
      { tipo: "cobertura", nome: "Cobertura duplex e linear", area: "140 a 232 m²", preco: 2400000 }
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
    nome: "OX",
    assinatura: "Park Design by EDSA",
    incorporadora: "RJZ Cyrela e J. Safra Properties",
    bairro: "Barra da Tijuca · Península verde",
    endereco: "Via 4 do PAA 8997, 1.500 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos, gardens e coberturas em 55 mil m² de terreno para apenas 152 unidades.",
    descricao: "Parque privativo de 7.700 m² assinado pela EDSA (Atlantis, Madinat Jumeirah), área preservada in natura com mais de 19 mil m² e 11 mil m² de lazer com piscina de raia de 50 m, aqua park e cabanas privativas. Quatro edifícios (Breeze, Sky, Air e Wind) com plantas de 132 m² a 345 m².",
    cor: "#3E5A4A",
    capa: "img/ox-parque.jpg",
    galeria: [
      { src: "img/ox-parque.jpg",  legenda: "Parque design by EDSA" },
      { src: "img/ox-piscina.jpg", legenda: "Piscina de raia de 50 m" },
      { src: "img/ox-cabana.jpg",  legenda: "Cabana OX" },
      { src: "img/ox-tenis.jpg",   legenda: "Quadra de tênis" },
      { src: "img/ox-beach.jpg",   legenda: "Quadra de areia" },
      { src: "img/ox-spa.jpg",     legenda: "Spa" },
      { src: "img/ox-apto.jpg",    legenda: "Apartamento decorado" }
    ],
    destaques: ["Apenas 152 unidades", "Parque privativo de 7.700 m²", "Piscina de 50 m", "19 mil m² preservados"],
    unidades: [
      { tipo: "3q",        nome: "3 quartos",           area: "132 a 133 m²", preco: 2300000 },
      { tipo: "4q",        nome: "4 quartos",           area: "171 a 172 m²", preco: 2900000 },
      { tipo: "garden",    nome: "Garden 4 quartos",    area: "218 a 289 m²", preco: 3800000 },
      { tipo: "cobertura", nome: "Cobertura",           area: "197 a 345 m²", preco: 4500000 }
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
    nome: "Coupé Tower",
    assinatura: "Barra da Tijuca",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Praia da Barra",
    endereco: "Av. Antônio Evaristo de Moraes – Barra da Tijuca, Rio de Janeiro",
    chamada: "Torre de 30 andares com vista para o mar: de 2 suítes a coberturas lineares de até 275 m².",
    descricao: "Dois edifícios (Coupé, com 30 pavimentos, e Cabriolet) somando 170 unidades, com consultoria de engenharia da Porsche Consulting e paisagismo de Benedito Abbud. Lazer com spa, Coupé Bar, Coupé Lounge no 18º andar, beach set, recarga para carros elétricos e bikes elétricas compartilhadas.",
    cor: "#8C6A4F",
    capa: "img/cou-apto.jpg",
    galeria: [
      { src: "img/cou-torre.jpg",     legenda: "Fachada do Coupé Tower" },
      { src: "img/cou-lounge.jpg",    legenda: "Coupé Lounge" },
      { src: "img/cou-jardim.jpg",    legenda: "Jardim e espelhos d'água" },
      { src: "img/cou-quadra.jpg",    legenda: "Quadra" },
      { src: "img/cou-apto.jpg",      legenda: "Varanda do apartamento" },
      { src: "img/cou-piscina.jpg",   legenda: "Piscina da cobertura" },
      { src: "img/cou-cobertura.jpg", legenda: "Coberturas lineares" }
    ],
    destaques: ["Vista para o mar", "170 unidades", "Engenharia com Porsche Consulting", "Recarga para carro elétrico"],
    unidades: [
      { tipo: "2q",        nome: "2 quartos / 2 suítes",   area: "83 a 88 m²",   preco: 1500000 },
      { tipo: "3q",        nome: "3 suítes",               area: "128 a 146 m²", preco: 2400000 },
      { tipo: "4q",        nome: "4 quartos / 4 suítes",   area: "224 a 260 m²", preco: 4300000 },
      { tipo: "cobertura", nome: "Cobertura linear",       area: "185 a 275 m²", preco: 5000000 }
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
    nome: "Orygem",
    assinatura: "Acqua Home",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Av. Cândido Portinari",
    endereco: "Av. Cândido Portinari, 170 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos e coberturas em um lazer de água inspirado nos beach clubs internacionais.",
    descricao: "Quatro edifícios (Navagio, Tulum, Sancho e Venice) com arquitetura de Carlos Rossi e paisagismo de Benedito Abbud. O coração do projeto são as piscinas que se espalham entre ilhas de vegetação: piscina de 50 m, prainha, acqua play e pool houses com piscina própria.",
    cor: "#2E7C8C",
    capa: "img/ory-capa.jpg",
    galeria: [
      { src: "img/ory-piscinas.jpg",  legenda: "Piscinas entre ilhas vegetadas" },
      { src: "img/ory-poolhouse.jpg", legenda: "Pool house" },
      { src: "img/ory-gourmet.jpg",   legenda: "Espaço gourmet" },
      { src: "img/ory-tenis.jpg",     legenda: "Quadra de tênis" },
      { src: "img/ory-lounge.jpg",    legenda: "Lounge" },
      { src: "img/ory-fitness.jpg",   legenda: "Fitness" },
      { src: "img/ory-apto.jpg",      legenda: "Apartamento decorado" }
    ],
    destaques: ["Piscina de 50 m", "Pool houses com piscina", "Paisagismo Benedito Abbud", "Quadra de tênis"],
    unidades: [
      { tipo: "3q",        nome: "3 quartos",  area: "123 a 128 m²", preco: 1900000 },
      { tipo: "4q",        nome: "4 quartos",  area: "156 a 191 m²", preco: 2600000 },
      { tipo: "cobertura", nome: "Cobertura",  area: "184 a 378 m²", preco: 4800000 }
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
    nome: "Majestic",
    assinatura: "Cidade Jardim",
    incorporadora: "Carvalho Hosken e RJZ Cyrela",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Cidade Jardim, Av. Embaixador Abelardo Bueno – Barra Olímpica, Rio de Janeiro",
    chamada: "Apartamentos de 4 suítes e coberturas com piscina de até 343 m² no bairro planejado Cidade Jardim.",
    descricao: "Condomínio de alto padrão dentro do Cidade Jardim, ao lado do Shopping Metropolitano. Lobbies monumentais, piscina estrelada de 50 m com iluminação noturna, spa com hidromassagem e saunas, salões por faixa etária e concierge. Todas as coberturas têm piscina.",
    cor: "#B08D3E",
    capa: "img/maj-noite.jpg",
    galeria: [
      { src: "img/maj-aerea.jpg",     legenda: "Vista aérea do lazer" },
      { src: "img/maj-noite.jpg",     legenda: "Piscina estrelada de 50 m" },
      { src: "img/maj-salao.jpg",     legenda: "Salão de festas" },
      { src: "img/maj-fitness.jpg",   legenda: "Espaços fitness" },
      { src: "img/maj-sala.jpg",      legenda: "Sala do apartamento" },
      { src: "img/maj-cobertura.jpg", legenda: "Cobertura com piscina" }
    ],
    destaques: ["4 suítes", "Coberturas com piscina", "Piscina de 50 m", "Ao lado do Shopping Metropolitano"],
    unidades: [
      { tipo: "4q",        nome: "4 suítes",              area: "143 a 170 m²", preco: 1700000 },
      { tipo: "cobertura", nome: "Cobertura com piscina", area: "294 a 343 m²", preco: 3200000 }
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
    nome: "Living Parque Jardim",
    assinatura: "Lírio",
    incorporadora: "Living (Grupo Cyrela)",
    bairro: "Barra Olímpica · ao lado do Cidade Jardim",
    endereco: "Barra Olímpica, ao lado do Cidade Jardim – Rio de Janeiro",
    chamada: "1 e 2 quartos e gardens, a 3 minutos do Shopping Metropolitano. O terceiro e último condomínio do Living Parque Jardim.",
    descricao: "400 unidades em blocos de 5 pavimentos num terreno de 19.437 m², com piscina de 25 m, quadra de areia, minimarket e brinquedoteca. Opções garden com quintal privativo e plantas de 41 m² a 86 m², pensadas para morar ou investir.",
    cor: "#1F5B4E",
    capa: "img/lir-capa.jpg",
    galeria: [
      { src: "img/lir-piscina.jpg", legenda: "Piscina adulto 25 m" },
      { src: "img/lir-pool.jpg",    legenda: "Pool lounge" },
      { src: "img/lir-quadra.jpg",  legenda: "Quadra recreativa de areia" },
      { src: "img/lir-fitness.jpg", legenda: "Fitness" },
      { src: "img/lir-kids.jpg",    legenda: "Playground e brinquedoteca" },
      { src: "img/lir-garden.jpg",  legenda: "Apartamento garden" },
      { src: "img/lir-apto.jpg",    legenda: "Quarto decorado" }
    ],
    destaques: ["Shopping Metropolitano a 3 min", "Piscina de 25 m", "Opções garden", "Minimarket"],
    unidades: [
      { tipo: "1q",     nome: "1 quarto",          area: "41 a 46 m²", preco: 330000 },
      { tipo: "2q",     nome: "2 quartos",         area: "64 a 86 m²", preco: 450000 },
      { tipo: "garden", nome: "Garden 1 e 2 quartos", area: "64 a 86 m²", preco: 520000 }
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
    nome: "Living Vista Parque",
    assinatura: "Barra Olímpica",
    incorporadora: "Living (Grupo Cyrela)",
    bairro: "Barra Olímpica · Parque Olímpico",
    endereco: "Barra Olímpica, próximo ao Parque Olímpico – Rio de Janeiro",
    chamada: "2 e 3 quartos com suíte e gardens, com vista para o maciço da Pedra Branca.",
    descricao: "498 unidades em 6 blocos de 6 pavimentos, num terreno de 19.576 m² com mais de 1.300 m² de lazer. Piscina com raia de 25 m, pool lounge & barbecue, brinquedoteca e minimarket. Plantas com personalização Flex Home.",
    cor: "#3D7A5E",
    capa: "img/lvp-fachada.jpg",
    galeria: [
      { src: "img/lvp-fachada.jpg", legenda: "Fachada" },
      { src: "img/lvp-piscina.jpg", legenda: "Piscina adulto raia 25 m" },
      { src: "img/lvp-gourmet.jpg", legenda: "Barbecue space" },
      { src: "img/lvp-lounge.jpg",  legenda: "Salão de festas" },
      { src: "img/lvp-fitness.jpg", legenda: "Fitness" },
      { src: "img/lvp-kids.jpg",    legenda: "Brinquedoteca" },
      { src: "img/lvp-apto.jpg",    legenda: "Sala decorada" }
    ],
    destaques: ["Mais de 1.300 m² de lazer", "Vista para a Pedra Branca", "Opções garden", "Parque Olímpico a 7 min"],
    unidades: [
      { tipo: "2q",     nome: "2 quartos (com ou sem suíte)", area: "37 a 44 m²", preco: 330000 },
      { tipo: "3q",     nome: "3 quartos com suíte",          area: "56 m²",      preco: 430000 },
      { tipo: "garden", nome: "Garden 2 e 3 quartos",         area: "59 a 85 m²", preco: 460000 }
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
    nome: "ON Resort",
    assinatura: "Cidade Jardim",
    incorporadora: "RJZ Cyrela e Leblon Realty",
    bairro: "Barra Olímpica · Cidade Jardim",
    endereco: "Av. Vice-Presidente José Alencar, 1.305 – Barra Olímpica, Rio de Janeiro",
    chamada: "Studios, 1 e 2 quartos e gardens com lazer de resort no Cidade Jardim, prontos para morar ou alugar por temporada.",
    descricao: "Três edifícios (Caribe, Fiji e Polinésia) num terreno de 14.576 m², com mais de 5 mil m² de lazer: piscina de raia de 25 m, pool bar, spa, coworking e laundry. Projeto pensado para investidor, com unidades que podem ser administradas para locação de curta temporada, e acesso a toda a estrutura do bairro planejado Cidade Jardim.",
    cor: "#A0673C",
    capa: "img/on-lounge.jpg",
    galeria: [
      { src: "img/on-piscina.jpg", legenda: "Piscina de raia de 25 m" },
      { src: "img/on-poolbar.jpg", legenda: "Pool bar" },
      { src: "img/on-spa.jpg",     legenda: "Spa" },
      { src: "img/on-lounge.jpg",  legenda: "Copa e lounge" },
      { src: "img/on-jogos.jpg",   legenda: "Espaço jogos" },
      { src: "img/on-kids.jpg",    legenda: "Brinquedoteca" },
      { src: "img/on-fitness.jpg", legenda: "Fitness" },
      { src: "img/on-fachada.jpg", legenda: "Acesso" },
      { src: "img/on-apto.jpg",    legenda: "Studio decorado" }
    ],
    destaques: ["Mais de 5 mil m² de lazer", "Ideal para investir", "Locação por temporada", "Bairro planejado"],
    unidades: [
      { tipo: "studio", nome: "Studio",                 area: "32 a 33 m²", preco: 380000 },
      { tipo: "1q",     nome: "Studio ou 1 quarto",     area: "39 a 40 m²", preco: 440000 },
      { tipo: "2q",     nome: "2 quartos",              area: "59 a 60 m²", preco: 620000 },
      { tipo: "garden", nome: "Garden studio a 2 quartos", area: "52 a 92 m²", preco: 560000 }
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
    nome: "Latitud",
    assinatura: "Riserva Golf",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Riserva Golf",
    endereco: "Riserva Golf – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 quartos e coberturas lineares ao lado do campo de golfe, com balsa até a Praia da Barra.",
    descricao: "Quatro edifícios (North, South, East e West) com 204 unidades num terreno de 17.080 m². Os moradores atravessam a Lagoa de Marapendi de balsa até a praia e têm shuttle exclusivo até o metrô Jardim Oceânico. Lazer com piscina recreativa de 25 m, aqua play, pool house com sauna e quadras.",
    cor: "#7A5A66",
    capa: "img/lat-aerea.jpg",
    galeria: [
      { src: "img/lat-aerea.jpg",    legenda: "Riserva Golf e Lagoa de Marapendi" },
      { src: "img/lat-noite.jpg",    legenda: "Vista noturna das piscinas" },
      { src: "img/lat-aquaplay.jpg", legenda: "Piscina infantil com aqua play" },
      { src: "img/lat-quadras.jpg",  legenda: "Quadras" },
      { src: "img/lat-fitness.jpg",  legenda: "Fitness" },
      { src: "img/lat-gourmet.jpg",  legenda: "Espaço gourmet" },
      { src: "img/lat-fachada.jpg",  legenda: "Acesso" },
      { src: "img/lat-apto.jpg",     legenda: "Varanda do apartamento" }
    ],
    destaques: ["Ao lado do campo de golfe", "Balsa até a praia", "Shuttle para o metrô", "204 unidades"],
    unidades: [
      { tipo: "3q",        nome: "3 quartos",         area: "120 a 125 m²", preco: 1600000 },
      { tipo: "4q",        nome: "4 quartos",         area: "153 a 187 m²", preco: 2100000 },
      { tipo: "cobertura", nome: "Cobertura linear",  area: "180 a 372 m²", preco: 3000000 }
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
    nome: "Wave",
    assinatura: "by Yoo",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Praia da Barra",
    endereco: "Barra da Tijuca, com vista para a Praia da Barra – Rio de Janeiro",
    chamada: "2 a 4 suítes, gardens e coberturas com design Yoo Studio e vista para a Praia da Barra.",
    descricao: "Quatro edifícios baixos (Sunrise, Sunshine, Sunset e Moonlight) com 166 unidades num terreno de 12.502 m², com design de interiores do Yoo Studio. Piscina de 25 m, Lounge Yoo, Lounge Wave, spa e bicicletário com pranchário para quem vai à praia.",
    cor: "#1F3A5C",
    capa: "img/wave-cobertura.jpg",
    galeria: [
      { src: "img/wave-fachada.jpg",   legenda: "Fachada" },
      { src: "img/wave-lounge.jpg",    legenda: "Alameda Wave" },
      { src: "img/wave-salao.jpg",     legenda: "Salão de festas" },
      { src: "img/wave-fitness.jpg",   legenda: "Fitness" },
      { src: "img/wave-kids.jpg",      legenda: "Brinquedoteca" },
      { src: "img/wave-apto.jpg",      legenda: "Varanda com vista para o mar" },
      { src: "img/wave-cobertura.jpg", legenda: "Terraço da cobertura" }
    ],
    destaques: ["Design Yoo Studio", "Vista para a praia", "Pranchário", "166 unidades"],
    unidades: [
      { tipo: "2q",        nome: "2 quartos",            area: "76 a 98 m²",   preco: 1400000 },
      { tipo: "3q",        nome: "3 quartos / 3 suítes", area: "98 a 151 m²",  preco: 1900000 },
      { tipo: "4q",        nome: "4 suítes",             area: "165 a 200 m²", preco: 3200000 },
      { tipo: "garden",    nome: "Garden 3 e 4 suítes",  area: "169 a 275 m²", preco: 3000000 },
      { tipo: "cobertura", nome: "Cobertura linear",     area: "157 a 244 m²", preco: 3500000 }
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
    nome: "Concept",
    assinatura: "by RJZ Cyrela",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Av. Rosauro Estellita",
    endereco: "Av. Rosauro Estellita, 35 – Barra da Tijuca, Rio de Janeiro",
    chamada: "3 e 4 suítes e coberturas lineares de até 414 m², com pool houses e balsa até a praia.",
    descricao: "Dois edifícios (Form e Design) com 77 unidades num terreno de 8.573 m², paisagismo de Benedito Abbud e decoração de Carol Miluzzi. Pool houses sobre espelho d'água, spa com sauna e repouso, coworking, central de facilidades e transporte dos moradores à praia e ao metrô.",
    cor: "#3B3F9E",
    capa: "img/con-poolhouse.jpg",
    galeria: [
      { src: "img/con-piscinas.jpg",  legenda: "Piscinas e spa" },
      { src: "img/con-poolhouse.jpg", legenda: "Pool house sobre espelho d'água" },
      { src: "img/con-gourmet.jpg",   legenda: "Lounge gourmet" },
      { src: "img/con-quadra.jpg",    legenda: "Quadra recreativa" },
      { src: "img/con-fitness.jpg",   legenda: "Fitness" },
      { src: "img/con-spa.jpg",       legenda: "Spa com repouso" },
      { src: "img/con-fachada.jpg",   legenda: "Fachada" },
      { src: "img/con-apto.jpg",      legenda: "Sala com vista" }
    ],
    destaques: ["Apenas 77 unidades", "Pool houses", "Transporte para a praia", "Paisagismo Benedito Abbud"],
    unidades: [
      { tipo: "3q",        nome: "3 suítes",          area: "151 a 155 m²", preco: 2200000 },
      { tipo: "4q",        nome: "4 quartos / 4 suítes", area: "185 a 206 m²", preco: 2800000 },
      { tipo: "cobertura", nome: "Cobertura linear",  area: "259 a 414 m²", preco: 4500000 }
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
    nome: "Woods",
    assinatura: "Park Design by EDSA",
    incorporadora: "RJZ Cyrela e J. Safra Properties",
    bairro: "Barra da Tijuca · Park Design by EDSA",
    endereco: "Barra da Tijuca, no complexo Park Design by EDSA (vizinho ao OX) – Rio de Janeiro",
    chamada: "3 e 4 quartos, gardens e coberturas no parque privativo assinado pela EDSA, com piscina de 50 m.",
    descricao: "Quatro edifícios (Bush, Park, Garden e Green) num terreno de 54 mil m², dentro do conceito de 110 mil m² de lazer a céu aberto criado pela EDSA. Parque privativo de 8.700 m², área preservada in natura com mais de 18 mil m² e 8.600 m² de lazer com piscina de raia de 50 m, cabanas Woods, spa e quadras.",
    cor: "#4E6B3A",
    capa: "img/woo-cabana.jpg",
    galeria: [
      { src: "img/woo-parque.jpg",  legenda: "Parque Woods e área preservada" },
      { src: "img/woo-piscina.jpg", legenda: "Piscina de raia de 50 m" },
      { src: "img/woo-cabana.jpg",  legenda: "Cabana Woods com piscina" },
      { src: "img/woo-tenis.jpg",   legenda: "Quadra de tênis e quadra recreativa" },
      { src: "img/woo-beach.jpg",   legenda: "Quadra de areia" },
      { src: "img/woo-spa.jpg",     legenda: "Espaço multiuso" },
      { src: "img/woo-fachada.jpg", legenda: "Acesso" },
      { src: "img/woo-apto.jpg",    legenda: "Apartamento com vista" }
    ],
    destaques: ["Parque privativo de 8.700 m²", "Piscina de 50 m", "18 mil m² preservados", "Cabanas com piscina"],
    unidades: [
      { tipo: "3q",        nome: "3 quartos",                area: "101 a 118 m²", preco: 1700000 },
      { tipo: "4q",        nome: "4 quartos",                area: "115 a 116 m²", preco: 2000000 },
      { tipo: "garden",    nome: "Garden 3 e 4 quartos",     area: "167 a 244 m²", preco: 2600000 },
      { tipo: "cobertura", nome: "Cobertura duplex e linear", area: "202 a 234 m²", preco: 3000000 }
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
    nome: "Endless",
    assinatura: "Península",
    incorporadora: "RJZ Cyrela",
    bairro: "Barra da Tijuca · Península",
    endereco: "Rua Tamarindos da Península, 55 – Barra da Tijuca, Rio de Janeiro",
    chamada: "2 a 4 quartos, gardens e coberturas na Península, com 8 mil m² de lazer e piscina indoor climatizada.",
    descricao: "Quatro edifícios (Lagoa, Pedra da Gávea, Reserva e Parque) num terreno de 16.906 m² dentro da Península, o bairro planejado de 780 mil m² à beira da lagoa. Lazer com piscina de água salgada, piscina recreativa com raia de 25 m, piscina indoor climatizada de 25 m, Endless Bar e beach tennis, além do Endless Mall com lojas no térreo.",
    cor: "#8A6A3E",
    capa: "img/end-indoor.jpg",
    galeria: [
      { src: "img/end-piscina.jpg",   legenda: "Vista aérea das piscinas" },
      { src: "img/end-piscinas.jpg",  legenda: "Piscina de água salgada" },
      { src: "img/end-indoor.jpg",    legenda: "Piscina indoor climatizada de 25 m" },
      { src: "img/end-gourmet.jpg",   legenda: "Churrasqueira gourmet" },
      { src: "img/end-quadra.jpg",    legenda: "Quadra recreativa" },
      { src: "img/end-fitness.jpg",   legenda: "Fitness" },
      { src: "img/end-kids.jpg",      legenda: "Brinquedoteca" },
      { src: "img/end-fachada.jpg",   legenda: "Fachada do Ed. Pedra da Gávea" },
      { src: "img/end-apto.jpg",      legenda: "Varanda do apartamento" }
    ],
    destaques: ["8 mil m² de lazer", "Piscina indoor climatizada", "Bairro Península", "Endless Mall no térreo"],
    unidades: [
      { tipo: "2q",        nome: "2 quartos",             area: "69 a 73 m²",   preco: 950000 },
      { tipo: "4q",        nome: "4 quartos",             area: "118 a 131 m²", preco: 1600000 },
      { tipo: "garden",    nome: "Garden 2 a 4 quartos",  area: "111 a 265 m²", preco: 1400000 },
      { tipo: "cobertura", nome: "Cobertura 3 e 4 suítes", area: "149 a 264 m²", preco: 2700000 }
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
  }
];
