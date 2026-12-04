import { useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import {
  CLIENT_LOGOS,
  FOOTER_LEGAL,
  FOOTER_NAV,
  SITE_BRAND,
} from "../data/orientohub";

export function ProofAndFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  }

  const marqueeClients = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <>
      {/* Clientes atendidos — assinatura amarela refinada */}
      <section id="clientes" className="bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-primary-foreground/65 uppercase">
                Clientes atendidos
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
                Marcas que fizeram parte do nosso trabalho.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Uma seleção de clientes que já atendemos em projetos pontuais ou relações
                recorrentes e que fazem parte da nossa história.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={140} direction="none" className="mt-12 overflow-hidden">
          <div className="flex w-max gap-4 px-6 animate-marquee">
            {marqueeClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex w-52 shrink-0 flex-col overflow-hidden rounded-xl border border-primary-foreground/15 bg-background/95 text-foreground"
              >
                <div className="flex h-28 items-center justify-center bg-foreground p-4">
                  <img
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    loading="lazy"
                    className="max-h-16 max-w-[140px] object-contain"
                  />
                </div>
                <div className="px-3.5 py-2.5">
                  <p className="truncate text-xs font-medium text-foreground/90">
                    {client.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* O Founder */}
      <section id="founder" className="overflow-x-clip border-b border-border/70 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
                O Founder
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Criado por quem vive o ecossistema.
              </h2>
            </Reveal>
            <Reveal delay={120} direction="right" className="lg:col-span-7">
              <p className="font-display text-xl font-semibold text-primary">
                Fernando Ramalho
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Empreendedor, inovador e construtor de ecossistemas. Fernando dedica sua vida
                a preparar a próxima geração de founders através de metodologias práticas,
                mentorias intensas e um compromisso genuíno com o sucesso de cada startup que
                passa pelo OrientoHub.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-7">
                <a
                  href="https://www.instagram.com/fernando.ramalhooficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-foreground/35 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Conheça Fernando
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`${SITE_BRAND.siteUrl}/sobre`}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sobre a OrientoHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Fechamento consolidado + Newsletter */}
      <section className="arch-grid border-b border-border/70 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-muted-foreground uppercase">
              Próximos passos
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Sua jornada começa aqui.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Explore a plataforma gratuitamente ou converse com nosso time para tirar
              dúvidas e estruturar o próximo passo do seu projeto.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
              <a
                href={`${SITE_BRAND.siteUrl}/plataforma`}
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Comece grátis
              </a>
              <a
                href={`${SITE_BRAND.siteUrl}/contato`}
                className="border-b border-muted-foreground/45 pb-0.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                Entrar em contato
              </a>
            </div>
          </Reveal>

          <Reveal delay={140} className="mx-auto mt-20 max-w-4xl rounded-2xl border border-border bg-card/70 p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <p className="text-[11px] font-medium tracking-[0.22em] text-primary/85 uppercase">
                  Ideias em movimento
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  Conteúdo para fazer suas ideias avançarem.
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Estratégia, validação, frameworks e aprendizados práticos direto no seu e-mail.
                </p>
              </div>
              <div className="md:col-span-6">
                {status === "subscribed" ? (
                  <div className="flex items-center gap-2.5 rounded-full border border-orienta-border bg-orienta px-5 py-3 text-sm text-foreground">
                    <Check className="h-4 w-4 text-primary" />
                    <span>Inscrição registrada. Até a próxima edição.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 rounded-full border border-border bg-background p-1.5 pl-4 focus-within:border-primary/60">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === "error") setStatus("idle");
                        }}
                        placeholder="seu@email.com.br"
                        aria-label="Seu endereço de e-mail"
                        className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 cursor-pointer rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        Inscrever-se
                      </button>
                    </div>
                    {status === "error" && (
                      <p className="pl-4 text-xs text-destructive">
                        Informe um e-mail válido para se inscrever.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="py-16">
        <Reveal direction="none" className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <img src={SITE_BRAND.logoUrl} alt={SITE_BRAND.name} className="h-6 w-auto" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Um ecossistema para dar direção a ideias, organizar projetos e construir
                soluções.
              </p>
              <div className="mt-6 flex items-center gap-5 text-xs text-muted-foreground">
                <a
                  href="https://www.linkedin.com/in/fernandoramalhooficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
                <a
                  href="https://instagram.com/orientohub"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Navegação
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-muted-foreground">
                {FOOTER_NAV.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="transition-colors hover:text-foreground">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Legal
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {FOOTER_LEGAL.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="transition-colors hover:text-foreground">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Contato
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <a
                    href={`mailto:${SITE_BRAND.email}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {SITE_BRAND.email}
                  </a>
                </li>
                <li>{SITE_BRAND.phone}</li>
                <li>{SITE_BRAND.location}</li>
              </ul>
              <a
                href="https://penttiacybersecurity.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block opacity-75 transition-opacity hover:opacity-100"
              >
                <img
                  src={SITE_BRAND.penttiaSealUrl}
                  alt="Selo de Auditoria de Cybersegurança Penttia"
                  className="h-8 w-auto"
                />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>
              © 2026 OrientoHub · Feito para founders · {SITE_BRAND.version}
            </p>
            <a
              href="#topo"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              Voltar ao topo
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </footer>
    </>
  );
}
