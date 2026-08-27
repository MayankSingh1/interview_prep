# Component inventory

Wireframe components shared by spec, prototype, and Figma. One icon family: Phosphor.

Every interactive component has default, hover, active, focus, disabled. Data components have loading, empty, error.

## Global

### AppShell

Desktop SH01 / mobile SH02. Props: `title`, `breadcrumb?`, `hideNav?` (live interview).

### TopBar

Wordmark, Search trigger, NotificationBell, AvatarMenu.

### SideNav

Five destinations. Badge on Interviews when an interview is within 48 hours.

### MobileTabBar

Five destinations. Active: ink + accent bar on top edge.

### SearchOverlay

Input, grouped results, keyboard: type to filter, Enter opens first, Esc closes.

### NotificationPanel

List of NotificationRow. Mark all read.

### Breadcrumb

Home / Interviews / Company A. Last item is current, not a link.

### EmptyState

Title, body, one primary action. Optional secondary text link.

### ErrorBanner

Inline, destructive border, message, optional Retry.

### Skeleton

Rectangles matching the loaded layout. No spinner as the primary loading pattern.

### Modal

Title, body, primary + secondary. Focus trap. Esc closes unless destructive confirm requires explicit choice.

### Toast

Transient confirmation only (saved, exported). Errors stay inline.

### Button

Variants: primary, secondary, ghost, destructive. Sizes: md, sm. Label never wraps on desktop.

### Input, Textarea, Select, FileDrop, Checkbox, Radio, Chip

Label above. Helper below. Error below helper. Placeholder is never the label.

### Tabs

Underline. Used on Interviews hub.

## Domain

### ReadinessScore

Large numeral + "/ 100" or "%". Caption: "Lead readiness" or "Overall interview readiness". Optional delta: "up 14% since July".

Loading: skeleton numeral. Empty: em dash + "Complete a session to see readiness."

### CompetencyBar

Label, track, percent. Track is a hairline rule with a filled segment. Not a colorful dashboard bar.

### CompetencyRadar

Polygon on 8–9 axes. Strongest and biggest gap called out in text under the chart. Never color-only meaning.

Empty: "Not enough sessions for a radar."

### EvidenceCard

Quote, competency tag, status chip (`unconfirmed` | `confirmed` | `missing` | `contradiction`), actions Edit / Remove (review) or none (read-only).

### JobTargetCard

Role, company, interview timing ("Interview in 5 days" or "No date yet"), readiness, View.

### PlanDayRow

Day index, title, minutes, why, completed check.

### PracticeTypeTile

Title + one-line description. Grouped under section labels, not a uniform bento of identical cards.

### InterviewerBubble

Interviewer text. In Hard mode, may show "Interrupted" chip. In Coach mode, optional Hint button.

### AnswerComposer

Textarea + Answer (voice toggle) + Submit. States: idle, recording, transcribing, submitting. Shows elapsed answer time.

### FollowUpChip

"Follow-up 2 of 4"

### STARBreakdown

Six or four labeled bars (STAR or design framework). Each bar has the criterion name and 0–100.

### ConcernList

Numbered only because order is interviewer priority. Title + body.

### RecommendationCard

Title, duration, why, Practice now.

### TranscriptTurn

Q/A blocks. Follow-ups nested. Download actions live in the page header, not per turn.

### WhiteboardCanvas

Toolbar: select, rect, ellipse, text, pen, connector, note. Canvas. Submit solution.

### Timer

`mm:ss` remaining. At 5:00, ink stays; at 1:00, use the warning token. At 0:00, navigate to L06.

### ModeBadge

Coach | Interviewer | Hard

## States matrix (minimum)

| Component | Empty | Loading | Error |
| --- | --- | --- | --- |
| JobTargetCard list | EmptyState add target | 2 skeleton cards | ErrorBanner retry |
| EvidenceCard list | "No evidence yet. Upload a resume." | 3 skeleton cards | "Extraction failed. Retry." |
| CompetencyRadar | copy above | skeleton polygon | "Could not load scores." |
| TranscriptTurn list | "No transcript. The session ended before an answer." | skeleton lines | "Transcript unavailable." |
| NotificationPanel | "No notifications yet." | skeleton rows | "Could not load notifications." |
| SearchOverlay | "No matches" | skeleton groups | "Search is unavailable." |
| WhiteboardCanvas | blank canvas with hint "Frame the problem first." | n/a | "Canvas failed to load. Continue with text only." |
| AnswerComposer | idle prompt | transcribing | "Microphone blocked. Type your answer." |

## Token names (wireframe)

Use these CSS variables in the prototype so Figma can stay aligned:

- `--paper` page
- `--ink` primary text
- `--ink-2` secondary
- `--ink-3` metadata
- `--rule` borders
- `--inset` input fill (slightly darker than paper)
- `--accent` readiness / demonstrated evidence
- `--warn` time-low / emergency
- `--danger` error / contradiction
- `--space` 8px base
