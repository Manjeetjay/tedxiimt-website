import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded bg-rose-600" />
          <div className="leading-tight">
            <Link to="/" className="text-white font-extrabold tracking-tight">TEDx<span className="text-rose-500">IIMT</span></Link>
            <div className="text-xs text-white/60">IIMT University</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/">Home</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/about">About</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/speakers">Speakers</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/schedule">Event Details</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/team">Team</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/sponsors">Sponsors</NavLink>
          <NavLink className={({isActive}) => `hover:text-rose-400 ${isActive ? 'text-rose-400' : ''}`} to="/mystery">Mystery</NavLink>
          <NavLink className={({isActive}) => `px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white`} to="/schedule#tickets">Get Tickets</NavLink>
        </nav>
      </div>
    </header>
  )
}


