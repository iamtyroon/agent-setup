# Browser verification (from Frontend Design Codex)

Run the app and verify the visible product, not just the build.

1. Start the local dev server when needed and record the URL.
2. Prefer the Codex Browser plugin for local targets. Use Playwright when Browser is unavailable or when scripted screenshots are more reliable.
3. Check desktop and mobile widths.
4. Click through the core workflow: navigation, filter, tab, form, playback, selection, game control, or primary CTA.
5. Inspect typography, color, spacing, responsive behavior, icon treatment, asset loading, focus states, and motion.
6. Capture a screenshot when practical and compare it against the concept, reference, or written visual direction.
7. Keep fixing if there is clipped content, unreadable text, inert controls, placeholder visuals, stale debug UI, mobile overflow, or a generic template-like result.
