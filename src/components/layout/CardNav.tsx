import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './CardNav.css';

export interface CardNavLink {
  label: string;
  href: string;
}

export interface CardNavItem {
  label: string;
  description: string;
  links: CardNavLink[];
}

interface CardNavProps {
  items: CardNavItem[];
  logo: string;
  logoAlt: string;
  logoHref?: string;
  cta: CardNavLink;
  linkComponent?: ElementType;
  maxWidth?: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;

export function CardNav({
  items,
  logo,
  logoAlt,
  logoHref = '/',
  cta,
  linkComponent: LinkComponent = 'a',
  maxWidth = 1080,
}: CardNavProps) {
  const contentId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef(0);
  const velocityRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);

  const renderLink = (href: string, className: string, children: ReactNode, onClick?: (event: MouseEvent<HTMLElement>) => void, ariaLabel?: string) => (
    <LinkComponent href={href} to={href} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </LinkComponent>
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setNarrow(root.offsetWidth < 560);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const measure = () => setContentHeight(content.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [items.length, narrow, cta]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = 0;
    let progress = progressRef.current;
    let velocity = velocityRef.current;
    if (open) setShown(true);

    const draw = () => {
      panel.style.height = `${64 + Math.max(0, progress) * (10 + contentHeight)}px`;
      const cards = cardRefs.current.filter((card): card is HTMLDivElement => Boolean(card));
      const stagger = cards.length > 1 ? Math.min(0.12, 0.7 / (cards.length - 1)) : 0;
      const span = 1 - stagger * Math.max(0, cards.length - 1);
      cards.forEach((card, index) => {
        const local = clamp((progress - index * stagger) / Math.max(span, 0.05), 0, 1);
        const eased = easeOut(local);
        card.style.transform = `translateY(${(1 - eased) * 24}px) scale(${0.97 + 0.03 * eased})`;
        card.style.opacity = String(eased);
      });
    };

    const tick = (now: number) => {
      frame = 0;
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const target = open ? 1 : 0;
      if (reduceMotion) {
        progress = target;
        velocity = 0;
      } else {
        const spring = 160;
        const substeps = Math.ceil(delta / (1 / 240));
        const step = delta / substeps;
        for (let index = 0; index < substeps; index += 1) {
          velocity += (-spring * (progress - target) - 2 * Math.sqrt(spring) * velocity) * step;
          progress += velocity * step;
        }
      }
      const done = Math.abs(progress - target) < 0.0005 && Math.abs(velocity) < 0.002;
      if (done) {
        progress = target;
        velocity = 0;
      }
      progressRef.current = progress;
      velocityRef.current = velocity;
      draw();
      if (done && target === 0) setShown(false);
      if (!done) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    draw();
    wake();
    return () => cancelAnimationFrame(frame);
  }, [open, contentHeight]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const menuStyle = { '--cn-max': `${maxWidth}px`, '--cn-card': '176px' } as CSSProperties;

  return (
    <div ref={rootRef} className="card-nav" data-open={open ? '' : undefined} data-shown={shown || open ? '' : undefined} data-narrow={narrow ? '' : undefined} style={menuStyle}>
      <nav ref={panelRef} className="card-nav__panel" aria-label="Navegação principal">
        <div className="card-nav__bar">
          <button ref={menuRef} type="button" className="card-nav__menu" aria-expanded={open} aria-controls={contentId} onClick={() => setOpen((value) => !value)}>
            <span className="card-nav__burger" aria-hidden="true">
              <span className="card-nav__line card-nav__line--top" />
              <span className="card-nav__line card-nav__line--bottom" />
            </span>
            <span className="card-nav__menu-label">
              <span className="card-nav__word card-nav__word--open" aria-hidden={open}>Menu</span>
              <span className="card-nav__word card-nav__word--close" aria-hidden={!open}>Fechar</span>
            </span>
          </button>

          {renderLink(logoHref, 'card-nav__logo', <img src={logo} alt="" draggable={false} />, closeMenu, logoAlt)}
          {!narrow && renderLink(cta.href, 'card-nav__cta', cta.label)}
        </div>

        <div ref={contentRef} id={contentId} className="card-nav__content" aria-hidden={!open}>
          <div className="card-nav__cards">
            {items.map((item, index) => (
              <section
                key={item.label}
                ref={(element) => { cardRefs.current[index] = element; }}
                className="card-nav__card"
              >
                <div className="card-nav__card-head">
                  <span className="card-nav__label">{item.label}</span>
                  <p className="card-nav__description">{item.description}</p>
                </div>
                <ul className="card-nav__links">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      {renderLink(link.href, 'card-nav__link', <><span className="card-nav__arrow" aria-hidden="true"><ArrowUpRight className="card-nav__arrow-icon card-nav__arrow-icon--out" /><ArrowUpRight className="card-nav__arrow-icon card-nav__arrow-icon--in" /></span>{link.label}</>, closeMenu)}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {narrow && (
            <div ref={(element) => { cardRefs.current[items.length] = element; }}>
              {renderLink(cta.href, 'card-nav__cta card-nav__cta--wide', cta.label, closeMenu)}
            </div>
          )}
        </div>
        <span className="card-nav__rim" />
      </nav>
    </div>
  );
}
