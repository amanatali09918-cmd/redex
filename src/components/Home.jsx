import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addToPastes, updateToPastes } from '../redux/pasteSlice'

export default function Home() {
  const [params] = useSearchParams()
  const pasteId = params.get('pasteId')
  const pastes = useSelector((s) => s.paste.pastes)
  const existing = pasteId ? pastes.find((p) => p._id === pasteId) : null
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [title, setTitle] = useState(existing?.title ?? '')
  const [content, setContent] = useState(existing?.content ?? '')

  // Load (or clear) the form when switching between edit and new
  useEffect(() => {
    setTitle(existing?.title ?? '')
    setContent(existing?.content ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pasteId])

  function save() {
    if (!title.trim() && !content.trim()) {
      toast.error('Add a title or some content first')
      return
    }
    const now = new Date().toISOString()
    const paste = {
      _id: existing?._id ?? Date.now().toString(36),
      title: title.trim() || 'Untitled',
      content,
      createAt: existing?.createAt ?? now,
      updatedAt: now,
    }
    dispatch(existing ? updateToPastes(paste) : addToPastes(paste))
    toast.success(existing ? 'Paste updated' : 'Paste saved')
    navigate(`/pastes/${paste._id}`)
  }

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault()
      save()
    }
  }

  return (
    <div onKeyDown={onKeyDown}>
      <h1 className="text-sm font-medium text-muted">{existing ? 'Editing paste' : 'New paste'}</h1>
      <input
        className="mt-2 w-full border-0 border-b border-line bg-transparent pb-3 text-3xl font-bold tracking-tight placeholder:text-line focus:border-mark focus:outline-none"
        placeholder="Untitled"
        aria-label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="field mt-5 min-h-[50vh] resize-y font-mono text-sm leading-relaxed"
        placeholder="Paste or type your text or code here"
        aria-label="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="text-xs text-muted">
          {content.length} characters · {content ? content.split('\n').length : 0} lines · Ctrl+S to save
        </p>
        <button className="btn btn-primary" onClick={save}>
          {existing ? 'Update paste' : 'Save paste'}
        </button>
      </div>
    </div>
  )
}
