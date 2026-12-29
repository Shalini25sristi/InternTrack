import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSession, useWebsites } from '../context/session'
import { groups, platforms } from '../data/platforms'
import AddWebsite from './AddWebsite'
import Button from './Button'
import FilterButtons from './FilterButtons'
import WebsiteLink from './WebsiteLink'

const firstCount = 18

// Every internship website, with a button beside each one that adds it to the student's own list.
function WebsiteDirectory({ role }) {
  const { user } = useSession()
  const { websites, isAdded, toggleWebsite, addOwnWebsite } = useWebsites()
  const navigate = useNavigate()
  const location = useLocation()
  const [filter, setFilter] = useState('All')
  const [isShowingAll, setIsShowingAll] = useState(false)

  const matching =
    filter === 'My websites' ? websites : platforms.filter((platform) => filter === 'All' || platform.group === filter)
  const shown = filter === 'All' && !isShowingAll ? matching.slice(0, firstCount) : matching

  // Only students have a list. Others are asked to create an account, then come back here.
  function forStudents(action) {
    if (user?.role === 'student') return action()
    navigate('/signup/student', {
      state: { from: location.pathname + location.search, reason: 'Create a student account to keep your own list of websites.' },
    })
  }

  return (
    <>
      <FilterButtons label="Filter websites" options={['All', 'My websites', ...groups]} value={filter} onChange={setFilter} />
      <p role="status" className="mt-6 mb-4 text-soft">
        Showing {shown.length} of {matching.length} websites. You have added {websites.length}.
      </p>

      {matching.length === 0 && (
        <p className="mb-10 max-w-2xl text-xl">You have not added a website yet. Choose All, then press Add beside the ones you like.</p>
      )}
      <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((website) => (
          <li key={website.id} className="flex items-center justify-between gap-4 border-t border-berth-deep py-5">
            <WebsiteLink website={website} role={role} />
            <div className="shrink-0">
              <Button tone={isAdded(website) ? 'soft' : 'outline'} onClick={() => forStudents(() => toggleWebsite(website))}>
                {isAdded(website) ? 'Remove' : 'Add'}
                <span className="sr-only"> {website.name}</span>
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {shown.length < matching.length && (
        <div className="mt-6">
          <Button onClick={() => setIsShowingAll(true)}>Show all {matching.length} websites</Button>
        </div>
      )}

      <AddWebsite
        onAdd={(name, page) =>
          forStudents(() => {
            addOwnWebsite(name, page)
            setFilter('My websites')
          })
        }
      />
    </>
  )
}

export default WebsiteDirectory
