import { Link } from 'react-router-dom'

const tones = {
  student: 'bg-berth text-ink',
  mentor: 'bg-leaf text-white',
}

// Puts the login form beside a panel that explains what the account can do.
function LoginLayout({ title, intro, tone, abilities, otherLogin, children }) {
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <title>{`${title} | InternTrack`}</title>
      <section className={`px-5 py-12 sm:px-8 lg:flex lg:justify-end lg:py-24 lg:pr-20 ${tones[tone]}`}>
        <div className="lg:w-full lg:max-w-lg">
          <h1 className="text-5xl tracking-[-0.02em] sm:text-6xl">{title}</h1>
          <p className="mt-4 text-xl">{intro}</p>
          <h2 className="mt-10 hidden text-2xl lg:block">What you will be able to do</h2>
          <ul className="mt-4 hidden lg:block">
            {abilities.map((ability) => (
              <li key={ability} className="border-t border-current/25 py-3">
                {ability}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="px-5 py-12 sm:px-8 lg:py-24 lg:pl-20">
        <div className="max-w-md">
          {children}
          <p className="mt-8">
            {otherLogin.question}{' '}
            <Link to={otherLogin.to} className="text-leaf underline decoration-1 underline-offset-6 hover:text-carriage">
              {otherLogin.label}
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}

export default LoginLayout
