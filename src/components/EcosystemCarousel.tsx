'use client'

import { useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

export type EcosystemCard = {
  title: string
  tag: string
  description: string
  image?: string
}

type FourCards = [EcosystemCard, EcosystemCard, EcosystemCard, EcosystemCard]

type EcosystemCarouselProps = {
  items?: FourCards
  title?: string
  description?: string
  image?: string
}

const defaultItems: FourCards = [
  { title: 'Núcleo', tag: 'Estratégia · Inovação · Construção', description: 'A origem da OrientoHub: serviços de estratégia, inovação e construção que deram início ao ecossistema.' },
  { title: 'Plataforma', tag: 'Ideação · Validação · Escala', description: 'Ferramentas integrativas para organizar decisões e executar seus projetos de forma ágil.' },
  { title: 'MVPs', tag: 'Ideias que ganham vida', description: 'Soluções proprietárias em ideação e construção contínua dentro do ecossistema.' },
  { title: 'Verticais', tag: 'Educação · Inovação · Negócios', description: 'Iniciativas dedicadas a fomentar inovação, educação prática e empreendedorismo.' },
]

const positions = [
  { left: '16%', y: '48px', rotation: '-16deg', z: 1 },
  { left: '39%', y: '0px', rotation: '-5deg', z: 3 },
  { left: '62%', y: '0px', rotation: '5deg', z: 2 },
  { left: '85%', y: '48px', rotation: '16deg', z: 1 },
]

export default function EcosystemCarousel({
  items = defaultItems,
  title = 'Do serviço ao ecossistema.',
  description = 'A OrientoHub nasceu prestando serviços. Hoje, essa mesma raiz conecta ideias, soluções e pessoas.',
  image = '/ecosystem.png',
}: EcosystemCarouselProps) {
  const [active, setActive] = useState(0)
  const previous = () => setActive((current) => (current + items.length - 1) % items.length)
  const next = () => setActive((current) => (current + 1) % items.length)

  return (
    <section id="ecossistema" className="ecosystem-carousel" aria-label="Ecossistema">
      <header className="ecosystem-intro">
        <span className="ecosystem-eyebrow">Ecossistema</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </header>

      <div className="ecosystem-controls" aria-label="Navegação dos cards">
        <button type="button" onClick={previous} aria-label="Card anterior"><ArrowLeft aria-hidden="true" /></button>
        <button type="button" onClick={next} aria-label="Próximo card"><ArrowRight aria-hidden="true" /></button>
      </div>

      <div className="ecosystem-stage" aria-label="Áreas do ecossistema">
        {items.map((item, index) => {
          const position = positions[(index - active + items.length + 1) % items.length]
          const style = {
            '--left': position.left,
            '--y': position.y,
            '--rotation': position.rotation,
            '--z': position.z,
          } as CSSProperties
          return (
            <button
              key={`${index}-${item.title}`}
              type="button"
              className="ecosystem-card"
              style={style}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <span className="ecosystem-card-image" aria-hidden="true" style={{ backgroundImage: `linear-gradient(180deg, rgba(12,18,28,.14) 2%, rgba(12,18,28,.42) 43%, rgba(12,18,28,.96) 100%), url(${JSON.stringify(item.image || image)})` }} />
              <span className="ecosystem-card-inner">
                <span className="ecosystem-card-top">
                  <span className="ecosystem-card-arrow" aria-hidden="true"><ArrowUpRight /></span>
                </span>
                <span>
                  <span className="ecosystem-card-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="ecosystem-card-title">{item.title}</span>
                  <span className="ecosystem-card-tag">{item.tag}</span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="ecosystem-detail" aria-live="polite" aria-atomic="true">
        <div>
          <span className="ecosystem-detail-label">Conheça o ecossistema</span>
          <h3>{items[active].title}</h3>
          <p>{items[active].description}</p>
          <a className="ecosystem-detail-link" href="/ecossistema">Acessar página do ecossistema <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <span className="ecosystem-count"><strong>{String(active + 1).padStart(2, '0')}</strong> / 04</span>
      </div>
      <p className="ecosystem-footnote">Selecione um card para conhecer cada frente.</p>
      <style>{styles}</style>
    </section>
  )
}

const styles = `
.ecosystem-carousel{--eco-bg:#0c121c;--eco-panel:#131c27;--eco-text:#e7ebf0;--eco-muted:#aab4c3;--eco-accent:#f4ed08;--eco-line:#303943;box-sizing:border-box;max-width:1440px;margin:auto;padding:64px 24px 30px;overflow:hidden;background:var(--eco-bg);color:var(--eco-text);font-family:'DM Sans',Arial,sans-serif}
.ecosystem-carousel *{box-sizing:border-box}
.ecosystem-intro{text-align:center;max-width:660px;margin:0 auto}
.ecosystem-eyebrow{display:inline-block;border:1px solid var(--eco-line);border-radius:100px;padding:7px 13px;color:var(--eco-muted);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
.ecosystem-intro h2{font-size:clamp(34px,5vw,60px);letter-spacing:-.055em;line-height:1.04;margin:23px 0 14px;text-wrap:balance}
.ecosystem-intro p{font-size:16px;line-height:1.55;color:var(--eco-muted);max-width:540px;margin:0 auto;text-wrap:pretty}
.ecosystem-controls{display:flex;justify-content:center;gap:7px;margin-top:25px}
.ecosystem-controls button{display:grid;width:43px;height:34px;place-items:center;border:0;border-radius:100px;background:var(--eco-accent);color:var(--eco-bg);cursor:pointer}
.ecosystem-controls button svg{width:18px;height:18px}
.ecosystem-controls button:hover{filter:brightness(.9)}
.ecosystem-carousel button:focus-visible{outline:3px solid var(--eco-text);outline-offset:4px}
.ecosystem-stage{position:relative;height:420px;max-width:1050px;margin:17px auto 0}
.ecosystem-card{position:absolute;top:66px;left:var(--left);width:clamp(205px,25vw,270px);aspect-ratio:1;border:1px solid rgba(231,235,240,.2);border-radius:28px;background:var(--eco-panel);color:var(--eco-text);padding:0;overflow:hidden;text-align:left;cursor:pointer;transform:translateX(-50%) translateY(var(--y)) rotate(var(--rotation));transition:transform .5s cubic-bezier(.2,.7,.2,1),left .5s cubic-bezier(.2,.7,.2,1),box-shadow .3s;box-shadow:0 18px 45px rgba(0,0,0,.25);z-index:var(--z)}
.ecosystem-card:hover{transform:translateX(-50%) translateY(calc(var(--y) - 8px)) rotate(var(--rotation))}
.ecosystem-card-image{position:absolute;inset:0;background-position:center;background-size:cover;transform:scale(1.03)}
.ecosystem-card-inner{position:absolute;inset:0;padding:19px;display:flex;flex-direction:column;justify-content:space-between}
.ecosystem-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.ecosystem-card-number{display:block;margin-bottom:5px;color:var(--eco-accent);font-family:monospace;font-size:11px;font-weight:700;letter-spacing:.14em}
.ecosystem-card-arrow{width:34px;height:34px;display:grid;place-items:center;flex-shrink:0;border-radius:50%;background:var(--eco-text);color:var(--eco-bg)}
.ecosystem-card-arrow svg{width:18px;height:18px}
.ecosystem-card-title{display:block;font-size:28px;letter-spacing:-.04em;font-weight:700}
.ecosystem-card-tag{display:block;margin-top:6px;color:var(--eco-text);font-size:12px;line-height:1.4;opacity:.8}
.ecosystem-card[aria-pressed=true]{border-color:var(--eco-accent)}
.ecosystem-card[aria-pressed=true] .ecosystem-card-arrow{background:var(--eco-accent)}
.ecosystem-detail{display:flex;align-items:center;justify-content:space-between;gap:24px;max-width:800px;min-height:108px;margin:0 auto;border-top:1px solid var(--eco-line);padding:24px 0}
.ecosystem-detail-label{color:var(--eco-accent);font-size:11px;letter-spacing:.14em;text-transform:uppercase;font-weight:700}
.ecosystem-detail h3{margin:6px 0 4px;font-size:22px;letter-spacing:-.03em}
.ecosystem-detail p{margin:0;max-width:590px;color:var(--eco-muted);font-size:14px;line-height:1.5}
.ecosystem-detail-link{display:inline-flex;align-items:center;gap:6px;margin-top:12px;color:var(--eco-accent);font-size:12px;font-weight:700;text-decoration:none;transition:color .2s,opacity .2s}
.ecosystem-detail-link:hover{opacity:.78}
.ecosystem-detail-link svg{width:14px;height:14px}
.ecosystem-count{color:var(--eco-muted);font-size:12px;white-space:nowrap}
.ecosystem-count strong{color:var(--eco-text)}
.ecosystem-footnote{text-align:center;color:var(--eco-muted);font-size:12px;margin:18px 0 0}
@media(max-width:650px){.ecosystem-carousel{padding:45px 16px 24px}.ecosystem-intro h2{font-size:38px}.ecosystem-intro p{font-size:14px}.ecosystem-stage{height:330px;width:calc(100% + 90px);margin-left:-45px}.ecosystem-card{width:175px;top:45px;border-radius:22px}.ecosystem-card-inner{padding:14px}.ecosystem-card-title{font-size:21px}.ecosystem-card-tag{font-size:11px}.ecosystem-card-arrow{width:29px;height:29px}.ecosystem-detail{align-items:flex-start}.ecosystem-detail p{font-size:13px}.ecosystem-footnote{display:none}}
@media(prefers-reduced-motion:reduce){.ecosystem-card{transition:none}}
`
