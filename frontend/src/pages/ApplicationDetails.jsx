import { Link, useParams } from 'react-router-dom'
import DetailList from '../components/DetailList'
import PageHeader from '../components/PageHeader'
import RouteLine from '../components/RouteLine'
import { sampleApplications } from '../data/sample'
import NotFound from './NotFound'

const externalLink = 'font-bold text-coach underline decoration-2 underline-offset-4 hover:text-ink'

function ApplicationDetails() {
  const { id } = useParams()
  const application = sampleApplications.find((item) => String(item.id) === id)

  if (!application) return <NotFound />

  const { company } = application

  const jobDetails = [
    { label: 'Role', value: application.role },
    { label: 'Position', value: application.position },
    { label: 'Location', value: application.location },
    { label: 'Work mode', value: application.workMode },
    { label: 'Stipend', value: application.stipend },
    { label: 'Duration', value: application.duration },
    { label: 'Start date', value: application.startDate },
    { label: 'Openings', value: application.openings },
  ]

  const applicationDetails = [
    { label: 'Found on', value: application.source },
    { label: 'Applied on', value: application.appliedOn },
    { label: 'Deadline to apply', value: application.deadline },
    { label: 'Resume used', value: application.resume },
  ]

  return (
    <>
      <title>{`${application.role} at ${company.name} | InternTrack`}</title>
      <PageHeader
        title={application.role}
        back={
          <Link to="/dashboard" className="mb-4 inline-block py-2 font-bold underline decoration-2 underline-offset-4">
            Back to dashboard
          </Link>
        }
      >
        {company.name}, {application.location}. This is a sample application with a made-up company.
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-14 px-4 py-14 sm:px-6 lg:grid-cols-5">
        <div className="space-y-14 lg:col-span-3">
          <section>
            <h2 className="text-3xl font-extrabold tracking-tight">Progress</h2>
            <div className="mt-6">
              <RouteLine stage={application.stage} />
            </div>
            <p className="mt-6 border-l-6 border-board bg-platform px-4 py-3">
              <strong>Next step:</strong> {application.nextStep}
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight">Internship details</h2>
            <DetailList items={jobDetails} />
          </section>

          <section>
            <h2 className="text-3xl font-extrabold tracking-tight">About the work</h2>
            <p className="mt-4 text-lg leading-relaxed">{application.about}</p>
            <h3 className="mt-6 text-xl font-bold">Skills needed</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {application.skills.map((skill) => (
                <li key={skill} className="rounded-sm bg-platform px-3 pt-2 pb-1 font-semibold">
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight">Your application</h2>
            <DetailList items={applicationDetails} />
          </section>
        </div>

        <aside aria-label="Company" className="lg:col-span-2">
          <div className="border-8 border-ink p-5 sm:p-7">
            <h2 className="text-2xl font-extrabold">{company.name}</h2>
            <p className="mt-2 leading-relaxed">{company.about}</p>
            <p className="mt-4">
              <strong>Industry:</strong> {company.industry}
            </p>
            <p className="mt-1">
              <strong>Size:</strong> {company.size}
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={company.linkedin} target="_blank" rel="noreferrer" className={externalLink}>
                  LinkedIn page
                </a>
              </li>
              <li>
                <a href={company.website} target="_blank" rel="noreferrer" className={externalLink}>
                  Company website
                </a>
              </li>
            </ul>
            <p className="mt-3 text-sm">These are placeholder links, because the company is not real.</p>

            <h3 className="mt-8 text-xl font-bold">Sample intern reviews</h3>
            <p className="mt-1 text-lg">
              <strong>{company.rating}</strong> out of 5 overall
            </p>
            <ul className="mt-4 space-y-5">
              {company.reviews.map((review) => (
                <li key={review.by} className="border-t-2 border-platform pt-4">
                  <p className="font-bold">
                    {review.by}, {review.rating} out of 5
                  </p>
                  <p className="mt-1 leading-relaxed">{review.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}

export default ApplicationDetails
