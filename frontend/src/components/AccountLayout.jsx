import { NavLink } from 'react-router-dom'
import Hills from './Hills'

const tones = {
  student: 'bg-berth text-ink',
  mentor: 'bg-[#123f33] text-white',
}

// Puts the login or create account form beside a panel that explains what the account can do.
// "action" is "login" or "signup". The two tabs switch between the student and mentor pages.
function AccountLayout({ title, intro, role, action, abilities, linkState, children }) {
  const isMentor = role === 'mentor'

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <title>{`${title} | InternTrack`}</title>
      <section className={`relative overflow-hidden px-5 pt-10 pb-36 sm:px-8 lg:flex lg:justify-end lg:pt-20 lg:pr-20 lg:pb-80 ${tones[role]}`}>
        <div
          aria-hidden="true"
          className={`absolute right-[12%] rounded-full ${isMentor ? 'bottom-28 size-12 bg-berth lg:bottom-56 lg:size-16' : 'bottom-24 size-16 bg-brass lg:bottom-48 lg:size-24'}`}
        />
        <Hills tone={isMentor ? 'night' : 'day'} className="min-h-32 lg:min-h-72" />
        <div className="relative lg:w-full lg:max-w-lg">
          <h1 className="text-5xl tracking-[-0.02em] sm:text-6xl">{title}</h1>
          <p className="mt-4 text-xl">{intro}</p>
          <ul className="mt-10 hidden lg:block">
            {abilities.map((ability) => (
              <li key={ability} className="border-t border-current/25 py-3">
                {ability}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="px-5 py-10 sm:px-8 lg:py-20 lg:pl-20">
        <div className="max-w-md">
          <nav aria-label="Account type" className="mb-8 grid grid-cols-2 rounded-full bg-berth p-1.5 text-center">
            {['student', 'mentor'].map((name) => (
              <NavLink
                key={name}
                to={`/${action}/${name}`}
                state={linkState}
                className={({ isActive }) =>
                  `rounded-full pt-2.5 pb-2 font-medium transition-colors ${isActive ? 'bg-white text-carriage' : 'hover:text-carriage'}`
                }
              >
                {name === 'student' ? 'Student' : 'Mentor'}
              </NavLink>
            ))}
          </nav>
          {children}
        </div>
      </section>
    </div>
  )
}

export default AccountLayout
