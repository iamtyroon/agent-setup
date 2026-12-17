# Existing skill and global instruction preservation

- **Surface:** skills installer for Claude Code.
- **Setup/reset:** Node.js 22+. The test creates a temporary home with a customized UI Mockups guide and a global instruction file containing local text on both sides of an old managed block. Its cleanup removes the temporary home; don't run against the live user account.
- **Run:** `node --test --test-name-pattern="target selection preserves" scripts/install-skills.test.mjs` from repo root.
- **Pass:** A customized `ui-mockups/SKILL.md` is unchanged; both surrounding instruction paragraphs remain; the old managed block is replaced; other clients are not installed. The test must run and pass, not be skipped by the name filter.
- **Evidence:** test runner pass/fail for `target selection preserves an existing skill and user instructions`. A routing diff alone doesn't prove local text stayed intact.
- **Keep current:** if routing markers or target behavior change, update the existing test and this card together, then run the full installer test suite.
