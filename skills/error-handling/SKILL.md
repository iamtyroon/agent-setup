---
name: error-handling
description: 'Design or review error paths, retries, timeouts and user-facing failures in an existing codebase.'
---

# Error Handling

Start with one failure case and locate the boundary that can handle it. Reuse existing error types and project conventions. Distinguish retryable transient problems from validation, permission and permanent errors. Add bounded timeouts and retries only where safe and idempotent. Preserve error causes for private diagnostics, avoid secrets in logs or messages, and return a useful next action. Test the normal path and the failure that motivated the change.
