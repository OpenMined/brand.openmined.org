---
type: Decision
title: "A button is relabelled inside, and a vendor's input submit gets a button in front"
description: "Scripts change a button's label through an element inside it, never the button's own text, which deletes the hover layers; a vendor form's <input> submit gets a <button> in front of it from the project's adapter, with the input hidden and kept."
status: draft
date: 2026-12-08
tags: [interface, motion]
tokens: []
---

**Context.** The full hover's layers are elements inside the button (`button-hover.js`), so two kinds of markup lose it. A vendor's form that submits with an `<input>` can't hold them: HubSpot's forms on openmined.org had the minimal states only. And a script that relabels a button through the button's own `textContent` deletes them: openmined.org's donate dialog relabels its submit when it opens, so on hover the button went transparent over nothing. Both were fixed in the site and released there on 2026-12-08.

**Decision.** Proposed; awaiting the design lead.
- **Relabel inside the button:** a script that changes a button's label changes an element inside it (a label `<span>`), never the button's own `textContent` or `innerHTML`.
- **A vendor's input submit gets a button in front:** the project's adapter puts a `<button type="submit">` carrying the input's label directly in front of the input, hides the input, and keeps it in the page. The button submits the form as the input would; in front, it's the form's first submit, so Enter in a field goes through it.

**Alternatives.** Replacing the vendor's input with a button: the vendor's script (React, for HubSpot) owns the input and breaks on its next render. The layers beside the input instead of inside a button: would need a second copy of the hover's rules. `button-hover.js` putting its layers back when they go missing (a guard on each hover): would make the relabel rule unnecessary; left *Open* in the button's guidance.

**Consequences.** Guidance only: `design/components/button.md` (Code, and the *Open* question), `components/README.md` (markup you can't edit), and the header of `components/button-hover.js` (a comment). No change to how the components behave. openmined.org already follows both: its HubSpot adapter (`scripts/hubspot.ts → submitButton`) and its donate dialog (a `data-donate-label` span).
