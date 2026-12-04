import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import {
  DIGITAL_PLATFORMS,
  ECOSYSTEM_PILLARS,
  SITE_BRAND,
} from "../data/orientohub";

export function EcosystemSection() {
  return (
    <>
      {/* Sua empresa no digital */}
      <section id="digital" className="border-b border-border/70 py-24 sm:py-28">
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
              <a
                href={`${SITE_BRAND.siteUrl}/servicos`}
                className="mt-5 inline-flex items-center gap-1.5 border-b border-foreground/35 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Conhecer nossos serviços
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {DIGITAL_PLATFORMS.map((platform, idx) => (
              <Reveal
                key={platform.name}
                delay={idx * 65}
                className="group flex h-full flex-col justify-between bg-background p-6 transition-colors duration-200 hover:bg-card"
              >
                <span className="font-mono text-[11px] text-muted-foreground/55">
                  0{idx + 1}
                </span>
                <div className="mt-10">
                  <p className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {platform.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {platform.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ecossistema */}
      <section id="ecossistema" className="border-b border-border/70 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
              Ecossistema
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Do serviço ao ecossistema.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A OrientoHub nasceu prestando serviços. Hoje, essa mesma raiz conecta o núcleo
              de serviços à plataforma, aos MVPs e às verticais que ampliam o ecossistema.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
            {ECOSYSTEM_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 90} className="bg-background">
                <a
                  href={pillar.href}
                  className="group flex h-full flex-col justify-between bg-background p-8 transition-colors duration-200 hover:bg-card sm:p-10"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-widest text-primary/80">
                        {pillar.number}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
                    <p className="text-xs text-muted-foreground/85">
                      {pillar.items.join(" · ")}
                    </p>
                    <span className="text-xs font-medium text-foreground/80 transition-colors group-hover:text-primary">
                      {pillar.action}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Orienta+ — Consultoria gratuita */}
          <Reveal delay={120} className="mt-10 overflow-hidden rounded-2xl border border-orienta-border bg-orienta p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-[11px] font-medium tracking-[0.22em] text-primary/90 uppercase">
                  Orienta+ · Consultoria gratuita
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Ficou em dúvida sobre a nossa estrutura, serviços ou como operamos?
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/75 sm:text-base">
                  Em vez de se perder entre páginas, camadas e possibilidades, converse com a
                  gente. A Orienta+ é uma orientação gratuita para empreendedores encontrarem
                  o próximo passo certo.
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={SITE_BRAND.consultoriaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  Quero uma orientação
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
