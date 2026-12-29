import ButtonLink from './ButtonLink'

// "children" is the optional picture shown under the text.
function Hero({ headline, subheadline, ctaLabel, ctaTo, children }) {
  return (
    <section className="bg-linear-to-b from-berth to-white">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-12 sm:px-8 lg:pt-16">
        <h1 className="max-w-4xl text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-carriage sm:text-7xl lg:text-[5.5rem]">
          {headline}
        </h1>
        <p className="mt-6 max-w-xl text-xl">{subheadline}</p>
        <div className="mt-7">
          <ButtonLink to={ctaTo}>{ctaLabel}</ButtonLink>
        </div>
      </div>
      <div className="lg:-mt-16">{children}</div>
    </section>
  )
}

export default Hero
