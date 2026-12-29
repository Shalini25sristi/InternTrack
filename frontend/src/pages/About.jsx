import PageHeader from '../components/PageHeader'

const steps = [
  { title: 'Save', text: 'Add an internship you found on any website, with its link and deadline.' },
  { title: 'Prepare', text: 'Compare your resume with the job description. You approve every change AI suggests.' },
  { title: 'Get feedback', text: 'Share the application with a mentor you chose.' },
  { title: 'Apply', text: 'Submit it yourself on the original website, then record the reply here.' },
]

function About() {
  return (
    <>
      <title>About | InternTrack</title>
      <PageHeader title="About InternTrack">
        InternTrack is for college students who apply on several websites and lose track of deadlines and replies. It is still being
        built, so some of the steps below are not ready yet.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-tight">How it will work</h2>
        <ol className="mt-8 ml-3 max-w-2xl border-l-6 border-coach">
          {steps.map((step) => (
            <li key={step.title} className="relative pb-9 pl-9 last:pb-0">
              <span aria-hidden="true" className="absolute top-0.5 -left-4 size-6.5 rounded-full border-5 border-ink bg-board" />
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-1 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

export default About
