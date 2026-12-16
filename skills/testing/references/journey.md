# User journeys

- **Quick live browser check:** use browser-qa for rendered states, responsiveness and interactions on a local or approved test target.
- **The controls work individually but the journey breaks:** use click-path-audit to trace the relevant sequence and the state before and after each step; reproduce when possible.
- **Repeatable browser coverage:** use e2e-testing and the project's existing runner. Assert the user-visible outcome; use isolated data and deterministic cleanup where authorized. Keep a manual spot check separate.
- **Native Windows flow:** use windows-desktop-e2e when supported by the environment; do not run it for ordinary web UI. Tell the user if the available environment cannot cover the target.
