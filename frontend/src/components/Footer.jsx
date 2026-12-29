import { Link } from 'react-router-dom'
import { useSession } from '../context/session'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/opportunities', label: 'Find internships' },
  { to: '/#about', label: 'About' },
]

// The LinkedIn and Instagram links are placeholders until InternTrack has its own pages.
const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Shalini25sristi/InternTrack',
    icon: <path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: <path d="M4 9v11M4 4v1M10 20V9M10 14c0-3 2-5 5-5s5 2 5 5v6" />,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17 7h.01" />
      </>
    ),
  },
]

const year = new Date().getFullYear()

function Footer() {
  const { user } = useSession()
  const accountLink = user ? { to: '/profile', label: 'Your profile' } : { to: '/login', label: 'Log in' }

  return (
    <footer className="mt-auto border-t border-berth/15 bg-carriage text-berth">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>© {year} InternTrack, by Shalini Sristi</p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[...links, accountLink].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-block py-2 underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="-ml-2 flex gap-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid size-11 place-items-center rounded-full hover:bg-carriage-light"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6 fill-none stroke-current stroke-[1.5]"
                >
                  {social.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
