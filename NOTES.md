# Accessibility playground notes

## What the hand-built version handled
- Implemented keyboard support for the modal dialog with Escape to dismiss, Tab trapping inside the dialog, and arrow-key movement between controls while it is open.
- Added arrow-key handling for tabs and a focusable disclosure trigger.

## What shadcn handled that I missed
- shadcn's dialog primitives manage focus restoration more robustly by keeping the open state and dismissal lifecycle in one controlled API, while my version restores focus through a cleanup effect and a stored trigger reference.
- shadcn's tabs implementation includes more precise roving-focus behavior and focus management for Home/End and arrow keys, while my version uses a smaller manual implementation with explicit refs and requestAnimationFrame.
- shadcn's dialog and tabs also provide polished, accessible prop typing and composition hooks without any `any` escapes, whereas my version relies on explicit interfaces and simple component props.
