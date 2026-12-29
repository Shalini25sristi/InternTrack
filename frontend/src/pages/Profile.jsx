import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Button from '../components/Button'
import Field from '../components/Field'
import PageHeader from '../components/PageHeader'
import PlatformAccess from '../components/PlatformAccess'
import { useSession } from '../context/session'
import { platforms } from '../data/platforms'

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
  const { user, updateUser, logOut, removeAccount } = useSession()
  const [savedForm, setSavedForm] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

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
    // Keeps the websites that were added from the directory.
    const access = { ...user.platforms }
    for (const { id } of platforms.filter((platform) => platform.hasProfile)) {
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
            <Button type="submit">Save details</Button>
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
              <h2 className="text-3xl text-carriage sm:text-4xl">Your websites</h2>
              <p className="mt-3">Keep your profile links together, and switch on the websites you use. They appear on your dashboard. You can add more from the Find internships page.</p>
              <p className="mt-4">
                InternTrack does not log in to these websites or read your accounts. Never enter a password here.
              </p>
            </div>
            <form onSubmit={saveAccess} onChange={() => setSavedForm(null)} className="lg:col-span-2">
              <PlatformAccess saved={user.platforms} />
              <div className="flex flex-wrap items-center gap-5 border-t border-berth-deep pt-8">
                <Button type="submit">Save websites</Button>
                <p role="status" className="text-leaf">
                  {savedForm === 'access' && (
                    <>
                      Websites saved.{' '}
                      <Link to="/opportunities" className="underline underline-offset-4">
                        Find internships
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
        <p className="max-w-xl">
          {isDeleting
            ? 'Delete your account and every saved application from this browser? This cannot be undone.'
            : 'Logging out keeps your account in this browser. Delete it if other people use this computer.'}
        </p>
        <div className="flex flex-wrap gap-3">
          {isDeleting ? (
            <>
              <Button onClick={removeAccount}>Yes, delete it</Button>
              <Button tone="outline" onClick={() => setIsDeleting(false)}>
                Keep it
              </Button>
            </>
          ) : (
            <>
              <Button onClick={logOut}>Log out</Button>
              <Button tone="outline" onClick={() => setIsDeleting(true)}>
                Delete account
              </Button>
            </>
          )}
        </div>
      </section>
    </>
  )
}

export default Profile
