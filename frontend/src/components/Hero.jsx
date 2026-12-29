import { Link } from 'react-router-dom'

// "children" is the optional picture or panel shown beside the text.
function Hero({ headline, subheadline, ctaLabel, ctaTo, children }) {
  return (
    <section className="bg-board">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <h1 className="text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl xl:text-7xl">
            {headline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">{subheadline}</p>
          <Link
            to={ctaTo}
            className="mt-8 inline-block rounded-md bg-ink px-6 pt-4 pb-3 text-lg font-bold text-white hover:bg-coach"
          >
            {ctaLabel}
          </Link>
        </div>
        {children}
      </div>
    </section>
  )
}

export default Hero
