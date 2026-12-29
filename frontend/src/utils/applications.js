import { stages } from '../data/sample'
import { todayIso } from './dates'

// Turns a listing, or the "Add an internship" form, into an application for the dashboard.
export function createApplication(listing, stage = 'Saved') {
  const application = {
    id: listing.id,
    role: listing.role,
    company: { name: listing.company },
    location: listing.location || 'Location not listed',
    stipend: listing.stipend,
    skills: listing.skills ?? [],
    source: listing.source,
    sourceUrl: listing.url,
    stage: 'Saved',
    history: [{ stage: 'Saved', date: todayIso() }],
    nextStep: listing.deadline ? 'Last day to apply' : '',
    nextDate: listing.deadline || '',
    notes: '',
  }
  return stage === 'Saved' ? application : { ...application, ...moveToStage(application, stage) }
}

// Moving back removes the later stages. A stage that was reached before keeps its date.
export function moveToStage(application, stage) {
  const earlier = application.history.filter((step) => stages.indexOf(step.stage) < stages.indexOf(stage))
  const reached = application.history.find((step) => step.stage === stage) ?? { stage, date: todayIso() }
  return { stage, history: [...earlier, reached] }
}
