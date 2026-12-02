import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import { removeFromPastes } from '../redux/pasteSlice'
import { copyText } from '../lib'

export default function PasteActions({ paste, showView = false, onDeleted }) {
  const dispatch = useDispatch()

  async function copy() {
    ;(await copyText(paste.content)) ? toast.success('Copied to clipboard') : toast.error("Couldn't copy")
  }

  async function share() {
    const url = `${window.location.origin}/pastes/${paste._id}`
    if (navigator.share) {
      try {
        await navigator.share({ title: paste.title, text: paste.content.slice(0, 200), url })
        return
      } catch (e) {
        if (e.name === 'AbortError') return
      }
    }
    ;(await copyText(url)) ? toast.success('Link copied') : toast.error("Couldn't copy the link")
  }

  function remove() {
    if (!window.confirm(`Delete "${paste.title}"? This can't be undone.`)) return
    dispatch(removeFromPastes(paste._id))
    toast.success('Paste deleted')
    onDeleted?.()
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Link to={`/?pasteId=${paste._id}`} className="btn">Edit</Link>
      {showView && <Link to={`/pastes/${paste._id}`} className="btn">View</Link>}
      <button className="btn" onClick={copy}>Copy</button>
      <button className="btn" onClick={share}>Share</button>
      <button className="btn btn-danger" onClick={remove}>Delete</button>
    </div>
  )
}
