# Voice and whiteboard

## Voice (MVP)

Capabilities: voice input, voice output, transcription, timing.

Analyze (after session, Evaluation Engine): pace, pauses, fillers, rambling, answer duration.

### Input

- AnswerComposer mic button. States: idle → recording → transcribing → editable transcript → submit.
- Candidate can edit the transcript before submit.
- If mic permission denied: type only. Error copy from global states.
- Silence timeout: 8 seconds after speech end in Interviewer and Hard. Coach waits until Submit.
- Prototype: mock transcription after 1.2s. No real STT.

### Output

- InterviewerBubble is always on screen as text.
- Optional spoken playback of the question. Toggle in live header: Voice on / Voice off. Default on for desktop if the browser allows.
- Prototype: no TTS. Toggle is visual only.

### Timing UI

- Session Timer in header (remaining).
- Per-answer elapsed in AnswerComposer.
- Evaluation may say: "Your answers averaged 2m 47s."

### Analysis display

Not shown live. On E04 / E05:

- Pace: words per minute vs a 120–160 target band.
- Fillers: count.
- Rambling: flag if answer > 3 minutes without a result statement.
- Pauses: long pause count (> 2s).

Video, eye contact, presence: out of MVP.

---

## Whiteboard (MVP)

Goal: whiteboard-capable, not Figma-intelligent.

### Layout (L02)

```
┌───────────────────────┬──────────────────────────────────┐
│ AI INTERVIEWER        │  Toolbar                         │
│ prompt                │  Canvas                          │
│ follow-ups            │                                  │
├───────────────────────┴──────────────────────────────────┤
│ Timer                         [ Submit solution ]        │
└──────────────────────────────────────────────────────────┘
```

Below 1024px: interviewer stacked above canvas.

### Tools

Select, rectangle, ellipse, text, pen, connector (flow), note.

Enough to show user flows, wireframes, and notes. No components library, no auto-layout, no design-system lint.

### Submit

Sends a snapshot (serialized nodes + PNG) with the conversation transcript to Evaluation Engine.

MVP evaluation uses: conversation quality + a coarse canvas checklist (has frames labeled, has a flow, has notes). No pixel-level design critique.

### AI conversation

Same Interview Engine as L01, same follow-up cap. Questions focus on clarification, framing, process, prioritization, trade-offs, metrics, validation.

### Timer

Same Timer component. Hard mode may time-box a section: "You have three minutes to frame the problem."

### Errors

Canvas fail: continue with text. Do not block the interview.

### Prototype

Local canvas with those tools. Submit navigates to evaluation with mock scores. No persistence beyond session state.
