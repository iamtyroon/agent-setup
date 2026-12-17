---
name: ui-demo
description: Record a requested walkthrough, screen recording, or feature demo of a runnable web UI with Playwright. Not for mockups, unrelated UI fixes, or ordinary screenshots.
license: MIT
metadata:
  origin: ECC (adapted for Agent Setup)
---

# UI Demo

Use the existing Playwright script library and Chromium. Start with the shortest journey that shows the requested feature working. Reuse an existing local preview or a disposable fixture and test account with fictional data. Confirm the subject or audience only when it changes what to record.

1. **Discover:** inspect actual pages and identify accessible locators, entry state and the result to show. Separate recording from ordinary browser QA.
2. **Rehearse:** run the journey without recording. Fail on missing steps or an unverified result. Keep submissions and other side effects local, mocked, or expressly authorized.
3. **Record:** replay in a clean browser context using Playwright video recording at a viewport appropriate to the brief (1280 × 720 for a typical desktop demo). Aim for a clear start, action and result; add short pauses and a discreet cursor or caption only if useful. Restore overlays after navigation if used.
4. **Verify:** close the browser context to finalize the video. Check the file opens, includes the intended result, and exposes no credentials, personal information, or private tabs. Report the file path and any missing steps. Use WebM by default; convert only when needed and with an available trusted encoder.

Use a fresh, isolated browser profile. Do not use signed-in personal sessions, copy credentials, install hooks, make real transactions, or publish/upload the recording unless separately authorized. If browser binaries are missing, report the blocker and follow existing project setup; do not silently bootstrap external helpers. If a step fails, do not present a partial clip as verified.

Adapted from [ECC UI Demo](https://github.com/affaan-m/ECC/blob/212717e508c9a0f30032cda16d192cc5c3fa976b/skills/ui-demo/SKILL.md). See the bundled MIT license.
