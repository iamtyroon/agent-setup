# Change verification

- **Test an existing fix:** use verification-loop as a checklist. Run the narrow reproduction or regression first. Select relevant build, lint, types and neighboring checks; do not apply a universal coverage threshold. Compare to baseline when possible and separate pre-existing failures.
- **Write a test first:** use tdd-workflow where test-writing was requested. Capture externally visible behavior, see the narrow test fail for the intended reason, let the authorized fix make it pass, then run neighboring coverage. Do not test implementation trivia or remove a failing assertion to force a pass.
- **Release readiness:** use verification-loop to gather evidence for the relevant build and tests. Add delivery-gate only for an explicit readiness assessment. Report open gates and do not ship automatically.
