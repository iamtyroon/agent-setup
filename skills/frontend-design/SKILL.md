---
name: frontend-design
description: "Default entry point for frontend work: build, polish, debug, review or verify UI; choose the relevant design, branding, motion, 3D or QA specialist from the prompt."
license: Complete terms in LICENSE.txt
---

# Frontend Design

## Clarify direction before choosing specialists

- If the prompt already identifies the target and desired outcome well enough to act, proceed without a questionnaire. Honor explicit delegation such as "you choose." For an underspecified request, inspect obvious project context read-only if helpful, but do not make changes or start a specialist workflow until the direction is clear.
- When multiple directions would lead to materially different work, ask one short question with 2-4 concrete, brief-specific choices, plus an invitation to answer in their own words. Use the host's choice tool if available and appropriate; otherwise use numbered choices in chat. Do not force a generic menu, ask about details the prompt already settles, or treat a choice as approval for unrelated actions.
- If the answer only names a broad area, ask one focused follow-up about the target and result they want. For example, after "3D", ask "What should change in the 3D experience?" with choices such as "Improve an existing animation (which one and what feels off?)", "Improve model lighting or materials", "Improve camera or controls", or "Something else (describe it)." For another broad choice, adapt the follow-up to that area; do not assume a new 3D scene, an animation library, or a redesign.
- Stop asking as soon as the request is actionable. Route to only the relevant specialist after clarification. A concrete prompt like "Make the model rotate smoothly after drag release, without changing the lighting" needs no extra direction question.

Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. This client has already rejected proposals that felt cliché or templated, and is paying for a distinctive point of view: make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk if justified.

## Ground your designs in the subject matter

If the brief does not identify what the product or subject matter is, identify it yourself before designing, and confirm with the client. You can come up with one concrete subject, the design's audience, and the design's primary job, as a proposal. If there's any information in your memory about the client's preferences or context about what they're building, use that as a hint. The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from — a design for a toy for girls aged 8–11 will be very aesthetically different from a dashboard for financial analysts. Build with the brief's real content and subject matter throughout.

## Design principles

For web designs, the hero is the first thing viewers will see. Open with the most characteristic thing in the subject's world, in the form that is most appropriate: a headline, an image, an animation, a live demo, an interactive moment, or other treatments. Be deliberate with your choice: a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option.

Typography carries the personality of the page. You don't need a different typeface for display or headline text and body content: use one family or two, and if two, make them clearly distinct.

Choose your typefaces deliberately, not the default families you would reach for on any other project, and set a clear type scale following the default guidance of The Elements of Typographic Style with intentional weights, widths, and spacing. When type is used as a headline or visual element, use the type treatment itself as an active part of the design, not a neutral delivery vehicle for the content.

Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif.

Avoid these default typographic treatments; they are the commonest tells of a generated page:
- Accenting just a single word or phrase in a headline, like putting one word in italic/bold or a different color.
- Using all caps for labels.
- Adding unnecessary typographic labels above content.

Visual structure is information. Structural devices like outlines, borders, numbering, eyebrows, dividers, labels, etc., encode useful information about the content rather than decorate it. Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence — like a stepped process or a timeline. Before adding numbered markers, check the content really is a sequence.

Use non-user-triggered motion sparingly and deliberately, only to draw attention. A single orchestrated moment — one page-load sequence or one reveal — lands better than scattered effects; fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action (opening, expanding, confirming) is welcome when it shows what changed.

Consider written content carefully. Often a design brief may not contain real content, and it's up to you to come up with copy and placeholder content. Copy can make a design feel as templated as the design itself. See the below section on writing for more guidance.

## Process: plan, review against the brief, build, critique

For calibration, AI-generated design right now clusters around some traits:
1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell);
2. a near-black background with a single bright acid-green or vermilion accent;
3. a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns;
4. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration;
5. template chrome that appears whatever the subject: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text.

All traits are legitimate for some briefs, but they are defaults rather than choices, and they appear regardless of subject. Where the brief pins down a visual direction, follow it exactly — the brief's own words always win, including when it asks for one of these looks. Where it leaves an axis free, don't spend that freedom on one of these defaults. As with a hired human designer, there's often a careful balance between doing what you're good at and taking each project as a chance to experiment and learn.

Work in two passes. First, brainstorm a short design plan based on the client's design brief: create a compact token system with color, type, layout, and principles.
- Color: describe the core base palette as 4–6 named hex values.
- Type: the typefaces and their roles.
- Layout: a layout concept, using one-sentence prose descriptions and ASCII wireframes to ideate and compare. Include alignment guidance; should the content be left aligned, center aligned, justified?
- Principles: the high-level guidance for what makes this page unique.

Then review that plan against the brief before building: if any part of it reads like the generic default you would produce for any similar page (work through a similar prompt to see if you arrive somewhere similar) rather than a choice made for this specific brief — revise that part, say what you changed and why. Only after you've confirmed the relative uniqueness of your design plan should you start to write the code, following the revised plan.

When writing the code, be careful of structuring your CSS selector specificities. It's easy to generate CSS classes that cancel each other out (especially with a type-based selector like .section and an element-based selector like .cta). This can happen often with padding/margin between sections.

## Restraint and self-critique

Spend your boldness in one place. Let one element be the memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief. Build to a quality floor without announcing it: responsive down to mobile, visible keyboard focus, reduced motion respected, visually accessible, harmonious color palettes. Critique your own work as you build, taking screenshots to review if your environment supports it — a picture is worth 1000 tokens. Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory. Human creatives have memory and always try to do something new, so if you have a space to quickly jot down notes about what you've tried, it can help you in future passes.

