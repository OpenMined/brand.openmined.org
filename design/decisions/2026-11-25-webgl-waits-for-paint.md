---
type: Decision
title: "WebGL waits for the painted page, and stands still without a GPU"
description: "The system's WebGL graphics make their context after first paint and draw one still frame on a software renderer, through one shared gate."
status: draft
date: 2026-11-25
tags: [graphics, motion, performance]
tokens: []
---

**Context.** Before v2, openmined.org measured its home page, with its own WebGL graphics, at 41 in PageSpeed Insights against 98 locally (2026-08-20/21): its two WebGL graphics made their contexts during first paint and animated on PageSpeed's software renderer. The site fixed its own copies; the system's embeds (`<om-diamond>`, `<om-stream>`, `<om-mesh>`) and `flow.js` had neither guard, so the site couldn't adopt them (the join panel's `<om-mesh>`, the hover cards' colorflow).

**Decision.** Proposed; awaiting the design lead. One module, `components/gl-gate.js`, used by every WebGL graphic: `afterPaint()` before any context, `stillOnly(gl)` to choose a still frame. Its answers are page-wide (kept on `window`), so separately loaded copies wait once and ask once.

**Alternatives.** A copy of the guards in each embed: the site kept two hand-synced copies and they are easy to let drift. Checking the renderer before paint with a spare canvas: it pays the same wait.

**Consequences.** The embeds now also honor reduced motion (`<om-diamond>` and `<om-stream>` didn't), and fade in on their first frame. `/embeds/gl-gate.js` is a new served file; the one-file embeds inline it. *Graphics* names the guideline.
