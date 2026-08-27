import { useRef, useState } from 'react'
import { inferDocInput, type DocInput, type DocRow } from '../mock'
import { useStore } from '../store'
import { Banner, Button, Field, TextInput } from './ui'

const FILE_ERROR = 'We could not read this file. Use PDF, DOCX, or TXT under 10 MB.'
const URL_ERROR = 'Enter a valid link, such as https://your-portfolio.com'
const MAX_BYTES = 10 * 1024 * 1024

function isUrl(value: string) {
  const v = value.trim()
  if (!v) return false
  try {
    const withProtocol = /^https?:\/\//i.test(v) ? v : `https://${v}`
    const u = new URL(withProtocol)
    return u.hostname.includes('.')
  } catch {
    return false
  }
}

function displayTitle(d: DocRow) {
  if (d.status === 'failed') return 'Failed'
  if (d.status === 'missing') return 'Missing'
  return d.title
}

function actionLabel(d: DocRow) {
  if (d.status === 'ready') return 'Replace'
  if (d.kind === 'LinkedIn') return 'Connect'
  return '+ Add'
}

function canToggleSource(kind: string) {
  return kind === 'Case study' || kind === 'Design system'
}

export function DocumentList({ allowAddCaseStudy = true }: { allowAddCaseStudy?: boolean }) {
  const { docs, setDocs } = useStore()
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({})

  const rows = docs.map((d) => ({ ...d, input: inferDocInput(d.kind, d.input) }))

  function persist(next: DocRow[]) {
    setDocs(next.map((d) => ({ ...d, input: inferDocInput(d.kind, d.input) })))
  }

  function startEdit(d: DocRow) {
    const input = inferDocInput(d.kind, d.input)
    setError('')
    if (input === 'file') {
      fileRefs.current[d.id]?.click()
      return
    }
    setEditing(d.id)
    setDraft(d.status === 'ready' ? d.title : '')
  }

  function saveUrl(id: string) {
    if (!isUrl(draft)) {
      setError(URL_ERROR)
      return
    }
    const title = draft.trim().replace(/^https?:\/\//i, '')
    persist(
      rows.map((x) =>
        x.id === id ? { ...x, title, status: 'ready', granted: true, input: 'url' } : x,
      ),
    )
    setEditing(null)
    setError('')
  }

  function saveFile(id: string, file: File | undefined) {
    if (!file) return
    const okType = /\.(pdf|docx?|txt)$/i.test(file.name)
    if (!okType || file.size > MAX_BYTES) {
      persist(rows.map((x) => (x.id === id ? { ...x, status: 'failed' } : x)))
      setError(FILE_ERROR)
      return
    }
    persist(
      rows.map((x) =>
        x.id === id
          ? { ...x, title: file.name, status: 'ready', granted: true, input: 'file' }
          : x,
      ),
    )
    setEditing(null)
    setError('')
  }

  function setInput(id: string, input: DocInput) {
    persist(rows.map((x) => (x.id === id ? { ...x, input } : x)))
    const d = rows.find((x) => x.id === id)
    setError('')
    if (input === 'file') {
      setEditing(null)
      queueMicrotask(() => fileRefs.current[id]?.click())
      return
    }
    setEditing(id)
    setDraft(d?.status === 'ready' ? d.title : '')
  }

  function addCaseStudy() {
    const id = `case-${Date.now()}`
    persist([
      ...rows,
      {
        id,
        kind: 'Case study',
        title: '',
        status: 'missing',
        granted: false,
        input: 'url',
      },
    ])
    setEditing(id)
    setDraft('')
    setError('')
  }

  return (
    <div>
      {error ? (
        <div className="mb-4">
          <Banner>{error}</Banner>
        </div>
      ) : null}
      <ul className="divide-y divide-rule border border-rule">
        {rows.map((d) => {
          const input = inferDocInput(d.kind, d.input)
          return (
            <li key={d.id} className="px-4 py-3">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium">{d.kind}</p>
                  <p className="truncate text-sm text-ink-3">{displayTitle(d)}</p>
                </div>
                <div className="flex shrink-0 gap-3 text-sm">
                  <button className="underline" type="button" onClick={() => startEdit(d)}>
                    {actionLabel(d)}
                  </button>
                  {d.kind !== 'Resume' && d.status !== 'missing' ? (
                    <button
                      className="text-danger underline"
                      type="button"
                      onClick={() =>
                        persist(
                          rows.map((x) =>
                            x.id === d.id
                              ? { ...x, status: 'missing', title: '', granted: false }
                              : x,
                          ),
                        )
                      }
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
              </div>
              <input
                ref={(el) => {
                  fileRefs.current[d.id] = el
                }}
                type="file"
                accept=".pdf,.doc,.docx,.txt,application/pdf"
                className="sr-only"
                onChange={(e) => {
                  saveFile(d.id, e.target.files?.[0])
                  e.target.value = ''
                }}
              />
              {editing === d.id && input === 'url' ? (
                <div className="mt-3 space-y-2">
                  <Field
                    label={d.kind === 'LinkedIn' ? 'LinkedIn URL' : `${d.kind} link`}
                    hint="Paste a public URL."
                  >
                    <TextInput
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="https://"
                      autoFocus
                    />
                  </Field>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" onClick={() => saveUrl(d.id)}>
                      Save link
                    </Button>
                    <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
                      Cancel
                    </Button>
                    {canToggleSource(d.kind) ? (
                      <Button type="button" variant="ghost" onClick={() => setInput(d.id, 'file')}>
                        Upload a file instead
                      </Button>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {canToggleSource(d.kind) && input === 'file' ? (
                <button
                  type="button"
                  className="mt-2 text-sm text-ink-3 underline"
                  onClick={() => setInput(d.id, 'url')}
                >
                  Use a link instead
                </button>
              ) : null}
            </li>
          )
        })}
      </ul>
      {allowAddCaseStudy ? (
        <button type="button" className="mt-4 text-sm underline" onClick={addCaseStudy}>
          + Add case study
        </button>
      ) : null}
    </div>
  )
}
