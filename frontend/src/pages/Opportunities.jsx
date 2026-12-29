import { useState } from 'react'
import ButtonLink from '../components/ButtonLink'
import Field from '../components/Field'
import PageHeader from '../components/PageHeader'
import { useSession } from '../context/session'
import { platforms } from '../data/platforms'

function Opportunities() {
  const { user } = useSession()
  const [role, setRole] = useState(user?.lookingFor || 'Frontend intern')
  const isStudent = user?.role === 'student'
  const allowed = platforms.filter((platform) => user?.platforms?.[platform.id]?.allowed)

  return (
    <>
      <title>Opportunities | InternTrack</title>
      <PageHeader title="Opportunities">Search every website you allowed without typing the role again on each one.</PageHeader>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        {allowed.length === 0 ? (
          <div className="max-w-xl">
            <h2 className="text-3xl text-carriage sm:text-4xl">{isStudent ? 'Allow your first website' : 'Log in as a student'}</h2>
            <p className="mt-3 mb-7">
              {isStudent
                ? 'Choose the websites you use in your profile. Their searches will appear here.'
                : 'Students choose which websites to search from their profile.'}
            </p>
            <ButtonLink to={isStudent ? '/profile' : '/login/student'}>{isStudent ? 'Choose websites' : 'Go to student login'}</ButtonLink>
          </div>
        ) : (
          <>
            <div className="max-w-xl">
              <Field name="role" label="Role" value={role} onChange={(event) => setRole(event.target.value)} />
            </div>
            <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
              {allowed.map((platform) => (
                <li key={platform.id} className="flex flex-wrap items-center justify-between gap-4 border-t border-berth-deep py-6">
                  <div>
                    <h2 className="text-2xl">{platform.name}</h2>
                    <p className="text-soft">{platform.search ? `Searches for ${role.trim() || 'internship'}` : 'Opens the website, search there'}</p>
                  </div>
                  <a
                    href={platform.search ? platform.search(role.trim() || 'internship') : platform.page}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-carriage px-6 pt-2.5 pb-2 font-medium text-white transition-colors hover:bg-carriage-light"
                  >
                    {platform.search ? 'Search' : 'Open'}
                    <span className="sr-only"> {platform.name} in a new tab</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-soft">
              Listings open on the original website. Bringing them into InternTrack automatically is not available yet, and will need each
              website&apos;s permission.
            </p>
          </>
        )}
      </section>
    </>
  )
}

export default Opportunities
