export const SITE_BRAND = {
  name: "OrientoHub",
  logoUrl: "/orientohub-dark.png",
  penttiaSealUrl: "/selo-penttia.png",
  siteUrl: "https://orientohub.com.br",
  consultoriaUrl: "https://consultoria.orientohub.com.br/",
  email: "fernando@orientohub.com.br",
  phone: "+55 (14) 99861-8547",
  location: "Pompeia, Brasil",
  version: "v3.0.0",
};

export const NAV_GROUPS = [
  {
    label: "Soluções",
    links: [
      { label: "Serviços", href: "/servicos" },
      { label: "Plataforma", href: "/plataforma" },
      { label: "Planos", href: "/planos" },
    ],
  },
  {
    label: "Ecossistema",
    links: [
      { label: "Visão geral", href: "/ecossistema" },
      { label: "Sobre", href: "/sobre" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Parceiros", href: "/parceiros" },
    ],
  },
  {
    label: "Conteúdo",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Novidades", href: "/novidades" },
      { label: "Glossário", href: "/glossario" },
      { label: "Academy", href: "/academy" },
    ],
  },
];

export const HERO_STATES = [
  {
    word: "direção",
    subline: "com direção e execução",
    description:
      "Sem clareza para decidir e apoio para executar, boas oportunidades ficam no papel. Nós ajudamos você a tirá-las de lá.",
  },
  {
    word: "validação",
    subline: "com método e validação",
    description:
      "Estruturamos estratégia, testes reais e construção ágil para transformar hipóteses em projetos que funcionam no mercado.",
  },
];

export const DIGITAL_PLATFORMS = [
  { name: "Instagram", role: "Presença & conteúdo" },
  { name: "TikTok", role: "Alcance orgânico" },
  { name: "Shopee", role: "Canal de vendas" },
  { name: "Mercado Livre", role: "Marketplace" },
  { name: "Google", role: "Busca & performance" },
  { name: "Meta", role: "Anúncios & escala" },
];

export const ECOSYSTEM_PILLARS = [
  {
    number: "01",
    title: "Núcleo",
    description:
      "A origem da OrientoHub: serviços de estratégia, inovação e construção que deram início ao ecossistema.",
    items: ["Estratégia", "Inovação", "Marketing", "Construção"],
    action: "Explorar o núcleo",
      href: "/ecossistema#nucleo",
  },
  {
    number: "02",
    title: "Plataforma",
    description:
      "Ferramentas integrativas para organizar decisões e executar seus projetos de forma ágil.",
    items: ["Ideação", "Validação", "Tração", "Escala"],
    action: "Explorar a plataforma",
      href: "/plataforma",
  },
  {
    number: "03",
    title: "MVPs",
    description:
      "Soluções proprietárias em ideação e construção contínua dentro do ecossistema.",
    items: ["Humansys", "Intentia", "Forgether", "Penttia"],
    action: "Seja um cofounder",
      href: "/ecossistema#mvps",
  },
  {
    number: "04",
    title: "Verticais",
    description:
      "Iniciativas dedicadas a fomentar inovação, educação prática e empreendedorismo.",
    items: ["Academy", "Expertise", "Ventures", "Orientados"],
    action: "Ver iniciativas",
      href: "/ecossistema#verticais",
  },
];

export const CLIENT_LOGOS: Array<{ name: string; logo: string; logoScale?: number; logoOutline?: boolean }> = [
  { name: "Nando Barbearia", logo: "/logos-clientes/logo-barbearia.png" },
  { name: "Jéssica Antunes · Massoterapia", logo: "/logos-clientes/logo jessica - figurinha (1).png" },
  { name: "Templo Nacional de Missões", logo: "/logos-clientes/LOGO-TNM.png", logoScale: 1.4 },
  { name: "Acácias Imóveis", logo: "/logos-clientes/LOGO-ACACIAS.png", logoScale: 1.35 },
  { name: "FK Marcenaria", logo: "/logos-clientes/FK-MARCENARIA.png" },
  { name: "Complep · Conselho de Pastores", logo: "/logos-clientes/logo-complep.png", logoScale: 1.4 },
  { name: "Start Resgate", logo: "/logos-clientes/logo-startresgate.png", logoScale: 0.9, logoOutline: true },
  { name: "Venda Simples", logo: "/logos-clientes/VENDASIMPLES.png" },
  { name: "Breda's Sistemas", logo: "/logos-clientes/logo-bredas.webp" },
  { name: "ALK Soluções Financeiras", logo: "/logos-clientes/Logo ALK Dourado em Fundo Branco.png", logoScale: 1.4 },
  { name: "Oral MS · Prótese Dentária", logo: "/logos-clientes/logo.jpeg" },
];

export const FOOTER_NAV = [
  { label: "Início", href: "#topo" },
  { label: "Sobre", href: "/sobre" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Ecossistema", href: "#ecossistema" },
  { label: "Nossos parceiros", href: "/parceiros" },
  { label: "Planos", href: "/planos" },
  { label: "Blog", href: "/blog" },
  { label: "Glossário", href: "/glossario" },
  { label: "Academy", href: "/academy" },
];

export const FOOTER_LEGAL = [
  { label: "Termos de Serviço", href: "/termos" },
  { label: "Política de Privacidade", href: "/privacidade" },
  { label: "Política de Cookies", href: "/cookies" },
];
