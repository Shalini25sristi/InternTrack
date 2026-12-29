import { Link } from 'react-router-dom'
import PageHeader from './PageHeader'

// Puts the login form beside a list of what that account can do.
function LoginLayout({ title, intro, tone, abilities, otherLogin, children }) {
  return (
    <>
      <title>{`${title} | InternTrack`}</title>
      <PageHeader title={title} tone={tone}>
        {intro}
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          {children}
          <p className="mt-6">
            {otherLogin.question}{' '}
            <Link to={otherLogin.to} className="font-bold text-coach underline decoration-2 underline-offset-4 hover:text-ink">
              {otherLogin.label}
            </Link>
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold">What you will be able to do</h2>
          <ul className="mt-5 ml-5 list-disc space-y-3 leading-relaxed marker:text-coach">
            {abilities.map((ability) => (
              <li key={ability}>{ability}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default LoginLayout
