import { useState } from 'react'
import DepartureBoard from '../components/DepartureBoard'
import JourneyChart from '../components/JourneyChart'
import PageHeader from '../components/PageHeader'
import Ticket from '../components/Ticket'
import { useSession } from '../context/session'
import { sampleApplications, stages } from '../data/sample'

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

      <section className="bg-berth/60">
        <div className="mx-auto w-full max-w-7xl px-5 pt-14 sm:px-8 lg:pt-20">
          <h2 className="mb-7 text-3xl text-carriage sm:text-4xl">Coming up</h2>
          <DepartureBoard applications={upcoming} />
        </div>
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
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
                    filter === stage ? 'bg-carriage text-white' : 'bg-white hover:bg-berth-deep'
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
          <div className="mt-10 grid gap-8 xl:grid-cols-2">
            {shown.map((application) => (
              <Ticket key={application.id} application={application} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-carriage">
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <h2 className="text-3xl text-white sm:text-4xl">Progress over time</h2>
          <p className="mt-2 text-berth">The steeper the line, the faster it moved.</p>
          <JourneyChart applications={sampleApplications} />
        </div>
      </section>
    </>
  )
}

export default Dashboard
