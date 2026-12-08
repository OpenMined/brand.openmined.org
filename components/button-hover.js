/**
 * BUTTON HOVER — color in motion on hover (button-hover.css; design/components/button.md,
 * decisions/2026-10-17-button-hover-hue-keys). Adds the glow and fill
 * layers to each button and sets where the color loop starts. Skips disabled
 * buttons, pressed toggles (aria-pressed) and buttons already set up (inside
 * [data-interaction="minimal"] its layers stay hidden, by CSS, so the region can
 * switch either way at any time); an icon-only button gets a copy of its icon in its hue's two-tone that fades in over it
 * (--ci-stroke, green's without one) and a glow behind it instead of the fill (.has-tone), and does nothing on devices without hover, where the
 * minimal states in button.css apply. Safe to call again after content is added.
 *
 *   import { buttonHover } from './button-hover.js';
 *   buttonHover();                 // every .btn
 *   buttonHover('.hs-button');     // markup you can't edit (it must hold
 *                                  // children: a <button> or <a>, not an <input>;
 *                                  // for a vendor's input, a <button> in front of it)
 *
 * The layers live inside the button: relabel a button through an element inside
 * it (a label <span>), never its own textContent or innerHTML, which deletes them.
 * The layers and their motion are drawn by button-hover.css.
 */
import { twoTone } from './two-tone.js';

const LAYER = (k) => `<span class="btn-flow btn-flow--${k}" aria-hidden="true"><i></i><i></i><i></i></span>`;

// One turn of the color loop per minute of clock time.
const MINUTE = 60000;

/** The default start: by the clock, the same for every button and visitor at a
 *  given moment; a secondary button half a loop on, opposite the primary on the
 *  wheel. Returns a fraction of one loop. */
export const clockStart = (solid) => ((Date.now() % MINUTE) / MINUTE + (solid ? 0 : 0.5)) % 1;

/**
 * @param {string} [selector]
 * @param {{ start?: (solid: boolean, btn: HTMLElement) => number }} [options]
 *   start: where the loop starts, 0–1 (default clockStart).
 */
export function buttonHover(selector = '.btn', { start = clockStart } = {}) {
  if (!matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll(selector).forEach((btn) => {
    if (btn.classList.contains('has-flow') || btn.matches('[disabled], [aria-disabled="true"], [aria-pressed]')) return;
    // Icon-only buttons don't fill: their icon takes its hue's two-tone, moving, with a
    // blurred copy behind as its glow (button-hover.css). The hue is --ci-stroke; green without one.
    if (btn.matches('.btn--icon')) {
      twoTone(); btn.classList.add('has-tone');
      const icon = btn.querySelector(':scope > svg');
      if (icon && !btn.querySelector(':scope > .btn-icon-glow')) btn.insertAdjacentHTML('afterbegin', `<span class="btn-icon-glow" aria-hidden="true">${icon.outerHTML}</span>`);
      if (icon && !btn.querySelector(':scope > .btn-icon-tone')) icon.insertAdjacentHTML('afterend', `<span class="btn-icon-tone" aria-hidden="true">${icon.outerHTML}</span>`);
      return;
    }
    btn.classList.add('has-flow');
    btn.style.setProperty('--flow-inset', `-${getComputedStyle(btn).borderTopWidth}`);
    btn.insertAdjacentHTML('afterbegin', LAYER('glow') + LAYER('fill'));
    // Primary = filled at rest (solid); anything without a fill is secondary.
    const solid = !/rgba\(.*,\s*0\)|transparent/.test(getComputedStyle(btn).backgroundColor);
    const setStart = () => btn.style.setProperty('--flow-start', start(solid, btn).toFixed(4));
    setStart();
    keepFlowing(btn, btn.querySelector('.btn-flow--fill'), setStart);
  });
}

/** Keeps the color running (.is-flowing) from hover or focus until the fill has
 *  faded out, so mouseout doesn't snap it back to its first frame. A new start is
 *  picked only when the button was fully at rest; back in mid-fade, it carries on. */
function keepFlowing(btn, fill, onStart) {
  const enter = () => {
    if (!btn.classList.contains('is-flowing')) onStart();
    btn.classList.add('is-flowing');
  };
  btn.addEventListener('pointerenter', enter);
  btn.addEventListener('focus', enter);
  fill.addEventListener('transitionend', (e) => {
    if (e.propertyName === 'opacity' && getComputedStyle(fill).opacity === '0') btn.classList.remove('is-flowing');
  });
}
