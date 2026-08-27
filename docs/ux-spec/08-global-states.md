# Global states

Applies to every screen unless the screen spec overrides.

## Loading

- Prefer Skeleton that matches the layout.
- Page-level load: skeleton the primary column, keep chrome visible.
- Button in flight: disable + "Saving" / "Generating" / "Starting" label.
- Extraction and JD analysis may take >3s. Use a stepped checklist (O04, I03), not a blank spinner.

## Empty

- Explain why it is empty and the next action.
- Home with no job target: H02, not a generic blank.
- Progress with no sessions: "Complete a practice session to see readiness." + Practice
- Profile with no documents: "Upload a resume so the interviewer has something to ask about."

## Error

- Inline ErrorBanner near the failing block.
- Form errors under the field.
- Network: "Could not reach the server. Retry."
- Upload: "We could not read this file. Use PDF, DOCX, or TXT under 10 MB."
- Mic: "Microphone permission is blocked. Type your answer, or enable the mic in the browser."
- Do not toast errors.

## Success

- Short Toast for save/export.
- Confirm profile, create target, generate plan: navigate forward. No extra success page.

## Offline

Banner: "You are offline. Live interview cannot start. Drafts stay on this device." Disable Start interview.

## Permission and confirm

- End interview: "End this interview? Your answers so far will still be scored." End / Keep going
- Remove evidence: "Remove this claim? It will not be used in interviews." Remove / Keep
- Sign out: immediate.

## Accessibility

- Contrast AA for body.
- Focus visible 2px.
- Hit targets 44px on mobile.
- Radar and bars have text values. Color is not the only signal.
- `prefers-reduced-motion`: no checklist animation, instant state change.
- Live interviewer speech has a text equivalent always on screen.

## Responsive

| Breakpoint | Behavior |
| --- | --- |
| < 768 | Single column, bottom tabs, full-width CTAs |
| 768–1023 | Collapsed rail icons or bottom tabs |
| >= 1024 | Sidebar + content. Live interview split pane. |

Whiteboard: stack interviewer above canvas below 1024.
