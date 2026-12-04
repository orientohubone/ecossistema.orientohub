import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, MousePointerClick } from "lucide-react";
import { DIGITAL_PLATFORMS, HERO_STATES } from "../../data/homepage";
import HeroLeadDialog from "../HeroLeadDialog";

export function HeroSection() {
  const [modeIndex, setModeIndex] = useState(0);
  const [leadDialogOpen, setLeadDialogOpen] = useState(false);
  const active = HERO_STATES[modeIndex] ?? HERO_STATES[0];

  if (!active) return null;

  const isValidated = modeIndex === 1;

  return (
    <>
    <section id="topo" className="relative overflow-hidden arch-grid bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_55%_45%_at_50%_18%,oklch(0.942_0.205_106/0.075),transparent_72%)]"
      />

      {/* Micro-traços arquitetônicos nas colunas da grade */}
      <span aria-hidden="true" className="pointer-events-none absolute top-[34%] left-[14%] hidden h-6 w-px bg-primary/50 animate-line-drift lg:block" />
      <span aria-hidden="true" style={{ animationDelay: "1.4s" }} className="pointer-events-none absolute top-[58%] left-[22%] hidden h-8 w-px bg-foreground/30 animate-line-drift lg:block" />
      <span aria-hidden="true" style={{ animationDelay: "0.7s" }} className="pointer-events-none absolute top-[38%] right-[16%] hidden h-5 w-px bg-primary/40 animate-line-drift lg:block" />
      <span aria-hidden="true" style={{ animationDelay: "2.2s" }} className="pointer-events-none absolute top-[62%] right-[24%] hidden h-7 w-px bg-foreground/25 animate-line-drift lg:block" />

      <div className="relative mx-auto flex min-h-[min(calc(100svh-5rem),780px)] max-w-7xl flex-col justify-between px-6 pt-14 pb-10 sm:pt-20 lg:px-10">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <p className="animate-hero-rise text-[11px] font-medium tracking-[0.26em] text-muted-foreground uppercase sm:text-xs">
            Estratégia, inovação &amp; construção
          </p>

          <h1 style={{ animationDelay: "90ms" }} className="animate-hero-rise mt-7 flex flex-col items-center font-display tracking-[-0.035em] text-foreground">
            <span className="inline-flex items-center gap-3 text-3xl font-semibold sm:gap-4 sm:text-5xl lg:text-[3.5rem]">
              <span>Tire sua ideia</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_28px_oklch(0.942_0.205_106/0.35)] sm:h-12 sm:w-12">
                <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
              </span>
            </span>

            <span className="mt-1 inline-flex flex-wrap items-center justify-center text-6xl leading-[1.02] font-bold sm:text-8xl lg:text-[6.75rem]">
              <span>d</span>
              <button
                type="button"
                role="switch"
                aria-checked={isValidated}
                aria-label={`Alternar foco entre direção e validação. Atual: ${active.word}`}
                onClick={() => setModeIndex((i) => (i === 0 ? 1 : 0))}
                className="group relative mx-1.5 inline-flex h-[0.62em] w-[1.32em] cursor-pointer items-center rounded-full border-[0.07em] border-primary bg-primary/12 p-[0.07em] align-middle shadow-[0_0_32px_oklch(0.942_0.205_106/0.28)] transition-all duration-300 hover:shadow-[0_0_44px_oklch(0.942_0.205_106/0.42)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:mx-2.5"
              >
                <span
                  className={`block h-[0.4em] w-[0.4em] rounded-full bg-foreground shadow-sm transition-transform duration-300 ease-out ${
                    isValidated ? "translate-x-[0.65em] bg-primary" : "translate-x-0"
                  }`}
                />
              </button>
              <span>papel</span>
            </span>

            <span className="mt-2 inline-flex items-center gap-2.5 text-2xl font-medium text-foreground/90 sm:gap-3 sm:text-4xl lg:text-[2.65rem]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-primary sm:h-9 sm:w-9">
                <MousePointerClick className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span key={active.subline} className="animate-in fade-in duration-300">
                {active.subline}
              </span>
            </span>
          </h1>

          <p
            key={active.description}
            style={{ animationDelay: "180ms" }}
            className="animate-hero-rise mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {active.description}
          </p>

          <div style={{ animationDelay: "260ms" }} className="animate-hero-rise mt-10 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setLeadDialogOpen(true)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-[0_12px_36px_-10px_oklch(0.942_0.205_106/0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              Quero destravar minha ideia
            </button>
            <a
              href="#ecossistema"
              className="border-b border-muted-foreground/45 pb-0.5 text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              Conhecer o ecossistema
            </a>
          </div>
        </div>

        <div style={{ animationDelay: "360ms" }} className="animate-hero-rise relative mt-16 flex flex-col items-center justify-between gap-8 pt-7 sm:mt-20 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-start">
            {DIGITAL_PLATFORMS.map((platform) => (
              <span
                key={platform.name}
                className="font-display text-sm font-medium tracking-tight text-muted-foreground/65 transition-colors hover:text-foreground"
              >
                {platform.name}
              </span>
            ))}
          </div>

          <a
            href="#digital"
            aria-label="Rolar para conhecer onde atuamos"
            className="group relative hidden h-24 w-24 shrink-0 items-center justify-center md:inline-flex"
          >
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full text-muted-foreground/65 transition-colors group-hover:text-primary animate-slow-spin"
            >
              <defs>
                <path
                  id="orientohub-stamp"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text className="fill-current text-[9.5px] font-medium tracking-[0.22em] uppercase">
                <textPath href="#orientohub-stamp">
                  TIRE SUA IDEIA DO PAPEL · ORIENTOHUB ·
                </textPath>
              </text>
            </svg>
            <ArrowDownLeft className="absolute h-4 w-4 text-foreground transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary" />
          </a>
        </div>
      </div>
    </section>
    <HeroLeadDialog open={leadDialogOpen} onClose={() => setLeadDialogOpen(false)} />
    </>
  );
}
