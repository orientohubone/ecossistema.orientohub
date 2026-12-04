import type { CSSProperties } from 'react'

export type PortfolioCardProps = {
  title: string
  imageSrc: string
  imageAlt?: string
  subtitle?: string
  href?: string
  highlighted?: boolean
  /** Opcional: posição e tamanho para recortar uma imagem de referência. */
  imageStyle?: CSSProperties
}

const styles = `
  .portfolio-card {
    --card-bg: #151e2a;
    --card-text: #dce1e8;
    --card-muted: #8994a2;
    --card-canvas: #0c121b;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    width: 100%;
    max-width: 230px;
    aspect-ratio: 164 / 201;
    border-radius: 20px;
    background: var(--card-bg);
    color: var(--card-text);
    font-family: Inter, Arial, sans-serif;
    box-sizing: border-box;
  }
  .portfolio-card *, .portfolio-card *::before, .portfolio-card *::after { box-sizing: border-box; }
  .portfolio-card--highlighted { --card-bg: #fff200; --card-text: #0c121b; --card-muted: #424000; }
  .portfolio-card__title {
    position: relative;
    z-index: 1;
    height: 20%;
    display: flex;
    align-items: center;
    margin: 0;
    padding: 0 17px;
    border-bottom: 1px solid rgba(255, 255, 255, .07);
    font-size: 16px;
    line-height: 1.4;
    font-weight: 500;
    letter-spacing: -.03em;
  }
  .portfolio-card__subtitle {
    position: absolute;
    z-index: 1;
    top: 23%;
    left: 17px;
    right: 17px;
    margin: 0;
    color: var(--card-muted);
    font-size: 11px;
    line-height: 1.35;
  }
  .portfolio-card__stack {
    position: absolute;
    inset: 39% 0 0;
    background: var(--card-canvas);
  }
  .portfolio-card__stack::before, .portfolio-card__stack::after {
    content: '';
    position: absolute;
    height: 32%;
    border-radius: 20px 20px 0 0;
    background: #354252;
  }
  .portfolio-card__stack::before { top: -10%; left: 13%; right: 13%; opacity: .6; }
  .portfolio-card__stack::after { top: -5%; left: 7%; right: 7%; }
  .portfolio-card--highlighted .portfolio-card__stack::before,
  .portfolio-card--highlighted .portfolio-card__stack::after { background: #c9be00; }
  .portfolio-card__image {
    position: absolute;
    z-index: 1;
    inset: 0;
    overflow: hidden;
    border-radius: 20px;
    background: #101721;
    -webkit-mask: radial-gradient(circle 34px at 88% 85%, transparent 98%, #000 101%);
    mask: radial-gradient(circle 34px at 88% 85%, transparent 98%, #000 101%);
  }
  .portfolio-card__image img { width: 100%; height: 100%; display: block; object-fit: cover; }
  .portfolio-card__arrow {
    position: absolute;
    z-index: 2;
    right: 0;
    bottom: 0;
    width: 23%;
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--card-bg);
    box-shadow: none;
    color: var(--card-text);
    text-decoration: none;
  }
  .portfolio-card__arrow:focus-visible { outline: 3px solid #fff200; outline-offset: -5px; }
  .portfolio-card__arrow svg { width: 40%; height: 40%; }
  .portfolio-card-demo { display: flex; flex-wrap: wrap; gap: 14px; padding: 28px; background: #202020; }
  .portfolio-card-demo > .portfolio-card { flex: 1 1 170px; }
`

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18 18 6M7 6h11v11" />
    </svg>
  )
}

export default function PortfolioCard({
  title,
  imageSrc,
  imageAlt = '',
  subtitle,
  href,
  highlighted = false,
  imageStyle,
}: PortfolioCardProps) {
  return (
    <article className={`portfolio-card${highlighted ? ' portfolio-card--highlighted' : ''}`}>
      <style>{styles}</style>
      <h2 className="portfolio-card__title">{title}</h2>
      {subtitle && <p className="portfolio-card__subtitle">{subtitle}</p>}
      <div className="portfolio-card__stack">
        <div className="portfolio-card__image">
          <img src={imageSrc} alt={imageAlt} style={imageStyle} />
        </div>
      </div>
      {href ? (
        <a className="portfolio-card__arrow" href={href} aria-label={`Conhecer serviços de ${title}`}>
          <Arrow />
        </a>
      ) : (
        <span className="portfolio-card__arrow" aria-hidden="true"><Arrow /></span>
      )}
    </article>
  )
}

const referenceImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/componente%20cards-QirMy7y3g0EwvHk309Aggeo62CZjKe.jpg'

function referenceCrop(left: string): CSSProperties {
  return { position: 'absolute', width: '353.05%', maxWidth: 'none', height: 'auto', top: '-87%', left }
}

/** Exemplo visual usando recortes da imagem fornecida como referência. */
export function PortfolioCardsExample() {
  return (
    <div className="portfolio-card-demo">
      <PortfolioCard title="UI/UX Design" imageSrc={referenceImage} imageStyle={referenceCrop('-20.73%')} />
      <PortfolioCard title="Web Design" imageSrc={referenceImage} imageStyle={referenceCrop('-126.83%')} highlighted />
      <PortfolioCard title="Landing Page" imageSrc={referenceImage} imageStyle={referenceCrop('-232.32%')} />
    </div>
  )
}
