import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import './BounceCards.css';

export interface BounceCardImage {
  src: string;
  alt?: string;
  scale?: number;
  outline?: boolean;
}

interface BounceCardsProps {
  images: BounceCardImage[];
  containerWidth?: number;
  containerHeight?: number;
  cardSize?: number;
  spread?: number;
  rotation?: number;
  arc?: number;
  pushDistance?: number;
  hoverScale?: number;
  bounciness?: number;
  animationDelay?: number;
  animationStagger?: number;
  borderWidth?: number;
  borderColor?: string;
  radius?: number;
  shadow?: boolean;
  activeIndex?: number;
  onCardClick?: (index: number) => void;
}

interface CardSlot {
  x: number;
  y: number;
  rotate: number;
}

const PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35, -0.85, 0.1];
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function BounceCards({
  images,
  containerWidth = 840,
  containerHeight = 260,
  cardSize = 148,
  spread = 56,
  rotation = 8,
  arc = 0,
  pushDistance = 72,
  hoverScale = 1.06,
  bounciness = 0.48,
  animationDelay = 0.15,
  animationStagger = 0.045,
  borderWidth = 6,
  borderColor = '#ffffff',
  radius = 18,
  shadow = true,
  activeIndex = -1,
  onCardClick,
}: BounceCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const wakeRef = useRef<(() => void) | null>(null);
  const [measuredWidth, setMeasuredWidth] = useState(containerWidth);
  const settingsRef = useRef({ slots: [] as CardSlot[], cardSize, delay: animationDelay, stagger: animationStagger, bounciness, pushDistance, hoverScale, activeIndex, onCardClick });
  settingsRef.current = { ...settingsRef.current, delay: animationDelay, stagger: animationStagger, bounciness, pushDistance, hoverScale, activeIndex, onCardClick };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setMeasuredWidth(root.clientWidth || containerWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [containerWidth]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bodies: Array<{ x: number; y: number; rotate: number; scale: number; vx: number; vy: number; vr: number; vs: number; born: number }> = [];
    const state = { hovered: -1, time: 0, layer: -1 };
    let frameId = 0;
    let last = performance.now();
    let alive = true;

    const bodyFor = (index: number) => {
      if (!bodies[index]) {
        const slot = settingsRef.current.slots[index] ?? { x: 0, y: 0, rotate: 0 };
        bodies[index] = { x: slot.x, y: slot.y, rotate: slot.rotate, scale: reducedMotion ? 1 : 0, vx: 0, vy: 0, vr: 0, vs: 0, born: state.time };
      }
      return bodies[index];
    };
    const spring = (value: number, velocity: number, target: number, stiffness: number, damping: number, dt: number): [number, number] => {
      const nextVelocity = velocity + ((target - value) * stiffness - velocity * damping) * dt;
      return [value + nextVelocity * dt, nextVelocity];
    };

    const tick = (now: number) => {
      frameId = 0;
      if (!alive) return;
      const settings = settingsRef.current;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
      last = now;
      state.time += dt;
      const hovered = state.hovered >= 0 ? state.hovered : settings.activeIndex;
      const popStiffness = 170;
      const popDamping = 2 * (1 - 0.85 * settings.bounciness) * Math.sqrt(popStiffness);
      const moveStiffness = 210;
      const moveDamping = 2 * (reducedMotion ? 1 : 0.72) * Math.sqrt(moveStiffness);
      const substeps = Math.ceil(dt / (1 / 240));
      const stepDt = dt / substeps;
      let movement = 0;

      settings.slots.forEach((slot, index) => {
        const element = cardRefs.current[index];
        if (!element) return;
        const card = bodyFor(index);
        const appeared = reducedMotion || state.time - card.born >= settings.delay + index * settings.stagger;
        let targetX = slot.x;
        let targetY = slot.y;
        let targetRotation = slot.rotate;
        let targetScale = appeared ? 1 : 0;
        if (hovered >= 0 && appeared) {
          if (index === hovered) {
            targetY = slot.y - settings.cardSize * 0.04;
            targetRotation = 0;
            targetScale = hoverScale;
          } else {
            targetX = slot.x + Math.sign(index - hovered) * settings.pushDistance;
          }
        }
        for (let substep = 0; substep < substeps; substep += 1) {
          [card.x, card.vx] = spring(card.x, card.vx, targetX, moveStiffness, moveDamping, stepDt);
          [card.y, card.vy] = spring(card.y, card.vy, targetY, moveStiffness, moveDamping, stepDt);
          [card.rotate, card.vr] = spring(card.rotate, card.vr, targetRotation, moveStiffness, moveDamping, stepDt);
          if (reducedMotion) {
            card.scale = targetScale;
            card.vs = 0;
          } else {
            [card.scale, card.vs] = spring(card.scale, card.vs, targetScale, popStiffness, popDamping, stepDt);
          }
        }
        movement += Math.abs(card.vx) + Math.abs(card.vy) + Math.abs(card.vr) + Math.abs(card.vs) * 100 + Math.abs(targetX - card.x) + Math.abs(targetY - card.y) + Math.abs(targetRotation - card.rotate) + Math.abs(targetScale - card.scale) * 100 + (appeared ? 0 : 1);
        element.style.transform = `translate(-50%, -50%) translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, 0) rotate(${card.rotate.toFixed(3)}deg) scale(${Math.max(0, card.scale).toFixed(4)})`;
      });

      if (state.layer !== hovered) {
        state.layer = hovered;
        cardRefs.current.forEach((element, index) => {
          if (!element) return;
          element.style.zIndex = index === hovered ? String(settings.slots.length + 1) : String(index + 1);
          element.toggleAttribute('data-active', index === hovered);
        });
      }
      if (movement > 0.02) frameId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (frameId || !alive) return;
      last = performance.now();
      frameId = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;
    const pick = (event: globalThis.PointerEvent) => {
      const settings = settingsRef.current;
      const rect = root.getBoundingClientRect();
      const px = event.clientX - rect.left - rect.width / 2;
      const py = event.clientY - rect.top - rect.height / 2;
      let best = -1;
      let distance = Infinity;
      settings.slots.forEach((slot, index) => {
        const gap = Math.abs(px - slot.x);
        if (gap < distance) { distance = gap; best = index; }
      });
      if (best < 0) return -1;
      const slot = settings.slots[best];
      const half = settings.cardSize / 2;
      if (Math.abs(py - slot.y) > half + 12 || distance > half + 12) return -1;
      if (state.hovered >= 0 && state.hovered !== best) {
        const current = settings.slots[state.hovered];
        if (current && Math.abs(px - current.x) - distance < 6) return state.hovered;
      }
      return best;
    };
    const onMove = (event: globalThis.PointerEvent) => {
      const next = pick(event);
      if (next !== state.hovered) { state.hovered = next; wake(); }
    };
    const onLeave = () => { if (state.hovered !== -1) { state.hovered = -1; wake(); } };
    const onClick = (event: MouseEvent) => {
      const index = pick(event as unknown as globalThis.PointerEvent);
      if (index < 0) return;
      if (!reducedMotion && bodies[index]) bodies[index].vs -= 2.2;
      wake();
      settingsRef.current.onCardClick?.(index);
    };
    const onFocus = (event: FocusEvent) => {
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement);
      if (index >= 0) { state.hovered = index; wake(); }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement);
      if (index < 0) return;
      event.preventDefault();
      if (!reducedMotion && bodies[index]) bodies[index].vs -= 2.2;
      wake();
      settingsRef.current.onCardClick?.(index);
    };

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerdown', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('click', onClick);
    root.addEventListener('focusin', onFocus);
    root.addEventListener('focusout', onLeave);
    root.addEventListener('keydown', onKey);
    wake();
    return () => {
      alive = false;
      cancelAnimationFrame(frameId);
      wakeRef.current = null;
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('click', onClick);
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('focusout', onLeave);
      root.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => { wakeRef.current?.(); });

  const middle = (images.length - 1) / 2;
  const fittedSize = Math.min(cardSize, Math.max(92, (measuredWidth - 180) / 4.2));
  const responsivePushDistance = Math.min(pushDistance, measuredWidth * 0.04);
  const fittedSpread = Math.min(spread, Math.max(8, (measuredWidth - fittedSize - 20 - responsivePushDistance * 2) / Math.max(1, images.length - 1)));
  const slots = images.map((_, index) => {
    const offset = index - middle;
    return { x: offset * fittedSpread, y: arc * (offset / Math.max(1, middle)) ** 2, rotate: rotation * PATTERN[index % PATTERN.length] };
  });
  settingsRef.current = { ...settingsRef.current, slots, cardSize: fittedSize, pushDistance: responsivePushDistance, activeIndex, onCardClick };
  const style = {
    width: '100%',
    maxWidth: containerWidth,
    height: containerHeight,
    '--bounce-cards-size': `${fittedSize}px`,
    '--bounce-cards-border': `${Math.max(0, borderWidth)}px`,
    '--bounce-cards-border-color': borderColor,
    '--bounce-cards-radius': `${Math.max(0, radius)}px`,
    '--bounce-cards-shadow': shadow ? '0 1px 2px rgba(0,0,0,.12), 0 10px 28px -6px rgba(0,0,0,.30)' : 'none',
    '--bounce-cards-shadow-active': shadow ? '0 2px 4px rgba(0,0,0,.14), 0 22px 44px -10px rgba(0,0,0,.36)' : 'none',
  } as CSSProperties;

  return (
    <div ref={rootRef} className="bounce-cards" style={style}>
      {images.map((image, index) => (
        <div
          key={`${image.src}-${index}`}
          ref={(element) => { cardRefs.current[index] = element; }}
          className="bounce-cards__card bounce-cards__card--clickable"
          style={{ zIndex: index + 1 }}
          role="button"
          tabIndex={0}
          aria-label={`Selecionar cliente ${image.alt || index + 1}`}
        >
          <img
            src={image.src}
            alt={image.alt || ''}
            draggable={false}
            loading="lazy"
            className={image.outline ? 'bounce-cards__image--outlined' : undefined}
            style={{ transform: `scale(${image.scale ?? 1})` }}
          />
        </div>
      ))}
    </div>
  );
}
