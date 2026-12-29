import { formatDate } from '../utils/dates'
import ButtonLink from './ButtonLink'
import RouteLine from './RouteLine'

// Shows an application as a train ticket. The stub turns green when there is an offer.
function Ticket({ application }) {
  const latest = application.history.at(-1)

  return (
    <article className="drop-shadow-[0_10px_18px_rgb(74_16_38/0.14)]">
      <div className="ticket h-full bg-white">
        <div className="p-6 sm:p-8">
          <p className="text-soft">{application.company.name}</p>
          <h3 className="mt-1 text-3xl">{application.role}</h3>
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
          <p className="leading-snug">
            <span className="block text-2xl font-medium">{application.stipend.split(' ')[0]}</span>
            a month
            <span className="mt-1 block sm:mt-4">Starts {application.startDate}</span>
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
