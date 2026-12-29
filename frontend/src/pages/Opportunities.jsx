import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button'
import ButtonLink from '../components/ButtonLink'
import Field from '../components/Field'
import ListingRow from '../components/ListingRow'
import PageHeader from '../components/PageHeader'
import WebsiteDirectory from '../components/WebsiteDirectory'
import { platforms } from '../data/platforms'
import { searchListings } from '../utils/listings'

const suggestions = ['Marketing', 'Software', 'Finance', 'Engineering', 'Design', 'HR']
const regions = [
  { id: 'india', label: 'India' },
  { id: 'europe', label: 'Europe' },
]

// The search words are kept in the page address, so the back button and shared links work.
function Opportunities() {
  const [params, setParams] = useSearchParams()
  const role = params.get('role') ?? ''
  const city = params.get('city') ?? ''
  const region = params.get('region') === 'europe' ? 'europe' : 'india'

  const [attempt, setAttempt] = useState(0)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [result, setResult] = useState({ key: null })
  const key = JSON.stringify([role, city, region, attempt])
  const isLoading = result.key !== key

  useEffect(() => {
    const controller = new AbortController()
    searchListings(region, { role, city, page: 1, signal: controller.signal })
      .then((found) => !controller.signal.aborted && setResult({ key, page: 1, ...found }))
      .catch(() => !controller.signal.aborted && setResult({ key, hasFailed: true, listings: [] }))
    return () => controller.abort()
  }, [key, role, city, region])

  function search(changes) {
    const next = { role, city, region, ...changes }
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    search({ role: form.get('role').trim(), city: form.get('city').trim(), region: form.get('region') })
  }

  async function showMore() {
    setIsLoadingMore(true)
    try {
      const found = await searchListings(region, { role, city, page: result.page + 1 })
      setResult((current) => {
        // Ignore the answer if the student has searched for something else meanwhile.
        if (current.key !== key) return current
        const known = new Set(current.listings.map((listing) => listing.id))
        const added = found.listings.filter((listing) => !known.has(listing.id))
        return { key, page: current.page + 1, listings: [...current.listings, ...added], hasMore: found.hasMore }
      })
    } catch {
      setResult((current) => (current.key === key ? { ...current, moreFailed: true } : current))
    }
    setIsLoadingMore(false)
  }

  return (
    <>
      <title>Find internships | InternTrack</title>
      <PageHeader title="Find internships">Search live listings here, or{' '}
        <a href="#websites" className="underline decoration-1 underline-offset-6 hover:text-leaf">
          go to {platforms.length} other websites
        </a>
      </PageHeader>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:pt-16 lg:pb-24">
        {/* The key refills the boxes when the address changes, for example with the back button. */}
        <form key={key} onSubmit={handleSubmit} className="grid items-end gap-5 md:grid-cols-[2fr_1.5fr_1fr_auto]">
          <Field name="role" label="Role or skill" type="search" defaultValue={role} placeholder="Marketing" />
          <Field name="city" label="City" defaultValue={city} placeholder="Any city" />
          <div>
            <label htmlFor="region" className="text-xl font-medium">
              Where
            </label>
            <select
              id="region"
              name="region"
              defaultValue={region}
              className="mt-2 block h-[3.625rem] w-full cursor-pointer rounded-xl border border-soft bg-white px-4 text-xl"
            >
              {regions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid md:pb-1.5">
            <Button type="submit">Search</Button>
          </div>
        </form>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-soft">Try</span>
          {suggestions.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => search({ role: word, city: '' })}
              className="cursor-pointer rounded-full bg-berth px-4 pt-1.5 pb-1 transition-colors hover:bg-berth-deep"
            >
              {word}
            </button>
          ))}
        </div>

        <h2 className="mt-14 text-3xl text-carriage sm:text-4xl">{role ? `Internships for “${role}”` : 'Newest internships'}</h2>
        <p role="status" className="mt-2 mb-7 text-soft">
          {isLoading && `Looking for internships${region === 'europe' ? '. Europe can take up to 20 seconds' : ''}`}
          {!isLoading && !result.hasFailed && `Showing ${result.listings.length}${result.hasMore ? ', with more to load' : ''}`}
        </p>

        {!isLoading && result.hasFailed && (
          <div className="rounded-2xl bg-berth p-7">
            <p className="mb-5 max-w-xl text-xl">The listings did not load. Check your internet connection, or use the websites below.</p>
            <Button onClick={() => setAttempt(attempt + 1)}>Try again</Button>
          </div>
        )}
        {!isLoading && !result.hasFailed && result.listings.length === 0 && (
          <p className="max-w-2xl rounded-2xl bg-berth p-7 text-xl">
            {result.hasMore
              ? 'Nothing in the newest listings matches yet. Show more to look further back, or try one broader word.'
              : 'Nothing matches all of those words here today. Try one broader word, such as Software, or search the websites below.'}
          </p>
        )}
        {!isLoading && (
          <ul>
            {result.listings.map((listing) => (
              <ListingRow key={listing.id} listing={listing} />
            ))}
          </ul>
        )}
        {!isLoading && result.hasMore && (
          <div className="flex flex-wrap items-center gap-5 pt-8">
            <Button tone="outline" onClick={showMore} disabled={isLoadingMore}>
              {isLoadingMore ? 'Loading more' : 'Show more internships'}
            </Button>
            <p role="alert">{result.moreFailed && !isLoadingMore && 'More internships did not load. Try again.'}</p>
          </div>
        )}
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
      </section>

      <section id="websites" className="scroll-mt-16 bg-berth/60">
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-24">
          <h2 className="text-3xl text-carriage sm:text-5xl">Search every other website</h2>
          <p className="mt-3 mb-8 max-w-2xl text-xl">
            Most of these do not share their listings with other apps, so they open in a new tab. Found something? Add it to your dashboard.
          </p>
          <WebsiteDirectory role={role} />
          <div className="mt-10">
            <ButtonLink to="/dashboard/add">Add an internship you found</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default Opportunities
