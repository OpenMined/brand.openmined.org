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
 * The side is decided once per visit: the element the pointer is in is
 * remembered, and another "over" for it changes nothing. A browser can report
 * an entry on every move: Chrome does after a page replaces itself with
 * document.write (a password-gated post, unlocked by typing the password), and
 * deciding again each time flipped the line to the other side as the pointer
 * passed the middle. For the same reason, arriving at a different element
 * counts as leaving the remembered one, in case its "out" never came.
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
  let current = null; // the element the pointer is in; its side is decided
  const item = (e) => (e.target instanceof Element ? e.target.closest(selector) : null);
  const mark = (el, e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--line-side', e.clientX < r.left + r.width / 2 ? 'left' : 'right');
  };
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const el = item(e);
    if (el === current) return; // still inside: the side stays as it entered
    if (current) mark(current, e); // left it without an "out"
    current = el;
    if (el) mark(el, e);
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType === 'touch') return;
    const el = item(e);
    if (!el || el !== current || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
    mark(el, e);
    current = null;
  }, { passive: true });
}
