import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about', label: 'About' },
]

function linkStyle({ isActive }) {
  const line = isActive ? 'border-board' : 'border-transparent hover:border-white/50'
  return `inline-block border-b-4 px-1 py-2 font-semibold ${line}`
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="bg-ink text-white">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-4 py-3 sm:px-6">
        <Link to="/" onClick={closeMenu} className="mr-auto rounded-sm bg-board px-3 pt-2 pb-1 text-xl font-extrabold text-ink">
          InternTrack
        </Link>

        <Link
          to="/login"
          onClick={closeMenu}
          aria-label="Log in"
          className="grid size-11 place-items-center rounded-full hover:bg-white/15 md:order-last"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </svg>
        </Link>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="main-links"
          onClick={() => setIsOpen(!isOpen)}
          className="-ml-6 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15 md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-2">
            <path d={isOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>

        <ul
          id="main-links"
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col items-start gap-2 pt-4 pb-2 md:flex md:w-auto md:flex-row md:gap-7 md:p-0`}
        >
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} onClick={closeMenu} className={linkStyle}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
