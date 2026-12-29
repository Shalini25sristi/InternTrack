import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Field from '../components/Field'
import PageHeader from '../components/PageHeader'
import PlatformAccess from '../components/PlatformAccess'
import { useSession } from '../context/session'
import { platforms } from '../data/platforms'

const buttonStyle =
  'cursor-pointer rounded-full bg-carriage px-7 pt-3 pb-2.5 font-medium text-white transition-colors hover:bg-carriage-light'

const studentFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'institution', label: 'Institution', autoComplete: 'organization', required: true },
  { name: 'course', label: 'Course' },
  { name: 'graduationYear', label: 'Graduation year', type: 'number', min: 2000, max: 2100 },
  { name: 'lookingFor', label: 'Role you are looking for', placeholder: 'Frontend intern' },
]

const mentorFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'institution', label: 'Institution or company', autoComplete: 'organization', required: true },
  { name: 'qualification', label: 'Qualification' },
  { name: 'expertise', label: 'Topics you can help with', placeholder: 'React, interviews' },
]

function Profile() {
  const { user, updateUser, logOut } = useSession()
  const [savedForm, setSavedForm] = useState(null)

  if (!user) return <Navigate to="/login" replace />

  const isStudent = user.role === 'student'
  const fields = isStudent ? studentFields : mentorFields

  function saveDetails(event) {
    event.preventDefault()
    updateUser(Object.fromEntries(new FormData(event.target)))
    setSavedForm('details')
  }

  function saveAccess(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    const access = {}
    for (const { id } of platforms) {
      access[id] = { profile: form.get(`profile-${id}`).trim(), allowed: form.has(`allow-${id}`) }
    }
    updateUser({ platforms: access })
    setSavedForm('access')
  }

  return (
    <>
      <title>Your profile | InternTrack</title>
      <PageHeader title={user.name}>
        {isStudent ? 'Student' : `Mentor, ID ${user.mentorId}`} at {user.institution}. Logged in as {user.email}.
      </PageHeader>

      <section className="mx-auto grid w-full max-w-7xl gap-x-16 gap-y-8 px-5 py-14 sm:px-8 lg:grid-cols-3 lg:py-20">
        <div>
          <h2 className="text-3xl text-carriage sm:text-4xl">Your details</h2>
          <p className="mt-3">Saved only in this browser for now.</p>
        </div>
        <form onSubmit={saveDetails} onChange={() => setSavedForm(null)} className="lg:col-span-2">
          <div className="grid gap-6 sm:grid-cols-2">
            {fields.map((field) => (
              <Field key={field.name} defaultValue={user[field.name]} {...field} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="submit" className={buttonStyle}>
              Save details
            </button>
            <p role="status" className="text-leaf">
              {savedForm === 'details' && 'Details saved'}
            </p>
          </div>
        </form>
      </section>

      {isStudent && (
        <section id="access" className="bg-berth/50">
          <div className="mx-auto grid w-full max-w-7xl gap-x-16 gap-y-8 px-5 py-14 sm:px-8 lg:grid-cols-3 lg:py-20">
            <div>
              <h2 className="text-3xl text-carriage sm:text-4xl">Website access</h2>
              <p className="mt-3">Add your profiles, then allow the websites you want on your Opportunities page.</p>
              <p className="mt-4">
                InternTrack does not log in to these websites or read your accounts. Never enter a password here.
              </p>
            </div>
            <form onSubmit={saveAccess} onChange={() => setSavedForm(null)} className="lg:col-span-2">
              <PlatformAccess saved={user.platforms} />
              <div className="flex flex-wrap items-center gap-5 border-t border-berth-deep pt-8">
                <button type="submit" className={buttonStyle}>
                  Save access
                </button>
                <p role="status" className="text-leaf">
                  {savedForm === 'access' && (
                    <>
                      Access saved.{' '}
                      <Link to="/opportunities" className="underline underline-offset-4">
                        Find opportunities
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </form>
          </div>
        </section>
      )}

      <section className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl">Logging out also removes these details from this browser.</p>
        <button
          type="button"
          onClick={logOut}
          className="cursor-pointer rounded-full border border-carriage px-7 pt-3 pb-2.5 font-medium text-carriage transition-colors hover:bg-berth"
        >
          Log out
        </button>
      </section>
    </>
  )
}

export default Profile
