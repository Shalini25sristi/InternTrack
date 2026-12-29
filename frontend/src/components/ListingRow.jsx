import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApplications, useSession } from '../context/session'
import { createApplication, moveToStage } from '../utils/applications'
import { formatDate, isOldListing } from '../utils/dates'
import Button from './Button'
import { buttonClass } from './buttonClass'

// One internship in the search results. Applying happens on the original website.
function ListingRow({ listing }) {
  const { user } = useSession()
  const { applications, addApplication, updateApplication } = useApplications()
  const navigate = useNavigate()
  const [isAsking, setIsAsking] = useState(false)

  const tracked = applications.find((application) => application.id === listing.id)
  const isStudent = user?.role === 'student'

  function save() {
    if (isStudent) return addApplication(createApplication(listing))
    navigate('/signup/student', {
      state: { from: `/opportunities${window.location.search}`, reason: 'Create a student account to save internships.' },
    })
  }

  function markApplied() {
    if (tracked) updateApplication(tracked.id, moveToStage(tracked, 'Applied'))
    else addApplication(createApplication(listing, 'Applied'))
    setIsAsking(false)
  }

  return (
    <li className="border-t border-berth-deep py-7">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="min-w-0">
          <h3 className="text-2xl wrap-anywhere">{listing.role}</h3>
          <p className="mt-1">
            {listing.company}
            {listing.location && `, ${listing.location}`}
          </p>
          <p className="mt-1 text-soft">
            {listing.stipend && `${listing.stipend}. `}
            {listing.isGovernment && 'Government. '}
            Posted {formatDate(listing.posted)} on {listing.source}.
            {isOldListing(listing.posted) && ' This is an older listing, so it may be closed.'}
          </p>
          {listing.reason && <p className="mt-2 font-medium text-leaf">{listing.reason}</p>}
          {listing.skills.length > 0 && <p className="mt-1 text-soft">Skills: {listing.skills.slice(0, 5).join(', ')}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {tracked ? (
            <Link to={`/dashboard/applications/${tracked.id}`} className={buttonClass('outline')}>
              {tracked.stage}, view<span className="sr-only"> {listing.role}</span>
            </Link>
          ) : (
            <Button tone="outline" onClick={save}>
              Save<span className="sr-only"> {listing.role}</span>
            </Button>
          )}
          <a
            href={listing.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsAsking(isStudent && (!tracked || tracked.stage === 'Saved'))}
            className={buttonClass()}
          >
            Apply on {listing.source}
            <span className="sr-only"> for {listing.role}, opens in a new tab</span>
          </a>
        </div>
      </div>
      <div role="status">
        {isAsking && (
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-berth px-5 py-4">
            <p className="mr-auto">Did you send your application?</p>
            <Button onClick={markApplied}>Yes, I applied</Button>
            <Button tone="outline" onClick={() => setIsAsking(false)}>
              Not yet
            </Button>
          </div>
        )}
      </div>
    </li>
  )
}

export default ListingRow
