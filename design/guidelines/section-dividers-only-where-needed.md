---
type: Guideline
title: Section dividers only where needed
description: A divider between sections is the line style, as wide as the content beside it, with room of its own, and only where the content needs dividing.
status: released
tags: [surfaces, layout]
tokens: [--line-strong, --stroke-sm, --spacing-2xl, --grid-span-6, --grid-span-8, --grid-span-10]
---

**Rule.** Sections are told apart by their headings and spacing. Draw a divider between two sections only where those don't mark the break:

- **Under the page's opening:** the hero, or the hero and a short statement that continues it.
- **Before a section with no heading of its own,** where nothing else marks the break.

Never where cards already draw the edge: a section that ends, or one that begins, with cards (a grid, a column of step cards) or a solid block (a callout). A short call to action after long text goes on a card (`.card`, raise-1) rather than under a divider: the card draws its own edge.

**How it's drawn.**

- **The line style,** `--stroke-sm` in `--line-strong`: a break between sections is stronger than a divider inside one (`--line`, *Lines*).
- **As wide as the content beside it, never wider:** the column it matches, on the grid's spans (`--grid-span-10`, `-8`, `-6`), not the page's full width. Where the sections above and below differ, the side that reads as the section's edge wins: usually a grid of cards over a centered column of text, whose edges are ragged.
- **With room of its own:** a step of space each side (`--spacing-2xl`) on top of the sections' own spacing. A ruled break is a bigger break than a plain one; in the usual gap the line looks cramped. The room belongs to the divider, so a section never needs to know one follows it.

**Why.** Where sections used to be tinted (*Sections aren't tinted*), a divider at every old band boundary draws a line every screen, and lines everywhere stop reading as structure. A divider wider than its content reads as page chrome, not as a break in the content.

**Do.** Let headings and spacing do the work first; add a divider where two sections would otherwise run together.

**Don't.** Put a divider at every boundary, span it the page's full width over narrower content, or set it in the usual section gap without its own room.
