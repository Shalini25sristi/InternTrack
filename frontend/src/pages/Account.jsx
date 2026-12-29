import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AccountLayout from '../components/AccountLayout'
import Button from '../components/Button'
import Field from '../components/Field'
import { useSession } from '../context/session'

const email = { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' }

const fields = {
  login: [email],
  signup: {
    student: [
      { name: 'name', label: 'Full name', autoComplete: 'name' },
      { name: 'institution', label: 'College or university', autoComplete: 'organization' },
      email,
    ],
    mentor: [
      { name: 'name', label: 'Full name', autoComplete: 'name' },
      { name: 'institution', label: 'Institution or company', autoComplete: 'organization' },
      { name: 'qualification', label: 'Qualification', placeholder: 'M.Tech, 8 years in software' },
      email,
    ],
  },
}

const abilities = {
  student: [
    'Search real internships in one place',
    'Track applications from every website',
    'See your next dates and deadlines',
    'Keep notes for each application',
  ],
  mentor: [
    'Get a mentor ID with your qualification',
    'Student requests will arrive here in a later version',
    'Reading shared applications comes after that',
  ],
}

const intros = {
  student: 'One place to find internships and follow every application.',
  mentor: 'Set up your mentor profile. Working with students is being built next.',
}

// The login and create account pages, for students and for mentors.
// "action" is "login" or "signup", and "role" is "student" or "mentor".
function Account({ action, role }) {
  const { signUp, logIn } = useSession()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const [isPasswordShown, setIsPasswordShown] = useState(false)

  const isSignUp = action === 'signup'
  const shownFields = isSignUp ? fields.signup[role] : fields.login

  async function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    setError('')
    setIsBusy(true)
    try {
      await (isSignUp ? signUp : logIn)(role, details)
      navigate(state?.from ?? (role === 'mentor' ? '/profile' : '/dashboard'), { replace: true })
    } catch (problem) {
      setError(problem.message)
      setIsBusy(false)
    }
  }

  return (
    <AccountLayout
      title={isSignUp ? 'Create your account' : 'Welcome back'}
      intro={intros[role]}
      role={role}
      action={action}
      abilities={abilities[role]}
      linkState={state}
    >
      {state?.reason && <p className="mb-6 text-xl">{state.reason}</p>}
      <form onSubmit={handleSubmit} className="space-y-6">
        {shownFields.map((field) => (
          <Field key={field.name} required {...field} />
        ))}
        <div>
          <Field
            name="password"
            label="Password"
            type={isPasswordShown ? 'text' : 'password'}
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            minLength={isSignUp ? 8 : undefined}
            hint={isSignUp ? 'At least 8 characters. Do not reuse a password from another website.' : undefined}
            required
          />
          <label className="mt-3 inline-flex cursor-pointer items-center gap-3 py-1">
            <input
              type="checkbox"
              checked={isPasswordShown}
              onChange={(event) => setIsPasswordShown(event.target.checked)}
              className="size-5 cursor-pointer accent-carriage"
            />
            Show password
          </label>
        </div>
        <p role="alert" className="font-medium text-[#a3142e] empty:hidden">
          {error}
        </p>
        <div className="grid">
          <Button type="submit" disabled={isBusy}>
            {isSignUp ? 'Create account' : 'Log in'}
          </Button>
        </div>
      </form>
      <p className="mt-7">
        {isSignUp ? 'Already have an account?' : 'New to InternTrack?'}{' '}
        <Link
          to={`/${isSignUp ? 'login' : 'signup'}/${role}`}
          state={state}
          className="text-leaf underline decoration-1 underline-offset-6 hover:text-carriage"
        >
          {isSignUp ? 'Log in' : 'Create an account'}
        </Link>
      </p>
      <p className="mt-6 border-t border-berth-deep pt-5 text-soft">
        For now, accounts are saved only in this browser. They will not work on another device yet.
      </p>
    </AccountLayout>
  )
}

export default Account
