import { Link, useParams } from 'react-router-dom'
import DetailList from '../components/DetailList'
import MyApplication from '../components/MyApplication'
import PageHeader from '../components/PageHeader'
import RouteLine from '../components/RouteLine'
import { useApplications } from '../context/session'
import { sampleApplications } from '../data/sample'
import { formatDate } from '../utils/dates'
import NotFound from './NotFound'

const externalLink = 'text-leaf underline decoration-1 underline-offset-6 hover:text-carriage'

function ApplicationDetails() {
  const { id } = useParams()
  const { applications } = useApplications()
  const ownApplication = applications.find((item) => item.id === id)
  const application = sampleApplications.find((item) => String(item.id) === id)

  if (ownApplication) return <MyApplication application={ownApplication} />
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
          <Link to="/dashboard" className="mb-5 inline-block py-1 underline decoration-1 underline-offset-6">
            Back to dashboard
          </Link>
        }
      >
        {company.name}, {application.location}. This is a sample application with a made-up company.
      </PageHeader>

      <div className="mx-auto grid w-full max-w-7xl gap-x-20 gap-y-16 px-5 py-14 sm:px-8 lg:grid-cols-5 lg:py-20">
        <div className="space-y-16 lg:col-span-3">
          <section>
            <h2 className="text-3xl text-carriage">Progress</h2>
            <div className="mt-6">
              <RouteLine stage={application.stage} />
            </div>
            <p className="mt-7 text-xl">
              <span className="font-medium">Next:</span> {application.nextStep}
              {application.nextDate && `, ${formatDate(application.nextDate)}`}
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl text-carriage">Internship details</h2>
            <DetailList items={jobDetails} />
          </section>

          <section>
            <h2 className="text-3xl text-carriage">About the work</h2>
            <p className="mt-4 max-w-2xl text-xl">{application.about}</p>
            <h3 className="mt-8 text-2xl">Skills needed</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {application.skills.map((skill) => (
                <li key={skill} className="rounded-full bg-berth px-4 pt-1.5 pb-1">
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-6 text-3xl text-carriage">Your application</h2>
            <DetailList items={applicationDetails} />
          </section>
        </div>

        <aside aria-label="Company" className="lg:col-span-2">
          <div className="rounded-2xl bg-berth p-6 sm:p-9">
            <h2 className="text-3xl text-carriage">{company.name}</h2>
            <p className="mt-2">{company.about}</p>
            <p className="mt-4">
              <span className="font-medium">Industry:</span> {company.industry}
            </p>
            <p className="mt-1">
              <span className="font-medium">Size:</span> {company.size}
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
            <p className="mt-4 text-base text-soft">These are placeholder links, because the company is not real.</p>

            <h3 className="mt-10 text-2xl">Sample intern reviews</h3>
            <p className="mt-1 text-lg">
              <span className="font-medium">{company.rating}</span> out of 5 overall
            </p>
            <ul className="mt-4 space-y-5">
              {company.reviews.map((review) => (
                <li key={review.by} className="border-t border-berth-deep pt-4">
                  <p className="font-medium">
                    {review.by}, {review.rating} out of 5
                  </p>
                  <p className="mt-1">{review.text}</p>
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
