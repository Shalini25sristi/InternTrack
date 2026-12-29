import { Link } from 'react-router-dom'
import { useSession, useWebsites } from '../context/session'
import WebsiteLink from './WebsiteLink'

// The student's own websites on the dashboard, ready to open.
function MyWebsites() {
  const { user } = useSession()
  const { websites } = useWebsites()

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <h2 className="text-3xl text-carriage sm:text-4xl">Your websites</h2>
      {websites.length === 0 && <p className="mt-3 max-w-xl text-xl">Add the internship websites you use, and open them all from here.</p>}
      <ul className="mt-7 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-4">
        {websites.map((website) => (
          <li key={website.id} className="border-t border-berth-deep py-5">
            <WebsiteLink website={website} role={user.lookingFor} />
          </li>
        ))}
      </ul>
      <Link to="/opportunities" className="mt-3 inline-block py-1 text-leaf underline decoration-1 underline-offset-6 hover:text-carriage">
        {websites.length ? 'Add or remove websites' : 'Choose websites'}
      </Link>
    </section>
  )
}

export default MyWebsites
