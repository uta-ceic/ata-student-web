import type { ReactNode } from 'react'

export function Head({ over, title, children, action }: { over: string; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <header className="head">
      <div><p className="over">{over}</p><h1>{title}</h1>{children && <p className="sub">{children}</p>}</div>
      {action}
    </header>
  )
}
