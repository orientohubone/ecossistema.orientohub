import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Check, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FOOTER_LEGAL, FOOTER_NAV, SITE_BRAND } from '../../data/homepage';

export function HomeFooter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');

    try {
      const { newsletterService } = await import('../../services/newsletterService');
      const result = await newsletterService.subscribe(email);
      if (result.success) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <footer className="border-t border-white/[0.035] bg-background py-12 sm:py-16">
      <div className="mx-auto mb-12 grid max-w-7xl gap-6 border-b border-white/[0.035] px-6 pb-10 md:grid-cols-2 md:items-center lg:px-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-primary">Ideias em movimento</p>
          <h2 className="mt-2 text-xl font-semibold text-[#dce1e8]">Conteúdo para fazer suas ideias avançarem.</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#8994a2]">Estratégia, validação e aprendizados práticos no seu e-mail.</p>
        </div>
        {status === 'success' ? (
          <p className="flex items-center gap-2 text-sm text-[#c4cbd4]"><Check className="h-4 w-4 text-primary" /> Inscrição registrada. Até a próxima edição.</p>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 min-[390px]:flex-row">
            <input type="email" required value={email} onChange={(event) => { setEmail(event.target.value); if (status === 'error') setStatus('idle'); }} placeholder="Seu melhor e-mail" aria-label="Seu endereço de e-mail" disabled={status === 'loading'} className="min-w-0 flex-1 rounded-full border border-white/[0.07] bg-transparent px-5 py-3 text-sm text-[#dce1e8] placeholder:text-[#6f7b8a] focus:border-primary focus:outline-none disabled:opacity-60" />
            <button type="submit" disabled={status === 'loading'} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-black transition hover:brightness-105 disabled:opacity-60">
              {status === 'loading' ? 'Inscrevendo…' : 'Inscrever-se'} <ArrowRight className="h-4 w-4" />
            </button>
            {status === 'error' && <p className="text-xs text-red-300 sm:absolute sm:mt-14">Não foi possível concluir. Tente novamente.</p>}
          </form>
        )}
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 px-6 sm:gap-x-8 sm:gap-y-10 md:grid-cols-12 md:gap-10 lg:px-10">
        <div className="col-span-2 md:col-span-4">
          <Link to="/" aria-label="OrientoHub — início">
            <img src={SITE_BRAND.logoUrl} alt={SITE_BRAND.name} className="h-6 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8994a2]">
            Estratégia, inovação e execução para tirar boas ideias do papel.
          </p>
          <div className="mt-5 flex items-center gap-4 text-[#8994a2]">
            <a href="https://www.linkedin.com/in/fernandoramalhooficial/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-[#dce1e8]"><Linkedin className="h-4 w-4" /></a>
            <a href="https://instagram.com/orientohub" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-[#dce1e8]"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 md:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#aab4c0]">Navegação</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-[#8994a2]">
            {FOOTER_NAV.map((item) => (
              <li key={item.label}>
                {item.href.startsWith('/') ? (
                  <Link to={item.href} className="transition hover:text-[#dce1e8]">{item.label}</Link>
                ) : (
                  <a href={item.href} className="transition hover:text-[#dce1e8]">{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#aab4c0]">Legal</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#8994a2]">
            {FOOTER_LEGAL.map((item) => (
              <li key={item.label}><Link to={item.href} className="transition hover:text-[#dce1e8]">{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#aab4c0]">Contato</h2>
          <a href={`mailto:${SITE_BRAND.email}`} className="mt-4 inline-block break-all text-sm text-[#8994a2] transition hover:text-[#dce1e8]">{SITE_BRAND.email}</a>
          <p className="mt-2 text-sm text-[#8994a2]">{SITE_BRAND.phone}</p>
          <a href="https://penttiacybersecurity.vercel.app/" target="_blank" rel="noreferrer" className="mt-5 inline-flex opacity-75 transition-opacity hover:opacity-100" aria-label="Selo de auditoria de cibersegurança Penttia">
            <img src={SITE_BRAND.penttiaSealUrl} alt="Auditoria de cibersegurança Penttia" loading="lazy" decoding="async" className="h-10 w-auto" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-white/[0.035] px-6 pt-5 text-xs text-[#707c8a] sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>© {new Date().getFullYear()} OrientoHub</p>
        <a href="#topo" className="inline-flex items-center gap-1.5 transition hover:text-[#c4cbd4]">Voltar ao topo <ArrowUp className="h-3.5 w-3.5" /></a>
      </div>
    </footer>
  );
}
