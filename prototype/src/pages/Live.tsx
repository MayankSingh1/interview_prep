import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Banner, Button, ButtonLink, TextArea } from '../components/ui'
import { followUp, questions } from '../mock'
import { useStore } from '../store'

export function LiveInterview() {
  const { draft, answers, setAnswers, followUpsAsked, setFollowUpsAsked } = useStore()
  const nav = useNavigate()
  const [qIndex, setQIndex] = useState(0)
  const [text, setText] = useState('')
  const [recording, setRecording] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hint, setHint] = useState(false)
  const [endAsk, setEndAsk] = useState(false)
  const [inFollowUp, setInFollowUp] = useState(false)
  const q = questions[qIndex]
  const remaining = useMemo(() => '42:18', [])

  function submit() {
    const nextAnswers = [...answers, text]
    setAnswers(nextAnswers)
    const weak = text.trim().length < 80
    if (weak && followUpsAsked < 4 && !inFollowUp) {
      setFollowUpsAsked(followUpsAsked + 1)
      setInFollowUp(true)
      setText('')
      return
    }
    if (qIndex >= questions.length - 1) {
      nav('/evaluation')
      return
    }
    setInFollowUp(false)
    setQIndex(qIndex + 1)
    setText('')
    setHint(false)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="flex h-14 items-center justify-between border-b border-rule px-4">
        <p className="text-sm font-medium">
          {draft.role} interview
        </p>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-mono">{remaining}</span>
          <span className="border border-rule px-2 py-0.5 capitalize">{draft.mode}</span>
          <button className="underline" onClick={() => setEndAsk(true)}>
            End
          </button>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8">
        <p className="text-sm text-ink-3">AI interviewer</p>
        <p className="mt-3 text-xl leading-snug">{inFollowUp ? followUp : q.prompt}</p>
        {inFollowUp ? (
          <p className="mt-3 text-sm text-ink-3">Follow-up {followUpsAsked} of 4</p>
        ) : null}
        {hint ? (
          <p className="mt-4 border border-rule p-3 text-sm text-ink-2">
            Name your decision, the trade-off, and a measurable result. Avoid “we” without “I”.
          </p>
        ) : null}
        {paused ? <Banner tone="warn">Paused. Timer is frozen in a real session.</Banner> : null}
        {recording ? <p className="mt-4 text-sm text-accent">Recording...</p> : null}
        {transcribing ? <p className="mt-4 text-sm text-ink-3">Transcribing...</p> : null}
        <TextArea
          className="mt-8 min-h-40"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your answer, or use Answer to mock voice."
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              setRecording(true)
              setTimeout(() => {
                setRecording(false)
                setTranscribing(true)
                setTimeout(() => {
                  setTranscribing(false)
                  setText(
                    'I worked with the team on onboarding. We improved some metrics after a few experiments.',
                  )
                }, 800)
              }, 900)
            }}
          >
            Answer
          </Button>
          <Button onClick={submit} disabled={!text.trim() || paused}>
            Submit
          </Button>
          {draft.mode === 'coach' ? (
            <>
              <Button variant="ghost" onClick={() => setHint(true)}>
                Hint
              </Button>
              <Button variant="ghost" onClick={() => setPaused(!paused)}>
                {paused ? 'Resume' : 'Pause'}
              </Button>
            </>
          ) : null}
          <ButtonLink to="/interview/time-up" variant="ghost">
            Simulate time up
          </ButtonLink>
        </div>
      </div>
      {endAsk ? (
        <div className="fixed inset-0 flex items-center justify-center bg-ink/40 p-4">
          <div className="max-w-sm border border-rule bg-paper p-6">
            <p className="font-medium">End this interview?</p>
            <p className="mt-2 text-sm text-ink-2">Your answers so far will still be scored.</p>
            <div className="mt-6 flex gap-2">
              <Button onClick={() => nav('/evaluation')}>End</Button>
              <Button variant="secondary" onClick={() => setEndAsk(false)}>
                Keep going
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function TimeUp() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-paper px-6">
      <h1 className="text-2xl font-semibold">Time is up</h1>
      <p className="mt-3 max-w-md text-center text-ink-2">
        We saved your answers. Remaining questions will not be asked.
      </p>
      <ButtonLink to="/evaluation" className="mt-8">
        See evaluation
      </ButtonLink>
    </div>
  )
}

type Node = { id: number; x: number; y: number; w: number; h: number; label: string }

export function Whiteboard() {
  const nav = useNavigate()
  const { draft } = useStore()
  const [nodes, setNodes] = useState<Node[]>([
    { id: 1, x: 40, y: 40, w: 140, h: 64, label: 'User' },
    { id: 2, x: 40, y: 140, w: 140, h: 64, label: 'Flow' },
  ])
  const [tool, setTool] = useState<'rect' | 'text' | 'pen'>('rect')

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="flex h-14 items-center justify-between border-b border-rule px-4">
        <p className="text-sm font-medium">{draft.role} · Whiteboard</p>
        <div className="flex items-center gap-3 text-sm">
          <span className="font-mono">28:42</span>
          <Button onClick={() => nav('/evaluation')}>Submit solution</Button>
        </div>
      </header>
      <div className="grid flex-1 lg:grid-cols-[20rem_1fr]">
        <aside className="border-b border-rule p-4 lg:border-b-0 lg:border-r">
          <p className="text-sm text-ink-3">AI interviewer</p>
          <p className="mt-3 text-lg">Design a better onboarding experience for first-time borrowers.</p>
        </aside>
        <div>
          <div className="flex gap-2 border-b border-rule px-3 py-2 text-sm">
            {(['rect', 'text', 'pen'] as const).map((t) => (
              <button
                key={t}
                className={`h-9 px-3 ${tool === t ? 'bg-inset' : ''}`}
                onClick={() => setTool(t)}
              >
                {t}
              </button>
            ))}
            <button
              className="h-9 px-3"
              onClick={() =>
                setNodes((n) => [
                  ...n,
                  {
                    id: Date.now(),
                    x: 80 + n.length * 12,
                    y: 80,
                    w: 140,
                    h: 64,
                    label: tool === 'text' ? 'Note' : 'Frame',
                  },
                ])
              }
            >
              Add
            </button>
          </div>
          <div className="relative min-h-[28rem] bg-inset">
            {nodes.map((node) => (
              <div
                key={node.id}
                className="absolute border border-ink bg-paper px-3 py-2 text-sm"
                style={{ left: node.x, top: node.y, width: node.w, height: node.h }}
              >
                {node.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
