---
type: Decision
title: "Section dividers: the line style, only where needed, as wide as their content"
description: "A divider between sections is drawn in the line style, only where headings and spacing don't mark the break, matching the content's width, with room of its own."
status: released
date: 2026-11-30
tags: [surfaces, layout]
tokens: [--line-strong, --spacing-2xl]
---

**Context.** *Sections aren't tinted* replaced tinted bands with a `--line` divider. Restyling openmined.org onto v2, a divider at every old band boundary put up to five lines on one page, each the page's full width over narrower content, in the quieter divider color and in the usual section gap. Reviewed on the main-nav and audience pages (2026-11-28 to 11-30), the lines read as clutter, too weak to mark a break, and cramped.

**Decision.** Design lead, 2026-11-30.
- **The line style** (`--line-strong`): a break between sections is stronger than a divider inside one, which stays `--line`.
- **Only where needed:** under the page's opening, and before a section without its own heading; never where cards or a solid block already draw the edge. A short call to action after long text goes on a raised card instead.
- **As wide as the content beside it,** on the grid's spans, never the page's full width over narrower content.
- **With room of its own:** `--spacing-2xl` each side, on top of the sections' spacing.

**Alternatives.** A divider at every old band boundary, in `--line`: the first pass, too many and too weak. A larger section gap where a divider follows: each section would have to know a divider follows it.

**Consequences.** New guideline *Section dividers only where needed*; *Sections aren't tinted* and *Lines* point to it. On openmined.org the divider is a component (`SectionRule`) whose width is required at each use, with the case named in a comment.
