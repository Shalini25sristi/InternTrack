import Card from '../components/Card'
import PageHeader from '../components/PageHeader'
import RouteLine from '../components/RouteLine'
import { sampleApplications } from '../data/sample'

function Dashboard() {
  return (
    <>
      <title>Dashboard | InternTrack</title>
      <PageHeader title="Dashboard">
        Your applications, deadlines and replies will appear here. These are sample applications until accounts are ready.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight">Applications</h2>
        <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {sampleApplications.map((application) => (
            <Card
              key={application.id}
              title={application.role}
              description={`${application.company.name}, found on ${application.source}`}
              action={{ label: 'View details', to: `/dashboard/applications/${application.id}`, isButton: true }}
            >
              <RouteLine stage={application.stage} />
              <ul className="mt-6 space-y-1">
                <li>
                  <strong>Location:</strong> {application.location}
                </li>
                <li>
                  <strong>Stipend:</strong> {application.stipend}
                </li>
                <li>
                  <strong>Starts:</strong> {application.startDate}
                </li>
              </ul>
              <p className="mt-4 border-l-6 border-board bg-platform px-3 py-2">{application.nextStep}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}

export default Dashboard
