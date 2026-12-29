import ButtonLink from '../components/ButtonLink'
import Card from '../components/Card'
import Hero from '../components/Hero'
import JourneyScene from '../components/JourneyScene'
import ProofPreview from '../components/ProofPreview'
import Ticket from '../components/Ticket'
import { sampleApplications } from '../data/sample'

const mainFeature = {
  title: 'Every website, one list',
  description: 'Save an internship from any site with its link, stipend and deadline. You stop searching old emails and open tabs.',
  image: '/images/tracker.svg',
  action: { label: 'See the sample dashboard', to: '/dashboard' },
}

const features = [
  {
    title: 'A resume for each role',
    description: 'Keep separate versions, and remember which one you sent.',
    image: '/images/resume.svg',
    action: { label: 'Read how it will work', to: '/about' },
  },
  {
    title: 'A mentor you choose',
    description: 'Share one application and get feedback before you apply.',
    image: '/images/mentor.svg',
    action: { label: 'See the mentor login', to: '/login/mentor' },
  },
]

function Home() {
  return (
    <>
      <title>InternTrack: know where every application stands</title>
      <Hero
        headline="Know where every application stands"
        subheadline="Follow each internship from the day you save it to the day you hear back, whether you found it on Internshala, Naukri, Indeed or a company website."
        ctaLabel="Open the sample dashboard"
        ctaTo="/dashboard"
      >
        <JourneyScene />
      </Hero>

      <section className="overflow-hidden bg-berth">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-x-16 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <h2 className="text-4xl tracking-[-0.01em] text-carriage sm:text-5xl">Every application gets a ticket</h2>
            <p className="mt-5 max-w-md text-xl">
              The role, the progress, the stipend and the start date, in the same place every time. A green stub means you have an offer.
            </p>
            <p className="mt-4 text-soft">These companies are made up.</p>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:space-y-0">
            <div className="lg:-rotate-2">
              <Ticket application={sampleApplications[2]} />
            </div>
            <div className="lg:-mt-6 lg:ml-10 lg:rotate-1">
              <Ticket application={sampleApplications[0]} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-2xl text-4xl tracking-[-0.01em] text-carriage sm:text-5xl">Less time remembering, more time applying</h2>
        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <Card {...mainFeature} />
          <div className="grid content-between gap-14">
            {features.map((feature) => (
              <Card key={feature.title} isWide {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-berth">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-x-20 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <h2 className="text-4xl tracking-[-0.01em] text-carriage sm:text-5xl">AI can suggest it. You have to have done it.</h2>
            <p className="mt-6 max-w-lg text-xl">
              InternTrack will check every resume line AI suggests against your own projects and experience. Lines without proof cannot be
              saved.
            </p>
            <p className="mt-4 max-w-lg text-soft">This is a preview of a planned feature, with a made-up resume.</p>
          </div>
          <ProofPreview />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between lg:py-24">
        <h2 className="max-w-xl text-4xl tracking-[-0.01em] text-carriage">Look around before accounts open</h2>
        <ButtonLink to="/dashboard">Open the sample dashboard</ButtonLink>
      </section>
    </>
  )
}

export default Home
