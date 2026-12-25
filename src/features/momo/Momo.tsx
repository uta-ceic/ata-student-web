import { ArrowUp, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ScreenProps } from '../../app/screen'
import { Bear } from '../../shared/components/Bear'
import { ask, suggestions } from './answer'

export function Momo({ data, profile, settings, open, close }: ScreenProps & { open: boolean; close: () => void }) {
  const box = useRef<HTMLDialogElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  const [lines, setLines] = useState<{ me: boolean; text: string }[]>([])

  useEffect(() => { if (open) box.current?.showModal(); else box.current?.close() }, [open])
  useEffect(() => { log.current?.scrollTo(0, log.current.scrollHeight) }, [lines])
  const send = (q: string) => {
    if (!q.trim()) return
    setLines((l) => [...l, { me: true, text: q }, { me: false, text: ask(q, data, profile, settings) }])
    setText('')
  }
  return (
    <dialog ref={box} className="momo" onClose={close} onClick={(e) => { if (e.target === box.current) close() }} aria-labelledby="momo">
      <header><Bear /><div><h2 id="momo">Momo</h2><p>Answers from your timetable, on this device</p></div><button onClick={close} aria-label="Close"><X /></button></header>
      <div className="log" ref={log} aria-live="polite">
        <p className="bubble">Hi{profile.firstName && ` ${profile.firstName}`}. Ask me about your classes, teachers or the way to campus.</p>
        {lines.map((l, i) => <p key={i} className={l.me ? 'bubble me' : 'bubble'}>{l.text}</p>)}
      </div>
      <div className="suggest">{suggestions(data, profile).map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); send(text) }}>
        <input id="question" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question" aria-label="Question" autoComplete="off" />
        <button aria-label="Send"><ArrowUp /></button>
      </form>
    </dialog>
  )
}
