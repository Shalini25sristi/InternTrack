import { platforms } from '../data/platforms'

const steps = [
  { title: 'Save it', text: 'Save a live listing, or add one you found on any website with its link, stipend and deadline.' },
  { title: 'Prepare for it', text: 'Keep notes on what to change. Later, AI will compare your resume with the job description.' },
  { title: 'Ask your mentor', text: 'Coming later: share the application with a mentor you chose, and read their feedback.' },
  { title: 'Apply yourself', text: 'Submit it on the original website. InternTrack never applies for you or asks for those passwords.' },
  { title: 'Record the reply', text: 'Update the stage when the company answers, and see the next date on your dashboard.' },
]

const ready = [
  'Live internship search for India and Europe',
  `A directory of ${platforms.length} internship websites`,
  'Resume matching, read on your own device',
  'Accounts, saved in one browser',
  'Your own dashboard, dates and notes',
]
const next = ['Accounts that work on every device', 'Mentor requests and feedback', 'Resume match with Proof Check', 'AI agent that asks before each change']

// The last part of the home page. The About link in the menu scrolls here.
function AboutSection() {
  return (
    <div id="about" className="scroll-mt-16 border-t border-berth-deep">
      <div className="mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8 lg:pt-28">
        <h2 className="text-4xl tracking-[-0.01em] text-carriage sm:text-5xl">About InternTrack</h2>
        <p className="mt-5 max-w-2xl text-xl">
          For college students who apply on several websites and lose track of deadlines, replies and which resume they sent.
        </p>
      </div>

      <section className="mx-auto grid w-full max-w-7xl gap-x-16 gap-y-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-24">
        <h3 className="text-3xl text-carriage lg:col-span-4">How it works</h3>
        <ol className="lg:col-span-8">
          {steps.map((step) => (
            <li key={step.title} className="group relative pb-12 pl-12 last:pb-0">
              <span aria-hidden="true" className="absolute top-3 bottom-0 left-[7px] w-0.5 bg-berth-deep group-last:hidden" />
              <span aria-hidden="true" className="absolute top-2.5 left-0 size-4 rounded-full border-2 border-carriage bg-brass" />
              <h4 className="text-2xl">{step.title}</h4>
              <p className="mt-2 max-w-xl">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-berth">
        <div className="mx-auto grid w-full max-w-7xl gap-x-16 gap-y-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:py-24">
          {[
            { title: 'Ready to look at', items: ready },
            { title: 'Being built next', items: next },
          ].map((list) => (
            <div key={list.title}>
              <h3 className="text-3xl text-carriage">{list.title}</h3>
              <ul className="mt-6">
                {list.items.map((item) => (
                  <li key={item} className="border-t border-berth-deep py-3 text-xl">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutSection
