import { Navigate, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Field from '../components/Field'
import PageHeader from '../components/PageHeader'
import { useApplications, useSession } from '../context/session'
import { platforms } from '../data/platforms'
import { createApplication } from '../utils/applications'

const fields = [
  { name: 'role', label: 'Role', required: true, placeholder: 'Frontend intern' },
  { name: 'company', label: 'Company', required: true },
  { name: 'location', label: 'Location', placeholder: 'Pune, or remote' },
  { name: 'stipend', label: 'Stipend', placeholder: '₹10,000 a month', maxLength: 30 },
  { name: 'deadline', label: 'Last day to apply', type: 'date' },
]

// Finds the website's name from the link, such as "Internshala". Other links show their address.
function sourceOf(url) {
  if (!url) return 'Added by you'
  const host = new URL(url).hostname.replace(/^www\./, '')
  // Keeps the last two parts of an address, or three for ones like glassdoor.co.in.
  const nameOf = (address) => new URL(address).hostname.match(/[^.]+\.(?:(?:co|gov)\.)?[^.]+$/)[0]
  const match = platforms.find((platform) => nameOf(url) === nameOf(platform.page ?? platform.search('intern')))
  return match?.name ?? host
}

function AddApplication() {
  const { user } = useSession()
  const { addApplication } = useApplications()
  const navigate = useNavigate()

  if (user?.role !== 'student') {
    return (
      <Navigate to="/signup/student" replace state={{ from: '/dashboard/add', reason: 'Create a student account to add internships.' }} />
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    const listing = Object.fromEntries([...form].map(([name, value]) => [name, value.trim()]))
    const application = createApplication({ ...listing, id: crypto.randomUUID(), source: sourceOf(listing.url) }, listing.stage)
    addApplication(application)
    navigate(`/dashboard/applications/${application.id}`)
  }

  return (
    <>
      <title>Add an internship | InternTrack</title>
      <PageHeader title="Add an internship">Keep something you found on another website with the rest of your applications.</PageHeader>
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field
              name="url"
              label="Link to the internship"
              type="url"
              pattern="https?://.+"
              title="A link that starts with http:// or https://"
              placeholder="https://internshala.com/internship/detail/"
              hint="Paste the address from your browser."
            />
          </div>
          {fields.map((field) => (
            <Field key={field.name} {...field} />
          ))}
          <fieldset>
            <legend className="text-xl font-medium">Have you applied?</legend>
            <div className="mt-4 flex gap-8 text-xl">
              {[
                { value: 'Saved', label: 'Not yet' },
                { value: 'Applied', label: 'Yes' },
              ].map((option) => (
                <label key={option.value} className="flex cursor-pointer items-center gap-3 py-1">
                  <input
                    type="radio"
                    name="stage"
                    value={option.value}
                    defaultChecked={option.value === 'Saved'}
                    className="size-5 cursor-pointer accent-carriage"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="mt-9">
          <Button type="submit">Add to dashboard</Button>
        </div>
      </form>
    </>
  )
}

export default AddApplication
