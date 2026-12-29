import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSession } from '../context/session'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/opportunities', label: 'Find internships' },
  { to: '/#about', label: 'About' },
]

function linkStyle(isActive) {
  const line = isActive ? 'border-carriage' : 'border-transparent hover:border-carriage/30'
  return `inline-block border-b-2 py-1 ${line}`
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useSession()
  const { pathname, hash } = useLocation()
  const closeMenu = () => setIsOpen(false)

  const accountLink = 'rounded-full bg-carriage px-5 pt-2 pb-1.5 font-medium text-white transition-colors hover:bg-carriage-light'

  return (
    <header className="sticky top-0 z-20 bg-berth">
      <nav aria-label="Main" className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 px-5 py-4 sm:px-8">
        <Link to="/" onClick={closeMenu} className="mr-auto flex items-center gap-3 font-display text-2xl text-carriage">
          <img src="/favicon.svg" alt="" className="size-8" />
          InternTrack
        </Link>

        <Link
          to={user ? '/profile' : '/login'}
          onClick={closeMenu}
          aria-label={user ? 'Your profile' : 'Log in'}
          className={`grid size-11 place-items-center rounded-full hover:bg-berth-deep md:order-last ${user ? 'bg-carriage text-white hover:text-ink' : ''}`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-[1.5]">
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
          className="-ml-6 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-berth-deep md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-[1.5]">
            <path d={isOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>

        <ul
          id="main-links"
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col items-start gap-3 pt-5 pb-2 md:flex md:w-auto md:flex-row md:items-center md:gap-9 md:p-0`}
        >
          {links.map((link) => {
            const isActive = link.to.startsWith('/#') || link.to === '/' ? pathname + hash === link.to : pathname.startsWith(link.to)
            return (
              <li key={link.to}>
                <Link to={link.to} onClick={closeMenu} aria-current={isActive ? 'page' : undefined} className={linkStyle(isActive)}>
                  {link.label}
                </Link>
              </li>
            )
          })}
          {!user && (
            <li className="md:hidden lg:block">
              <Link to="/signup" onClick={closeMenu} className={accountLink}>
                Create account
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
