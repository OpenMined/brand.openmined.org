---
type: Decision
title: "The hover card's light is one size in both modes, sized to the card"
description: "The pointer light reaches 0.85 of the card's width with an inner radius of 0.3 of that, in light and dark alike: light mode shades outside it, dark mode lights inside it."
status: released
date: 2026-12-04
tags: [cards, motion]
tokens: []
---

**Context.** In the 2026-11-05 review the cursor-following light read as a steered spotlight on large cards; the idea was to size it to the card. Light mode already scaled with the card's width (clear within 0.3 of it, full from one width out), but dark mode drew a fixed 240px light, small on a large card and large on a small one. A local round (2026-11-06) compared four treatments on three card sizes; picked 2026-12-04.

**Decision.** Design lead, 2026-12-04.
- **One geometry in both modes:** a reach of 0.85 of the card's width and an inner radius of 0.3 of the reach, both at the pointer.
- **Light mode shades the outside:** clear within the inner radius, fully shaded at the reach (the page's base multiplied in at 0.5), as before but with the shorter reach.
- **Dark mode lights the inside:** white within the inner radius, fading to nothing at the reach, at 0.03, in place of the fixed 240px light.
- **No floor or cap:** the light stays proportional at every card size.

**Alternatives.** A reach held between a floor and a cap: kept the light near the pointer on very large cards, but the sizes stopped reading alike. The light turned inside out (shaded at the pointer, lit at the edges), and a light set by the tilt (the pressed side shaded, the raised side lit): tried in the same round, not chosen.

**Consequences.** `hover-card.css` only (`--hl-r`, `--hl-in` on `.hcard__light`); `hover-card.js` already gives the card's width (`--cw`). Form fields keep their own fixed light (`field.css`).
