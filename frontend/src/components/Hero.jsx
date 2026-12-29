import ButtonLink from './ButtonLink'

// "children" is the optional picture or panel shown under the text.
function Hero({ headline, subheadline, ctaLabel, ctaTo, children }) {
  return (
    <section className="bg-berth">
      <div className="mx-auto grid w-full max-w-7xl items-end gap-x-16 gap-y-8 px-5 pt-12 pb-14 sm:px-8 lg:grid-cols-12 lg:pt-20 lg:pb-16">
        <h1 className="text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-carriage sm:text-6xl lg:col-span-7 lg:text-7xl xl:text-[5.25rem]">
          {headline}
        </h1>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="max-w-lg text-xl leading-relaxed">{subheadline}</p>
          <div className="mt-7">
            <ButtonLink to={ctaTo}>{ctaLabel}</ButtonLink>
          </div>
        </div>
      </div>
      {children}
    </section>
  )
}

export default Hero
