---
type: Decision
title: "A tool with no official vector may use its owner's own PNG icon"
description: "When a tool's owner publishes no vector mark, its icon may be the owner's own PNG (the app icon or favicon it serves), stored as icon.png only, flagged in tools.json, never traced or redrawn."
status: draft
date: 2026-11-29
tags: [logos]
---

**Context.** Every tool mark today is an SVG, sanitized, with a one-color `icon.svg` and usually a color file (`public/logos/tools/README.md`). Some tools OpenMined uses publish no vector at all. Microsoft Clarity is the case today.
- Microsoft serves Clarity's icon (a faceted blue triangle) only as a PNG: the 256px image inside its favicon (`https://claritystatic.azureedge.net/images/logo.ico`, checked 2026-11-29).
- clarity.microsoft.com's header shows the Microsoft logo and the word "Clarity" as text. There's no SVG of the mark on the site or in its JS bundles, on Microsoft Learn, or in the `microsoft/clarity` repo.
- Microsoft's trademark guidelines say its product icons "can never be used without an express license", so Clarity would also be `permissionNeeded`.
- admin.openmined.org lists Clarity among the platforms OpenMined uses, with an empty tile where the icon goes.

DataForSEO prompted this record first, but it turned out to have a vector: its docs site serves the logo as SVG, and its icon was cut from that (brand PR #66).

**Decision.** Proposed; awaiting the design lead.
- **When the owner publishes no vector, the icon may be the owner's own PNG.** That's the largest app icon or favicon it serves, or one from its press kit, stored as `icon.png` exactly as downloaded (metadata stripped). It is never traced, redrawn or recolored: a vector we drew would be our drawing presented as the owner's mark.
- **`tools.json` flags it:** `"rasterOnly": true`, the file's source URL in `sourceFiles`, and a note on what was checked for a vector and when. It has no `icon.svg`, no one-color form and no lockup.
- **Where it shows:** pages and apps that list tools show the PNG at its size, in color, in both modes (with the dark-mode check, so a PNG that would vanish on dark gets a `modeCheck` reason or isn't used).
  - The Logos page lists it with the color marks and labels it "PNG only".
  - It never appears in the one-color tab, since no one-color form exists.
- **The check:** `npm run logos:check` accepts a `rasterOnly` brand with an `icon.png` and no `icon.svg`. It refuses a `rasterOnly` brand that also has an SVG (once a vector exists, it replaces the PNG and the flag goes). It refuses a PNG over a size cap (proposed: 256 KB, at least 128px square).
- **Revisit each one** whenever the owner's site changes, since a vector, once published, replaces the PNG.

**Alternatives.**
- No icon until the owner publishes a vector: honest, but leaves a gap in every list for as long as the owner never does. That's Clarity's state today.
- Trace or redraw the PNG as a vector: refused. It would put our drawing out as the owner's mark, and the set's rule is that every mark comes from the owner's own files.
- A generic placeholder (initials, a neutral glyph): possible on top, for brands with no file at all, but it isn't the owner's mark.

**Consequences.**
- Clarity gets its own icon in admin and on the Logos page, as a PNG (with its permission flag).
- `ToolLogo.astro`, the Logos page, `check-tools.mjs` and admin's seed (`generate.mjs`) each learn one more case: a PNG with no SVG.
- The set stays all-official: every file is the owner's own.

**Revisit when.** An owner flagged `rasterOnly` publishes a vector, or the design lead prefers placeholders to rasters.
