import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import PasteActions from './PasteActions'
import { formatDate } from '../lib'

export default function Paste() {
  const pastes = useSelector((s) => s.paste.pastes)
  const [term, setTerm] = useState('')
  const q = term.trim().toLowerCase()
  const list = pastes.filter((p) => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q))

  return (
    <div>
      <input
        type="search"
        className="field"
        placeholder="Search by title or content"
        aria-label="Search pastes"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />

      {pastes.length === 0 ? (
        <div className="py-20 text-center">
          <h1 className="text-xl font-semibold">No pastes yet</h1>
          <p className="mt-2 text-muted">Saved pastes show up here.</p>
          <Link to="/" className="btn btn-primary mt-6">Write your first paste</Link>
        </div>
      ) : list.length === 0 ? (
        <p className="py-16 text-center text-muted">No pastes match "{term}".</p>
      ) : (
        <ul className="mt-4">
          {list.map((p) => (
            <li key={p._id} className="border-b border-line py-5">
              <div className="flex items-baseline justify-between gap-4">
                <Link to={`/pastes/${p._id}`} className="truncate text-lg font-semibold hover:text-mark">
                  {p.title}
                </Link>
                <time className="shrink-0 text-xs text-muted">{formatDate(p.createAt)}</time>
              </div>
              <p className="mt-2 line-clamp-2 whitespace-pre-wrap break-words font-mono text-sm text-muted">
                {p.content || 'No content'}
              </p>
              <div className="mt-3">
                <PasteActions paste={p} showView />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
