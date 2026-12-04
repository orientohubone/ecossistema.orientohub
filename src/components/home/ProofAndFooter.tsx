import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLIENT_LOGOS } from '../../data/homepage';
import { Reveal } from './Reveal';
import { BounceCards } from './BounceCards';
import founderImage from '../../assets/founder.jpg';

export function ProofAndFooter() {
  const [activeClient, setActiveClient] = useState(-1);

  return (
    <>
      <section id="clientes" className="overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20" aria-labelledby="clients-title">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/65">Clientes atendidos</p>
              <h2 id="clients-title" className="mt-3 text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
                Marcas que fizeram parte do nosso trabalho.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Uma seleção de clientes que já atendemos em projetos pontuais ou relações recorrentes e que fazem parte da nossa história.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={140} direction="none" className="mt-8 flex flex-col items-center">
          <BounceCards
            images={CLIENT_LOGOS.map((client) => ({ src: client.logo, alt: client.name, scale: client.logoScale, outline: client.logoOutline }))}
            containerWidth={1120}
            containerHeight={300}
            cardSize={190}
            spread={86}
            rotation={6}
            pushDistance={44}
            hoverScale={1.08}
            bounciness={0.45}
            animationDelay={0.1}
            animationStagger={0.035}
            borderWidth={5}
            borderColor="#ffffff"
            radius={16}
            activeIndex={activeClient}
            onCardClick={setActiveClient}
          />
          <Link
              to="/servicos"
              className="-mt-1 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-gradient-to-b from-[#191919] via-[#080808] to-black px-5 py-2 text-sm font-medium text-white shadow-lg shadow-black/30 backdrop-blur-xl transition hover:border-[#FFF200]/70 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black"
            >
              Nossas soluções
              <ArrowRight className="h-3.5 w-3.5 text-[#FFF200]" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      <section id="founder" className="relative isolate overflow-hidden bg-background py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[58%] lg:w-[50%]">
          <img src={founderImage} alt="Fernando Ramalho gravando conteúdo para a OrientoHub" loading="lazy" className="h-full w-full object-cover object-[center_55%] opacity-60 sm:opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
        </div>
        <div className="relative mx-auto grid max-w-7xl px-6 lg:grid-cols-12 lg:px-10">
          <Reveal direction="left" className="max-w-xl lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">O Founder</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Criado por quem vive o ecossistema.</h2>
            <p className="mt-6 font-display text-xl font-semibold text-primary">Fernando Ramalho</p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Empreendedor, inovador e construtor de ecossistemas. Fernando trabalha para aproximar estratégia e execução e ajudar empreendedores a transformar intenção em projetos concretos.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-7">
              <a href="https://www.instagram.com/fernando.ramalhooficial/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border-b border-foreground/35 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
                Conheça Fernando <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link to="/sobre" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                Sobre a OrientoHub <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
