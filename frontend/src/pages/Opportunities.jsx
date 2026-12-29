import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import ButtonLink from '../components/ButtonLink'
import Field from '../components/Field'
import LiveListings from '../components/LiveListings'
import PageHeader from '../components/PageHeader'
import ResumeMatch from '../components/ResumeMatch'
import WebsiteDirectory from '../components/WebsiteDirectory'
import { platforms } from '../data/platforms'

const suggestions = ['Software', 'Data', 'Design', 'Marketing', 'Finance', 'HR', 'Engineering']
const regions = [
  { id: 'india', label: 'India' },
  { id: 'europe', label: 'Europe' },
]

const toAddress = (values) => `?${new URLSearchParams(Object.entries(values).filter(([, value]) => value))}`

// The view and the search words are kept in the page address, so the back button and shared links work.
function Opportunities() {
  const [params, setParams] = useSearchParams()
  const role = params.get('role') ?? ''
  const city = params.get('city') ?? ''
  const region = params.get('region') === 'europe' ? 'europe' : 'india'
  const view = ['live', 'resume'].includes(params.get('view')) ? params.get('view') : ''
  const isLive = view === 'live'
  const current = { view, role, city, region: region === 'europe' ? region : '' }

  const search = (changes) => setParams(toAddress({ ...current, ...changes }))

  function handleSubmit(event) {
    event.preventDefault()
    search(Object.fromEntries([...new FormData(event.target)].map(([name, value]) => [name, value.trim()])))
  }

  const tabs = [
    { label: `${platforms.length} websites`, view: '' },
    { label: 'Live internships', view: 'live' },
    { label: 'Match my resume', view: 'resume' },
  ]

  return (
    <>
      <title>Find internships | InternTrack</title>
      <PageHeader title="Find internships">
        Browse the internship websites, search live listings, or let your resume find them.
      </PageHeader>

      <section className="mx-auto w-full max-w-7xl px-5 pt-12 pb-20 sm:px-8 lg:pb-24">
        <nav aria-label="Where to look" className="mb-10 grid max-w-3xl rounded-3xl sm:grid-cols-3 sm:rounded-full bg-berth p-1.5 text-center">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              to={toAddress({ ...current, view: tab.view })}
              aria-current={tab.view === view ? 'page' : undefined}
              className={`rounded-full px-2 pt-3 pb-2.5 font-medium transition-colors sm:text-xl ${
                tab.view === view ? 'bg-carriage text-white' : 'hover:text-carriage'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        {view !== 'resume' && (
          <div className="mb-12">
            {/* The key refills the boxes when the address changes, for example with the back button. */}
            <form
              key={params.toString()}
              onSubmit={handleSubmit}
              className={`grid items-end gap-5 ${isLive ? 'md:grid-cols-[2fr_1.5fr_1fr_auto]' : 'max-w-3xl md:grid-cols-[1fr_auto]'}`}
            >
              <Field name="role" label="Role or skill" type="search" defaultValue={role} placeholder="Marketing" />
              {isLive && (
                <>
                  <Field name="city" label="City" defaultValue={city} placeholder="Any city" />
                  <div>
                    <label htmlFor="region" className="text-xl font-medium">
                      Where
                    </label>
                    <select
                      id="region"
                      name="region"
                      defaultValue={region}
                      className="mt-2 block h-[3.625rem] w-full cursor-pointer rounded-xl border border-soft bg-white px-4 text-xl"
                    >
                      {regions.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              <div className="grid md:pb-1.5">
                <Button type="submit">Search</Button>
              </div>
            </form>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-soft">Try</span>
              {suggestions.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => search({ role: word, city: '' })}
                  className="cursor-pointer rounded-full bg-berth px-4 pt-1.5 pb-1 transition-colors hover:bg-berth-deep"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {view === '' && <WebsiteDirectory role={role} />}
        {isLive && <LiveListings role={role} city={city} region={region} />}
        {view === 'resume' && <ResumeMatch />}

        <div className="mt-14 flex flex-col items-start gap-6 border-t border-berth-deep pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl text-carriage">Found an internship on another website?</h2>
            <p className="mt-2">Paste its link, and InternTrack will keep it with your other applications.</p>
          </div>
          <div className="shrink-0">
            <ButtonLink to="/dashboard/add">Add an internship</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default Opportunities
