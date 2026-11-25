/**
 * GL GATE — when a graphic may make a WebGL context, and whether it may animate
 * (design/media/graphics.md, "WebGL on a page"). Every WebGL graphic in the system
 * goes through it: the <om-*> embeds and the shared renderer (flow.js) that draws
 * hover cards' colorflow.
 *
 *   import { afterPaint, stillOnly } from './gl-gate.js';
 *   afterPaint().then(() => {
 *     const gl = canvas.getContext('webgl');
 *     if (stillOnly(gl)) drawOneFrame(); else startLoop();
 *   });
 *
 * Two rules, both measured on openmined.org's own WebGL graphics (2026-08-21, Chrome with a software
 * renderer, 4× CPU throttling), where they took a PageSpeed score from 41 to 98:
 *
 * 1. Never make a context before the page has painted. With no GPU (PageSpeed's
 *    headless Chrome, blocklisted drivers, virtual machines) getContext('webgl')
 *    waits for a compositor busy painting the page in software: 1,972ms during
 *    first paint against 6ms after it. A detached test canvas pays the same, so
 *    the renderer can't be checked any earlier. `load` is not the signal (on a fast
 *    connection it fires before first paint), and first paint alone is not enough
 *    (the painting runs on past it). The gate waits for first contentful paint and
 *    then two animation frames in a row at display rate; each wait gives up in the
 *    end (2.5s, 90 frames), so a graphic always appears.
 * 2. Never animate on a software renderer. A per-pixel shader then runs on the CPU
 *    and blocks the page every frame: draw one still frame, as for reduced motion.
 *
 * Layout never waits on the gate: size and place a graphic's box at once, so the page
 * doesn't move when it draws, and fade the canvas in on its first frame.
 *
 * The answers are page-wide and kept on `window`, so every copy of this file on a
 * page (an embed loaded from /embeds/, the bundled /omds.js) waits once and asks once.
 */

const KEY = '__omdsGlGate';
const SOFTWARE = /swiftshader|softpipe|llvmpipe|software|basic render/i;

function state() {
  return (window[KEY] ??= { painted: null, software: undefined });
}

/** Resolves once the page has painted and frames are arriving on time. */
export function afterPaint() {
  const s = state();
  return (s.painted ??= new Promise((resolve) => {
    let done = false;
    const painted = () => {
      if (done) return;
      done = true;
      // Two on-time frames in a row: one lucky gap still caught a busy compositor.
      let last = -1, onTime = 0, tries = 0;
      const tick = (ts) => {
        onTime = last >= 0 && ts - last < 34 ? onTime + 1 : 0;
        last = ts;
        if (onTime >= 2 || ++tries > 90) resolve();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    try {
      const po = new PerformanceObserver((list) => {
        if (list.getEntries().some((e) => e.name === 'first-contentful-paint')) { po.disconnect(); painted(); }
      });
      // buffered: a paint that has already happened still counts.
      po.observe({ type: 'paint', buffered: true });
    } catch { /* no paint timing: the timeout below stands in */ }
    setTimeout(painted, 2500);
  }));
}

/** True when `gl` runs on a software renderer. Asked once per page. Where the
 *  renderer is hidden (fingerprinting protection), a GPU is assumed: better a
 *  moving graphic there than a still one in every hardened browser. */
export function softwareGL(gl) {
  const s = state();
  if (s.software !== undefined || !gl) return !!s.software;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  s.software = !!info && SOFTWARE.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || '');
  return s.software;
}

/** True when a graphic should draw one still frame instead of animating: the
 *  visitor asks for reduced motion, or `gl` (once it exists) is a software renderer. */
export function stillOnly(gl) {
  return matchMedia('(prefers-reduced-motion: reduce)').matches || softwareGL(gl);
}
