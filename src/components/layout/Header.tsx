import { Link } from 'react-router-dom';
import { CardNav, type CardNavItem } from './CardNav';
import { NAV_GROUPS, SITE_BRAND } from '../../data/homepage';

const cardItems: CardNavItem[] = [
  {
    ...NAV_GROUPS[0],
    description: 'Estratégia, ferramentas e planos para tirar projetos do papel.',
  },
  {
    ...NAV_GROUPS[1],
    description: 'Conheça a estrutura, a história e as conexões da OrientoHub.',
  },
  {
    ...NAV_GROUPS[2],
    description: 'Ideias, aprendizados e conteúdos para empreendedores.',
  },
];

const Header = () => (
  <header className="sticky top-4 z-40 px-4 sm:px-6">
    <CardNav
      logo={SITE_BRAND.logoUrl}
      logoAlt="OrientoHub — início"
      logoHref="/"
      items={cardItems}
      cta={{ label: 'Entrar', href: '/entrar' }}
      linkComponent={Link}
      maxWidth={880}
    />
  </header>
);

export default Header;
