/**
 * LINE SIDE — a hover line comes in from the side the pointer enters and
 * leaves toward the side it exits (design/components/link.md).
 *
 * One listener on the document, for every link and button on the page: on
 * pointer enter and exit it sets --line-side (left or right, whichever half of
 * the element the pointer crossed) on the element. Each hover line reads it in
 * its background-position, at rest and on hover; only the line's length
 * animates, so it grows from the entry side and shrinks toward the exit side,
 * and the side changing under a full line shows nothing. Without this script
 * (or for keyboard focus) the lines keep their fallback: in from the left, out
 * to the right. Mouse and pen only: touch has no hover. Safe to call again.
 *
 *   import { lineSide } from './line-side.js';
 *   lineSide();
 */
const ITEMS = 'a, button, .nav__item';
let listening = false;

/** @param {string} [selector] what carries a hover line (or contains one) */
export function lineSide(selector = ITEMS) {
  if (listening) return;
  listening = true;
  const mark = (e) => {
    if (e.pointerType === 'touch') return;
    const el = e.target instanceof Element ? e.target.closest(selector) : null;
    if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--line-side', e.clientX < r.left + r.width / 2 ? 'left' : 'right');
  };
  document.addEventListener('pointerover', mark, { passive: true });
  document.addEventListener('pointerout', mark, { passive: true });
}
