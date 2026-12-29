import { Link } from 'react-router-dom'
import { sampleToday } from '../data/sample'
import { daysBetween, formatDate } from '../utils/dates'

// Lists the next dates in the style of a station departure board.
function DepartureBoard({ applications }) {
  return (
    <ol className="overflow-hidden rounded-2xl bg-ink text-berth">
      {applications.map((application) => (
        <li key={application.id} className="border-t border-berth/15 first:border-t-0">
          <Link
            to={`/dashboard/applications/${application.id}`}
            className="grid items-baseline gap-x-8 gap-y-1 px-6 py-5 transition-colors hover:bg-carriage focus-visible:-outline-offset-4 sm:grid-cols-[11rem_1fr_auto] sm:px-9 sm:py-6"
          >
            <span className="font-display text-3xl text-brass">{formatDate(application.nextDate)}</span>
            <span>
              <span className="block text-xl font-medium text-white">{application.nextStep}</span>
              {application.role}, {application.company.name}
            </span>
            <span className="text-brass">In {daysBetween(sampleToday, application.nextDate)} days</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}

export default DepartureBoard
