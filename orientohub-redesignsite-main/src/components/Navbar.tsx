import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_BRAND } from "../data/orientohub";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-2 items-center px-6 md:grid-cols-3 lg:px-10">
        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#topo" className="flex items-center md:justify-center" aria-label="OrientoHub Início">
          <img src={SITE_BRAND.logoUrl} alt={SITE_BRAND.name} className="h-6 w-auto md:h-7" />
        </a>

        <div className="hidden items-center justify-end gap-6 md:flex">
          <a
            href={`${SITE_BRAND.siteUrl}/entrar`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Entrar
          </a>
          <a
            href={SITE_BRAND.consultoriaUrl}
            target="_blank"
            rel="noreferrer"
            className="border-b border-foreground/45 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Falar com a gente
          </a>
        </div>

        <div className="flex justify-end md:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary/50"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-border pt-4">
              <a
                href={`${SITE_BRAND.siteUrl}/entrar`}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Entrar
              </a>
              <a
                href={SITE_BRAND.consultoriaUrl}
                target="_blank"
                rel="noreferrer"
                className="border-b border-primary pb-0.5 text-sm font-medium text-primary"
              >
                Falar com a gente
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
