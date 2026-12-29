import { useState } from 'react'
import ButtonLink from '../components/ButtonLink'
import DepartureBoard from '../components/DepartureBoard'
import FilterButtons from '../components/FilterButtons'
import JourneyChart from '../components/JourneyChart'
import MyWebsites from '../components/MyWebsites'
import PageHeader from '../components/PageHeader'
import Ticket from '../components/Ticket'
import { useApplications, useSession } from '../context/session'
import { sampleApplications, sampleToday, stages } from '../data/sample'
import { todayIso } from '../utils/dates'

const count = (number, word) => `${number} ${word}${number === 1 ? '' : 's'}`

// Students see their own applications. Everyone else sees the made-up ones.
function Dashboard() {
  const { user } = useSession()
  const { applications: ownApplications } = useApplications()
  const [filter, setFilter] = useState('All')

  const isStudent = user?.role === 'student'
  const applications = isStudent ? ownApplications : sampleApplications
  const today = isStudent ? todayIso() : sampleToday
  const shown = applications.filter((application) => filter === 'All' || application.stage === filter)
  const upcoming = applications
    .filter((application) => application.nextDate && application.nextDate >= today)
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))

  const title = user ? `Welcome, ${user.name.split(' ')[0]}` : 'Dashboard'

  if (applications.length === 0) {
    return (
      <>
        <title>Dashboard | InternTrack</title>
        <PageHeader title={title}>Your dashboard fills up as you save internships.</PageHeader>
        <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <h2 className="text-3xl text-carriage sm:text-4xl">Save your first internship</h2>
          <p className="mt-3 max-w-xl text-xl">Search the live listings, or add one you already found on another website.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink to="/opportunities">Find internships</ButtonLink>
            <ButtonLink to="/dashboard/add" tone="light">
              Add one yourself
            </ButtonLink>
          </div>
        </section>
        <MyWebsites />
      </>
    )
  }

  return (
    <>
      <title>Dashboard | InternTrack</title>
      <PageHeader title={title}>
        {isStudent
          ? `You have ${count(applications.length, 'application')} and ${upcoming.length ? count(upcoming.length, 'date') : 'no dates'} to remember.`
          : 'This is a sample with made-up companies. Create a student account to start your own.'}
      </PageHeader>

      <section className="bg-berth/60">
        <div className="mx-auto w-full max-w-7xl px-5 pt-14 sm:px-8 lg:pt-20">
          <h2 className="mb-7 text-3xl text-carriage sm:text-4xl">Coming up</h2>
          {upcoming.length > 0 ? (
            <DepartureBoard applications={upcoming} today={today} />
          ) : (
            <p className="text-xl">No dates yet. Open an application to add an interview or deadline.</p>
          )}
        </div>
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-3xl text-carriage sm:text-4xl">Applications</h2>
            <FilterButtons label="Filter applications by stage" options={['All', ...stages]} value={filter} onChange={setFilter} />
          </div>
          <p role="status" className="sr-only">
            Showing {shown.length} of {applications.length} applications
          </p>
          <div className="mt-10 grid gap-8 xl:grid-cols-2">
            {shown.map((application) => (
              <Ticket key={application.id} application={application} />
            ))}
          </div>
          {shown.length === 0 && <p className="text-xl">Nothing at this stage yet.</p>}
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to={isStudent ? '/dashboard/add' : '/signup/student'}>{isStudent ? 'Add an internship' : 'Create your account'}</ButtonLink>
            <ButtonLink to="/opportunities" tone="light">
              Find internships
            </ButtonLink>
          </div>
        </div>
      </section>

      {isStudent && <MyWebsites />}

      {/* A line needs at least two stages, so the chart waits until something has moved. */}
      {applications.some((application) => application.history.length > 1) && (
        <section className="bg-carriage">
          <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
            <h2 className="text-3xl text-white sm:text-4xl">Progress over time</h2>
            <p className="mt-2 text-berth">The steeper the line, the faster it moved.</p>
            <JourneyChart applications={applications} today={today} />
          </div>
        </section>
      )}
    </>
  )
}

export default Dashboard
