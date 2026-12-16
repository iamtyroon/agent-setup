---
name: ui-mockups
description: "Create web or mobile UI mockups, or implement a visual reference as a frontend when asked."
---

# UI Mockups
 
Choose the deliverable before choosing a reference:
 
1. Mockups only: pick web or mobile. Design the key surface first, establish hierarchy and component rules, then keep additional sections or screens coherent. Do not modify production UI.
2. Implement from a reference: use the user's supplied or approved reference first. Do not generate a replacement unless the brief asks for exploration. Build accessible, responsive, code-native UI, then compare the rendered result to the reference.
 
If both are requested, share the visual direction across the steps instead of planning twice. Use the selected chapter for specific details. Its default image-generation, image-count, and aesthetic prescriptions are subordinate to the requested deliverable and available tools.

## Choose a visual direction

Before making a new mockup, reuse the brief, existing brand or UI, and any direction already chosen in Frontend Design. If meaningful choices are still open, ask one short question with 2-4 concrete options grounded in the project, plus room for a custom answer. Use a picker if available, otherwise numbered choices. For example, for a product hero: "Should this be a static editorial layout, a motion-led reveal, or an interactive 3D product view?" Offer 3D only when it could serve the brief. If the unclear choice is visual feel instead, ask about that (e.g. understated and on-brand vs. bold and launch-ready).

If the user picks a broad option, ask one focused follow-up about the intended result only where needed. For "3D", ask whether they want to show the object from different angles, improve a specific animation, or explore light and materials. Skip questions when direction is already clear, the user delegates it, or you are implementing a faithful approved reference. Don't ask twice when Frontend Design already captured their choice.

## Use the right installed frontend specialists

Use the routing table in the same app's installed `frontend-design` skill as a catalog. Read that section only; don't invoke Frontend Design again or restart its intake, mockup offer, or build workflow. Select the smallest useful specialist set, honoring any explicit choice:

- Layout and feel: `hallmark` or `design-taste-frontend`; use Regular Taste for understated/brand-led work and GPT Taste for clearly bold, launch-first work when Taste fits. Use `branding` for new or changed identity, not to match an existing brand.
- Interaction and motion: `ui-motion` for functional transitions or its Showcase mode for a signature moment. Use the standalone `genjutsu-motion` if requested; don't duplicate Showcase guidance. Use `gsap` only for a relevant existing stack or a justified preview effect.
- 3D: use `threejs` for a requested working 3D interaction when appropriate to the stack; use static perspective, lighting, or storyboard frames if the brief only needs the look. Don't add an engine just to suggest depth.
- Product flows, polish, accessibility, and rendered checks: pick the matching specialists from the catalog only if needed and applicable to the preview or approved implementation. If unavailable, continue with project conventions; don't install anything.

Keep specialist output within the approved deliverable. Mockup-only can be an image or a standalone HTML prototype, not a production UI change. Prefer a browser-openable HTML preview when useful; use representative or fictional data. Offer 2-3 variants only if there is a meaningful choice, and let the user choose before production implementation unless they delegate. Respect reduced motion in interactive previews.

## Choose the relevant chapter

- Web mockup mode: art direction, first viewport, related section images: [read imagegen-frontend-web](references/imagegen-frontend-web/imagegen-frontend-web.md).
- Mobile mockup mode: native layout, safe areas, navigation, and screen-to-screen consistency: [read imagegen-frontend-mobile](references/imagegen-frontend-mobile/imagegen-frontend-mobile.md).
- Implementation from approved or requested mockups: visual analysis, reusable components, and rendered comparison: [read image-to-code](references/image-to-code/image-to-code.md).
