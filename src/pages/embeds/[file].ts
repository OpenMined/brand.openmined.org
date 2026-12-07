/** /embeds/<name>.js — each <om-*> embed as in the repo's embeds/, stamped like every served
 *  file (src/lib/serve.ts). brand-colors.js and gl-gate.js, which they import, have their own
 *  routes beside this one. */
import type { GetStaticPaths } from 'astro';
import { read, respond, stamped, walk } from '../../lib/serve';

export const getStaticPaths = (() =>
  walk('embeds', f => /^om-.*\.js$/.test(f)).map(file => ({ params: { file } }))) satisfies GetStaticPaths;

export const GET = ({ params }: { params: { file: string } }) => respond(stamped(read(`embeds/${params.file}`), 'js'), 'js');
