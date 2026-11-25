/** /embeds/gl-gate.js — the WebGL gate the <om-*> embeds import (when a context may start,
 *  when to draw one still frame): components/gl-gate.js served beside them, so an embed
 *  loads from /embeds/ alone. One source, two paths, as brand-colors.js and omds.colors.js. */
import { read, respond, stamped } from '../../lib/serve';
export const GET = () => respond(stamped(read('components/gl-gate.js'), 'js'), 'js');
