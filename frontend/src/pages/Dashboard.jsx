import { useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import JourneyChart from '../components/JourneyChart'
import PageHeader from '../components/PageHeader'
import RouteLine from '../components/RouteLine'
import { useSession } from '../context/session'
import { sampleApplications, sampleToday, stages } from '../data/sample'
import { daysBetween, formatDate } from '../utils/dates'

const upcoming = sampleApplications
  .filter((application) => application.nextDate)
  .sort((a, b) => a.nextDate.localeCompare(b.nextDate))

function Dashboard() {
  const { user } = useSession()
  const [filter, setFilter] = useState('All')
  const shown = sampleApplications.filter((application) => filter === 'All' || application.stage === filter)

  return (
    <>
      <title>Dashboard | InternTrack</title>
      <PageHeader title={user ? `Welcome, ${user.name.split(' ')[0]}` : 'Dashboard'}>
        You have {sampleApplications.length} applications and {upcoming.length} dates to remember. Everything here is sample data until
        accounts open.
      </PageHeader>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 className="text-3xl text-carriage sm:text-4xl">Coming up</h2>
        <ol className="mt-8 grid gap-10 md:grid-cols-3">
          {upcoming.map((application) => (
            <li key={application.id} className="border-t-2 border-carriage pt-4">
              <p className="font-display text-4xl">{formatDate(application.nextDate)}</p>
              <p className="mt-1 text-soft">In {daysBetween(sampleToday, application.nextDate)} days</p>
              <p className="mt-4 text-xl font-medium">{application.nextStep}</p>
              <Link
                to={`/dashboard/applications/${application.id}`}
                className="inline-block py-1 text-leaf underline decoration-1 underline-offset-6 hover:text-carriage"
              >
                {application.role}, {application.company.name}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-carriage">
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <h2 className="text-3xl text-white sm:text-4xl">Progress over time</h2>
          <p className="mt-2 text-berth">The steeper the line, the faster it moved.</p>
          <JourneyChart applications={sampleApplications} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-3xl text-carriage sm:text-4xl">Applications</h2>
          <div role="group" aria-label="Filter applications by stage" className="flex flex-wrap gap-2">
            {['All', ...stages].map((stage) => (
              <button
                key={stage}
                type="button"
                aria-pressed={filter === stage}
                onClick={() => setFilter(stage)}
                className={`cursor-pointer rounded-full px-5 pt-2 pb-1.5 transition-colors ${
                  filter === stage ? 'bg-carriage text-white' : 'bg-berth hover:bg-berth-deep'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          Showing {shown.length} of {sampleApplications.length} applications
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {shown.map((application) => (
            <div key={application.id} className="rounded-2xl border border-berth-deep p-6 sm:p-9">
              <Card
                title={application.role}
                description={`${application.company.name}, found on ${application.source}`}
                action={{ label: 'View details', to: `/dashboard/applications/${application.id}`, isButton: true }}
              >
                <RouteLine stage={application.stage} />
                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <dt className="text-soft">Location</dt>
                    <dd className="font-medium">{application.location}</dd>
                  </div>
                  <div>
                    <dt className="text-soft">Stipend</dt>
                    <dd className="font-medium">{application.stipend}</dd>
                  </div>
                  <div>
                    <dt className="text-soft">Starts</dt>
                    <dd className="font-medium">{application.startDate}</dd>
                  </div>
                  <div>
                    <dt className="text-soft">Work mode</dt>
                    <dd className="font-medium">{application.workMode}</dd>
                  </div>
                </dl>
              </Card>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Dashboard
