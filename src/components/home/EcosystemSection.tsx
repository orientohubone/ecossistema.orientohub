import { ArrowUpRight } from "lucide-react";
import instagramArtwork from "../../assets/log-instagram.jpg";
import tiktokArtwork from "../../assets/log-tiktok.jpg";
import shopeeArtwork from "../../assets/log-shopee.jpg";
import googleArtwork from "../../assets/log-google.jpg";
import mercadoLivreArtwork from "../../assets/log-mercadolivre.jpeg";
import metaArtwork from "../../assets/log-meta.jpg";
import nucleusArtwork from "../../assets/img-nucleo.jpg";
import brainArtwork from "../../assets/img-cerebro.jpg";
import lampArtwork from "../../assets/im-lampada.jpg";
import rocketArtwork from "../../assets/img-foguete.jpg";
import { Reveal } from "./Reveal";
import { Link } from "react-router-dom";
import {
  DIGITAL_PLATFORMS,
} from "../../data/homepage";
import PortfolioCard from "../PortfolioCard";
import EcosystemCarousel from "../EcosystemCarousel";

const platformArtworkByName: Record<string, string> = {
  Instagram: instagramArtwork,
  TikTok: tiktokArtwork,
  Shopee: shopeeArtwork,
  "Mercado Livre": mercadoLivreArtwork,
  Google: googleArtwork,
  Meta: metaArtwork,
};

export function EcosystemSection() {
  return (
    <>
      {/* Sua empresa no digital */}
      <section id="digital" className="bg-background py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
                Sua empresa no digital
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Trabalhamos onde o seu negócio acontece.
              </h2>
            </Reveal>
            <Reveal delay={110} className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Estratégia e execução conectadas às principais plataformas de presença,
                conteúdo, anúncios e vendas digitais.
              </p>
              <Link
                to="/servicos"
                className="mt-5 inline-flex items-center gap-1.5 border-b border-foreground/35 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Conhecer nossos serviços
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-4 max-sm:mt-10 max-sm:gap-3">
            {DIGITAL_PLATFORMS.map((platform, idx) => (
              <Reveal key={platform.name} delay={idx * 60} className="flex w-full justify-center">
                <PortfolioCard
                  title={platform.name}
                  subtitle={platform.role}
                  imageSrc={platformArtworkByName[platform.name]}
                  imageAlt={`Marca ${platform.name}`}
                  href="/servicos"
                  highlighted={platform.name === "Google"}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EcosystemCarousel
        title="Do serviço ao ecossistema."
        description="A OrientoHub nasceu prestando serviços. Hoje, essa mesma raiz conecta o núcleo de serviços à plataforma, aos MVPs e às verticais que ampliam o ecossistema."
        image="/movimento-orientohub.png"
        items={[
          {
            title: "Núcleo",
            tag: "Estratégia · Inovação · Marketing · Construção",
            description: "A origem da OrientoHub: serviços de estratégia, inovação e construção que deram início ao ecossistema.",
            image: nucleusArtwork,
          },
          {
            title: "Plataforma",
            tag: "Ideação · Validação · Tração · Escala",
            description: "Ferramentas integrativas para organizar decisões e executar seus projetos de forma ágil.",
            image: lampArtwork,
          },
          {
            title: "MVPs",
            tag: "Humansys · Intentia · Forgether · Penttia",
            description: "Soluções proprietárias em ideação e construção contínua dentro do ecossistema.",
            image: rocketArtwork,
          },
          {
            title: "Verticais",
            tag: "Educação · Inovação · Negócios",
            description: "Iniciativas dedicadas a fomentar inovação, educação prática e empreendedorismo.",
            image: brainArtwork,
          },
        ]}
      />
    </>
  );
}
