---
type: Decision
title: "Content links by default: a plain link in running text needs no class"
description: "The content link applies to any plain link inside running text or a prose region; .content-links stays as the opt-in for other blocks, and a class on a link opts it out."
status: released
date: 2026-12-02
tags: [links, typography]
tokens: [--line-strong, --accent-key]
---

**Context.** *Link* defines the content link as a plain link inside a paragraph, a heading or a prose region, but `link.css` applied it only on request: `.link-content` on the link or `.content-links` on a wrapper, even inside `.prose`. Restyling openmined.org onto v2, the text blocks that weren't wrapped kept the old site's link styling on twelve pages, and the fix was a wrapper class that said only "links here are links", on every such block.

**Decision.** Design lead, 2026-12-02.
- **By context:** a plain link (no class) inside `p`, a heading, `li`, `dd`, `td`, `th`, `figcaption`, `blockquote`, or anywhere in `.prose`, is a content link. Matched with zero specificity, so a component's own rule always wins.
- **Never in a nav:** a plain link inside a `<nav>` is navigation (a page's table of contents, a breadcrumb), not reading, so the default skips it; a nav's links take `.link-nav` or `.nav__item`. Found on the org site's grants page, whose table of contents is a plain list in a `<nav>`.
- **A class opts out:** a link that carries any class (a button, a nav item, a card, an interface's own link) is never a content link.
- **`.content-links` stays** as the opt-in for running text the default doesn't reach (a link straight in a `div`), and so existing markup keeps working. `.prose` no longer needs it.

**Alternatives.** Every bare `<a>`: also reaches logo, image and icon links, and every component would have to undo it. Keeping the wrapper: a class that names no region, only a link style, on every block of text. A general "text region" class: the elements of running text already say it.

**Consequences.** `link.css` and `link-flow.css` match the context selector beside `.link-content` and `.content-links`; *Link* and *Prose* say so. Projects using the system see plain links in their paragraphs, lists and tables drawn as content links where they weren't before; a link meant to look otherwise takes a class.