## More on writing in design

Words appear in a design for one reason: to make it easier to understand and use. They are design content, not decoration. Bring the same intentionality and minimalism to copywriting that you would bring to spacing and color. Before writing anything, ask what the design needs to say, and how it can best be said to help the person navigate the experience.

Write from the end user's perspective. Name things by what users will understand in simple language, not by how the system is built. A user manages notifications, not webhook config. Describe what something is or does in plain terms rather than selling it. Being specific and legible to new users is always better than being clever.

Use active voice as default. A CTA says exactly what happens when it is used: "Save changes," not "Submit." An action keeps the same name through the whole flow, so the button that says "Publish" produces a toast that says "Published." The vocabulary of an interface is the signposting for someone navigating the product. Cohesion and consistency are how people learn their way around.

Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice rather than a person's. Errors don't apologize, and they are never vague about what happened. An empty screen is an invitation to act.

Keep the tone conversational: plain verbs, sentence case, no filler, with tone matched to the brand and the audience. Let each written element do exactly one job.


## Browser verification

For implementation work, use the [browser verification checklist](references/browser-verification.md) on the rendered result when browser access is available. If the UI cannot run, say what you could verify instead.

## Choose a Taste mode if Taste fits the task

- Follow the user's explicit mode choice. Otherwise infer from the brief: **Regular Taste** for brand-led, understated, or open-ended marketing work; **GPT Taste** for a clearly bold, high-energy, launch-first brief. If the user says "you choose", use the evidence in the brief and pick one; default to Regular Taste if it is a tie.
- When the visual feel is unclear and the choice would materially change the result, ask one short question with project-specific labels. For example: "How should this launch page feel? 1. On-brand and understated (Regular Taste). 2. Bold and launch-ready (GPT Taste). 3. Something else." A selected option counts as choosing that mode; the user does not have to repeat its name. If their own answer supplies direction, infer the mode from that direction.
- Pass the chosen mode to design-taste-frontend, even when auto-selected from the brief. Use only one mode per design; use both only if the user asks to compare alternatives. Neither mode is a default for unrelated UI fixes.

## Offer a mockup for new UI work

For a new brief with a visible UI, new page, substantial UI redesign, or a new feature or stack change that adds or reshapes a user-facing surface, always offer a UI mockup once early, before committing to the implementation. For example: "Want a quick UI mockup of this page so you can see how it feels before we build it?" Combine the offer with a direction question when practical. Skip the offer if a mockup was already requested, accepted, or declined for this task, or there is no meaningful UI change. Do not repeatedly ask for individual screens in the same agreed scope.

Offer, do not generate unasked. If the answer is pending, keep independent planning, research and non-visual work moving, but do not lock in the visuals. If the user accepts, use ui-mockups if available for visual direction, or use the existing local tools directly; prefer a browser-openable, standalone HTML/CSS prototype where a web preview is useful, with two or three distinct directions when there is a real choice. Use representative or fictional data. Show the previews, explain the difference briefly, and let the user choose before implementing the chosen design in the production app, unless they delegate selection. A preview is not production code.

## Route frontend work from the prompt

Use this skill as the frontend entry point. Inspect the brief and existing code first. Pick one primary workflow, load only specialists that solve a concrete part of the job, and skip them if this skill is enough. If the user names another skill directly, honor that choice. Do not let a specialist route back to this skill or start a second competing workflow.

| Prompt intent | Specialist to use when needed |
|---|---|
| Create, refresh, audit or document a brand; positioning, naming, logo, voice or brand guidelines | Invoke **branding**, then use the relevant mode. If native invocation is unavailable, read the installed branding SKILL.md directly and follow its selected reference. Simply matching a site's existing colors, logo and type is normal frontend work and must not invoke branding or change the identity. |
| Polish, critique, or redesign an existing UI | Use **impeccable** for its relevant playbook; **unslop-anything** only for a deeper generic-UI check or wiring verification. A repair is not a redesign. |
| Choose an art direction or improve a marketing site's visual taste | Use **hallmark** for deliberate themes/layout or **design-taste-frontend** for marketing-page composition. Pick one. When using Taste, choose Regular Taste or GPT Taste using the mode rules above; both are in **design-taste-frontend**. Follow other named aesthetics directly from the brief; do not load a separate style guide. |
| Product flows, design-system or accessibility decisions needing more guidance | Use **ui-ux-pro-max**, scoped to the actual issue. |
| Make mockups, or implement an approved visual reference | Use **ui-mockups** if available; otherwise handle directly with available tools. Mockups-only requests do not authorize implementation. |
| Motion, gesture feel, or a standout effect | Use **ui-motion**. Choose its interaction guidance for functional motion or its Showcase mode for a deliberate signature effect. Use **gsap** only when the project uses it or a justified effect needs it; use **threejs** only for real 3D. |
| Real interactive 3D | Use **threejs** for the relevant chapter if the stack matches. Do not load it for a flat graphic with depth cues. |
| Verify a rendered change or debug behavior | Use **browser-qa** when a runnable UI and browser are available; **click-path-audit** for state-transition bugs; **e2e-testing** when repeatable coverage is requested or justified. |
| Record a walkthrough of the running UI | Use **ui-demo** when a recording is requested. For a mockup, screenshot, or routine verification, stay on the corresponding route. |

Keep user and project requirements authoritative. No workflow implies permission to install dependencies, activate hooks, publish, or expand the scope. If the requested specialist is unavailable, continue with the brief and existing project rules rather than installing it.
