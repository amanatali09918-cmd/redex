import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PasteActions from './PasteActions'
import { formatDate } from '../lib'

export default function ViewPaste() {
  const { id } = useParams()
  const navigate = useNavigate()
  const paste = useSelector((s) => s.paste.pastes.find((p) => p._id === id))

  if (!paste) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-xl font-semibold">Paste not found</h1>
        <p className="mt-2 text-muted">It may have been deleted, or it was saved in a different browser.</p>
        <Link to="/pastes" className="btn mt-6">Back to my pastes</Link>
      </div>
    )
  }

  return (
    <article>
      <h1 className="break-words text-3xl font-bold tracking-tight">{paste.title}</h1>
      <p className="mt-2 text-xs text-muted">
        Created {formatDate(paste.createAt)}
        {paste.updatedAt && paste.updatedAt !== paste.createAt && ` · Updated ${formatDate(paste.updatedAt)}`}
      </p>
      <div className="mt-4">
        <PasteActions paste={paste} onDeleted={() => navigate('/pastes')} />
      </div>
      <pre className="mt-5 overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-line bg-panel p-4 font-mono text-sm leading-relaxed">
        {paste.content || 'No content'}
      </pre>
    </article>
  )
}
