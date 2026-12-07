---
type: Decision
title: "Hover lines come in from the pointer's side and leave toward it"
description: "A link's or nav item's hover line grows from the side the pointer enters and shrinks toward the side it exits, through one shared script; the colors in a flowing line keep running left to right."
status: released
date: 2026-12-01
tags: [links, motion]
tokens: []
---

**Context.** Every hover line (the content link, the text button, the nav link, the quiet nav) drew in from the left and left to the right. Moving along a nav from left to right that reads as one glide; moving back from right to left, each line runs against the hand. Raised in the 2026-12-01 review of openmined.org's restyle.

**Decision.** Design lead, 2026-12-01, with the brand owner.
- **The line follows the pointer:** it grows from the side the pointer comes in and shrinks toward the side it goes out, on every link and nav item with a hover line, links side by side in running text included.
- **One script, `line-side.js` (`lineSide()`):** a single listener on the document sets `--line-side` on the element the pointer crosses; each line reads it in its position. Only the line's length animates, so the side changing under a full line shows nothing.
- **Fallback unchanged:** without the script, for keyboard focus and on touch, lines come in from the left and leave to the right.
- **Colors keep their direction:** in the full layer's flowing line the hues always run left to right; only the draw-in and draw-out follow the pointer.

**Alternatives.** CSS alone: a selector can't know which side the pointer came from. A listener per link: the same result with a handler on every link, and links added later would need wiring.

**Consequences.** A new hover line reads `var(--line-side, right)` at rest and `var(--line-side, left)` on hover in its `background-position`. `omds.js` calls `lineSide()`.
