/**
 * A drop of polish in the shade's colour arcs from the button that was pressed into the bag:
 * the header bag while the hero is on screen, otherwise the bottom bag bar (or where it is about to appear).
 */

const DURATION = 760;

function centre(el: Element | null): { x: number; y: number; el: Element } | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const visible = r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  return visible ? { x: r.left + r.width / 2, y: r.top + r.height / 2, el } : null;
}

function target() {
  return (
    centre(document.querySelector('.st-bagbtn')) ??
    centre(document.querySelector('.bag-sum b')) ?? {
      x: window.innerWidth / 2,
      y: window.innerHeight - 42,
      el: null,
    }
  );
}

export function flyDrop(from: Element, color: string) {
  if (typeof window === 'undefined' || !('animate' in Element.prototype)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const a = from.getBoundingClientRect();
  const x0 = a.left + a.width / 2;
  const y0 = a.top + a.height / 2;
  const { x: x1, y: y1, el } = target();
  const peak = Math.min(y0, y1) - Math.min(140, Math.max(70, Math.abs(x1 - x0) * 0.35));

  const drop = document.createElement('span');
  drop.className = 'st-drop';
  drop.setAttribute('aria-hidden', 'true');
  drop.style.setProperty('--c', color);
  document.body.appendChild(drop);

  const at = (x: number, y: number, s: number, r = 45) => `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
  const flight = drop.animate(
    [
      { transform: at(x0, y0, 0.4), opacity: 0 },
      { transform: at(x0, y0 - 18, 1.1), opacity: 1, offset: 0.14 },
      { transform: at((x0 + x1) / 2, peak, 1.15, 20), opacity: 1, offset: 0.55 },
      { transform: at(x1, y1, 0.45), opacity: 0.9 },
    ],
    { duration: DURATION, easing: 'cubic-bezier(.45,0,.2,1)' }
  );

  const done = () => {
    drop.remove();
    el?.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
      { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' }
    );
  };
  flight.onfinish = done;
  flight.oncancel = () => drop.remove();
}
