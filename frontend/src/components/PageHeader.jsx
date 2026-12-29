import Hills from './Hills'

// "back" is an optional link shown above the title.
function PageHeader({ title, back, children }) {
  return (
    <header className="relative overflow-hidden bg-linear-to-b from-berth to-white">
      <Hills isLow className="min-h-28" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-10 pb-36 sm:px-8 sm:pb-40 lg:pt-14 lg:pb-52">
        {back}
        <h1 className="text-5xl tracking-[-0.02em] text-carriage sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-xl">{children}</p>
      </div>
    </header>
  )
}

export default PageHeader
