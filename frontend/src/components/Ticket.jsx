import { formatDate } from '../utils/dates'
import ButtonLink from './ButtonLink'
import RouteLine from './RouteLine'

// Shows an application as a train ticket. The stub turns green when there is an offer.
function Ticket({ application }) {
  const latest = application.history.at(-1)
  // "₹20,000 a month" is shown as a large amount with "a month" below it.
  const [amount, period] = (application.stipend || '').split(/ (?=a (?:month|year)$)/)

  return (
    <article className="drop-shadow-[0_10px_18px_rgb(74_16_38/0.14)]">
      <div className="ticket h-full bg-white">
        <div className="min-w-0 p-6 sm:p-8">
          <p className="text-soft">{application.company.name}</p>
          <h3 className="mt-1 text-3xl wrap-anywhere">{application.role}</h3>
          <div className="mt-6">
            <RouteLine stage={application.stage} />
          </div>
          <p className="mt-6">
            {application.location}. {latest.stage} on {formatDate(latest.date)}.
          </p>
        </div>
        <div
          className={`flex items-center justify-between gap-4 border-dashed border-white/50 px-6 text-white max-sm:border-t-2 sm:flex-col sm:items-start sm:border-l-2 sm:py-8 ${
            application.stage === 'Offer' ? 'bg-leaf' : 'bg-carriage'
          }`}
        >
          <p className="min-w-0 leading-snug wrap-anywhere">
            {amount ? <span className="block text-2xl font-medium">{amount}</span> : 'Stipend not listed'}
            {period}
            <span className="mt-1 block sm:mt-4">
              {application.startDate ? `Starts ${application.startDate}` : `Found on ${application.source}`}
            </span>
          </p>
          <div className="shrink-0">
            <ButtonLink to={`/dashboard/applications/${application.id}`} tone="brass">
              View details<span className="sr-only">: {application.role}</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  )
}

export default Ticket
