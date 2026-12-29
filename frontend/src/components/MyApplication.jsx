import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApplications } from '../context/session'
import { stages } from '../data/sample'
import { moveToStage } from '../utils/applications'
import { formatDate } from '../utils/dates'
import Button from './Button'
import { buttonClass } from './buttonClass'
import DetailList from './DetailList'
import Field from './Field'
import FilterButtons from './FilterButtons'
import PageHeader from './PageHeader'
import RouteLine from './RouteLine'

// The details page for an application the student saved, where they can update it.
function MyApplication({ application }) {
  const { updateApplication, removeApplication } = useApplications()
  const navigate = useNavigate()
  const [isSaved, setIsSaved] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  function saveNext(event) {
    event.preventDefault()
    updateApplication(application.id, Object.fromEntries(new FormData(event.target)))
    setIsSaved(true)
  }

  function remove() {
    navigate('/dashboard')
    removeApplication(application.id)
  }

  return (
    <>
      <title>{`${application.role} at ${application.company.name} | InternTrack`}</title>
      <PageHeader
        title={application.role}
        back={
          <Link to="/dashboard" className="mb-5 inline-block py-1 underline decoration-1 underline-offset-6">
            Back to dashboard
          </Link>
        }
      >
        {application.company.name}, {application.location}
      </PageHeader>

      <div className="mx-auto grid w-full max-w-7xl gap-x-20 gap-y-14 px-5 py-14 sm:px-8 lg:grid-cols-5 lg:py-20">
        <div className="space-y-14 lg:col-span-3">
          <section>
            <h2 className="mb-6 text-3xl text-carriage">Progress</h2>
            <RouteLine stage={application.stage} />
            <p className="mt-8 mb-3">Heard something new? Choose the stage you are at now.</p>
            <div className="-ml-1.5 inline-block rounded-3xl bg-berth p-1.5">
              <FilterButtons
                label="Current stage"
                options={stages}
                value={application.stage}
                onChange={(stage) => updateApplication(application.id, moveToStage(application, stage))}
              />
            </div>
            <p className="mt-5 text-soft">
              {application.history.map((step) => `${step.stage} on ${formatDate(step.date)}`).join('. ')}.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl text-carriage">What is next</h2>
            <form onSubmit={saveNext} onChange={() => setIsSaved(false)}>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field name="nextStep" label="Next step" defaultValue={application.nextStep} placeholder="Interview at 11:00 AM" />
                <Field name="nextDate" label="Date" type="date" defaultValue={application.nextDate} />
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="text-xl font-medium">
                    Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="5"
                    defaultValue={application.notes}
                    placeholder="Resume you sent, questions to ask, contact person"
                    className="mt-2 block w-full rounded-xl border border-soft bg-white px-4 pt-3.5 pb-3 text-xl"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Button type="submit">Save changes</Button>
                <p role="status" className="text-leaf">
                  {isSaved && 'Changes saved'}
                </p>
              </div>
            </form>
          </section>
        </div>

        <aside aria-label="Internship" className="lg:col-span-2">
          <div className="rounded-2xl bg-berth p-6 sm:p-9">
            <h2 className="mb-6 text-3xl text-carriage">Internship details</h2>
            <DetailList
              items={[
                { label: 'Company', value: application.company.name },
                { label: 'Location', value: application.location },
                { label: 'Stipend', value: application.stipend || 'Not listed' },
                { label: 'Found on', value: application.source },
              ]}
            />
            {application.skills.length > 0 && <p className="mt-6">Skills: {application.skills.join(', ')}</p>}
            {application.sourceUrl && (
              <a href={application.sourceUrl} target="_blank" rel="noreferrer" className={`mt-8 ${buttonClass()}`}>
                {application.stage === 'Saved' ? 'Open listing to apply' : 'Open listing'}
              </a>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {isRemoving ? (
              <>
                <p className="w-full">Remove this application and its notes?</p>
                <Button onClick={remove}>Yes, remove</Button>
                <Button tone="outline" onClick={() => setIsRemoving(false)}>
                  Keep it
                </Button>
              </>
            ) : (
              <Button tone="outline" onClick={() => setIsRemoving(true)}>
                Remove from dashboard
              </Button>
            )}
          </div>
        </aside>
      </div>
    </>
  )
}

export default MyApplication
