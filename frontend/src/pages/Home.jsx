import Card from '../components/Card'
import Hero from '../components/Hero'
import RouteLine from '../components/RouteLine'
import { sampleApplications } from '../data/sample'

const features = [
  {
    title: 'Track every application',
    description: 'Keep the status, deadline and reply for each internship together, whichever website you used.',
    image: '/images/tracker.svg',
    action: { label: 'See the dashboard', to: '/dashboard' },
  },
  {
    title: 'Tailor your resume honestly',
    description: 'AI will suggest changes for each role, and every line must be backed by something you have really done.',
    image: '/images/resume.svg',
    action: { label: 'Read how it works', to: '/about' },
  },
  {
    title: 'Choose a mentor',
    description: 'Pick a mentor by their qualification, share an application and get feedback before you apply.',
    image: '/images/mentor.svg',
    action: { label: 'Log in as a student or mentor', to: '/login' },
  },
]

function Home() {
  return (
    <>
      <title>InternTrack: track every internship application</title>
      <Hero
        headline="Every application on one track"
        subheadline="Save internships from Internshala, Naukri, Indeed or anywhere else, and follow each one from saved to offer."
        ctaLabel="Open the dashboard"
        ctaTo="/dashboard"
      >
        <div className="border-8 border-ink bg-white px-5 py-6 sm:px-8">
          <h2 className="text-xl font-bold">Sample applications</h2>
          <ul className="mt-5 space-y-7">
            {sampleApplications.map((application) => (
              <li key={application.id}>
                <p className="mb-2">
                  <strong>{application.role}</strong> from {application.source}
                </p>
                <RouteLine stage={application.stage} />
              </li>
            ))}
          </ul>
        </div>
      </Hero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">Less searching through emails, more applying</h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} {...feature} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
