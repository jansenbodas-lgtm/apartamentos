/* =========================================================================
   CONFIGURAÇÃO GERAL
   -------------------------------------------------------------------------
   whatsapp      → número que recebe as conversas (só dígitos, com 55 + DDD)
   crmEndpoint   → URL do Web App do Google Apps Script (ver crm/README.md).
                   Vazio = os leads ficam no banco do Artifact (claude.ai)
                   ou, fora dele, no navegador (modo teste).
   crmToken      → chave usada pela tela de CRM para ler os leads do endpoint.
   ========================================================================= */
window.CONFIG = {
  marca: "Barra Imóveis",
  whatsapp: "5521999999999",
  crmEndpoint: "",
  crmToken: ""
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
  { id: "2q",        label: "2 quartos" },
  { id: "3q",        label: "3 quartos" },
  { id: "4q",        label: "4 quartos" },
  { id: "garden",    label: "Garden" },
  { id: "cobertura", label: "Cobertura" }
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
    capa: "img/we-hero.jpg",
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
    capa: "img/ox-hero.jpg",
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
  }
];
