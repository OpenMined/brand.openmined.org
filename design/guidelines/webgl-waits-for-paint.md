---
type: Guideline
title: WebGL waits for the painted page, and stands still without a GPU
description: A WebGL graphic makes its context only after the page has painted, and draws one still frame on a software renderer.
status: released
tags: [graphics, motion, performance]
tokens: []
---

**Rule.** Every WebGL graphic (the `<om-*>` embeds, the hover cards' colorflow, anything new) goes through `gl-gate.js` (`/components/gl-gate.js`, also served at `/embeds/gl-gate.js`):

- **Make the context after the page has painted:** `afterPaint()` resolves once the first content has painted and frames arrive on time. Size and place the graphic's box at once, so nothing moves when it draws, and fade the canvas in on its first frame.
- **Draw one still frame without a GPU:** `stillOnly(gl)` is true on a software renderer, as under reduced motion. Draw once; never start the loop.

**Why.** Without a GPU (headless browsers, which is how page-speed tests run, blocklisted drivers, virtual machines) the browser paints the page in software. Making a WebGL context while it does waits for that painting: on openmined.org nearly two seconds during first paint, against a few milliseconds after it. Animating a per-pixel shader there then blocks the page every frame. Together they took the site's measured performance score from 98 to 41. With a GPU neither costs anything, so visitors with one see no change.

**Where it applies.** Any page that loads our WebGL.

**Which route.** New WebGL is a **unit on the shared renderer** (`flow.js`: `place(el, unit, colors)`), whether it comes and goes (a hover effect) or stays in place on a page. The renderer already follows both rules, shares one context across the page, and pauses a placement while it is off-screen. A unit is `{ id, frag, stops }` and lives with the script that places it. Make a **standalone embed** (an `<om-*>` element with its own context, importing `gl-gate.js`) only for a large graphic that is always running, where copying each frame from the shared canvas costs too much: measure first. The graphics that already exist keep their route.
