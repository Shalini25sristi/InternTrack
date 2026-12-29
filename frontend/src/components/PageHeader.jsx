function PageHeader({ title, children }) {
  return (
    <header className="border-b-8 border-ink bg-board">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed">{children}</p>
      </div>
    </header>
  )
}

export default PageHeader
