// Both websites ask for a link back wherever their listings are shown.
function ListingSources() {
  return (
    <p className="mt-10 max-w-3xl text-soft">
      Listings come from{' '}
      <a href="https://www.cos.youth4work.com/jobs" target="_blank" rel="noreferrer" className="underline underline-offset-4">
        Youth4work
      </a>{' '}
      for India and{' '}
      <a href="https://www.arbeitnow.com/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
        Arbeitnow
      </a>{' '}
      for Europe. InternTrack does not check them, so look up the company first, and never pay to apply.
    </p>
  )
}

export default ListingSources
