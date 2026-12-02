import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar() {
  const count = useSelector((s) => s.paste.pastes.length)
  const link = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive ? 'bg-panel text-mark' : 'text-muted hover:text-fg'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight">
          <span className="rounded-sm bg-mark px-1 text-ink">re</span>dex
        </Link>
        <div className="flex gap-1">
          <NavLink to="/" end className={link}>New paste</NavLink>
          <NavLink to="/pastes" className={link}>
            My pastes{count > 0 && <span className="ml-1.5 text-xs text-muted">{count}</span>}
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
