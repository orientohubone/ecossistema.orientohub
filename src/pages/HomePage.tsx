import Seo, { organizationSchema } from '../components/Seo';
import { EcosystemSection } from '../components/home/EcosystemSection';
import { HeroSection } from '../components/home/HeroSection';
import { ProofAndFooter } from '../components/home/ProofAndFooter';

const HomePage = () => (
  <>
    <Seo
      title="OrientoHub — Tire sua ideia do papel"
      description="Sem clareza para decidir e apoio para executar, boas oportunidades ficam no papel. Conheça o ecossistema OrientoHub."
      path="/"
      jsonLd={[
        organizationSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'OrientoHub',
          url: 'https://orientohub.com.br/',
          inLanguage: 'pt-BR',
        },
      ]}
    />
    <div className="redesign-site bg-background text-foreground">
      <HeroSection />
      <EcosystemSection />
      <ProofAndFooter />
    </div>
  </>
);

export default HomePage;
