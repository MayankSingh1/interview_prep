# Flow 5 — Live interview

No sidebar. Header: `{role} interview`, Timer, ModeBadge, End.

---

## L01 Standard interview

**Layout**

```
┌──────────────────────────────────────────────────────────┐
│ Lead Product Designer interview              42:18  Hard │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  AI interviewer                                          │
│  "Tell me about a product decision where you had to      │
│   balance user needs against business constraints."      │
│                                                          │
│  Follow-up 1 of 4   (when in L04)                        │
│                                                          │
├──────────────────────────────────────────────────────────┤
│  AnswerComposer                                          │
│  [ Answer ]  [ Submit ]                                  │
└──────────────────────────────────────────────────────────┘
```

**Ask state:** bubble visible, composer idle.

**Listening (L03):** mic recording, waveform or simple "Recording {mm:ss}". Stop → transcribe → edit → submit. Or type.

**Evaluating:** composer disabled, bubble may show nothing extra (do not show "scoring").

**L04 Follow-up:** new bubble, FollowUpChip. Same composer.

**L05 Coach only:** Hint, Pause, Retry last answer. Hint opens a short structure prompt, not a sample answer. Pause freezes timer. Interviewer and Hard hide these.

**Hard:** may insert an interrupt line while recording. Time-box banner: "You have 45 seconds to land the result."

**End:** confirm modal.

**AI I/O:** Interview Engine lines only. No scores.

**Analytics:** `interview_started`, `answer_submitted`, `follow_up_asked`, `coach_hint_used`.

**Error:** model timeout copy from AI spec. Mic error: type.

---

## L02 Whiteboard

See [07-voice-and-whiteboard.md](../07-voice-and-whiteboard.md).

Submit solution → evaluation (may still have remaining verbal questions; Submit ends the design portion and runs Evaluation Engine).

Canvas error: text-only continue.

---

## L06 Time up

**Copy:** "Time is up" "We saved your answers. Remaining questions will not be asked."

**Primary:** See evaluation → E01.

**Analytics:** `time_up`, `interview_completed`.
