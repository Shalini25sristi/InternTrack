import { useEffect, useState } from 'react'
import { platforms } from '../data/platforms'
import { searchListings } from '../utils/listings'
import Button from './Button'
import { buttonClass } from './buttonClass'
import ListingRow from './ListingRow'

const bigWebsites = platforms.filter((platform) => ['linkedin', 'internshala', 'naukri', 'indeed'].includes(platform.id))

// Real internships that match the search words.
function LiveListings({ role, city, region }) {
  const [attempt, setAttempt] = useState(0)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [result, setResult] = useState({ key: null })
  const key = JSON.stringify([role, city, region, attempt])
  const isLoading = result.key !== key

  useEffect(() => {
    // An answer that arrives after the search has changed is ignored.
    let isCurrent = true
    searchListings(region, { role, city, page: 1 })
      .then((found) => isCurrent && setResult({ key, page: 1, ...found }))
      .catch(() => isCurrent && setResult({ key, hasFailed: true, listings: [] }))
    return () => {
      isCurrent = false
    }
  }, [key, role, city, region])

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

  const best = isLoading ? [] : result.listings.filter((listing) => listing.match === 'best')
  const related = isLoading ? [] : result.listings.filter((listing) => listing.match === 'related')

  return (
    <>
      <h2 className="text-3xl text-carriage sm:text-4xl">{role ? `Internships for “${role}”` : 'Newest internships'}</h2>
      <p role="status" className="mt-2 mb-7 text-soft">
        {isLoading && `Looking for internships${region === 'europe' ? '. Europe can take up to 20 seconds' : ''}`}
        {!isLoading && !result.hasFailed && role && `${best.length} best ${best.length === 1 ? 'match' : 'matches'} and ${related.length} related`}
        {!isLoading && !result.hasFailed && !role && `Showing ${best.length}`}
        {!isLoading && result.hasMore && ', with more to load'}
      </p>

      {!isLoading && result.hasFailed && (
        <div className="rounded-2xl bg-berth p-7">
          <p className="mb-5 max-w-xl text-xl">The listings did not load. Check your internet connection, or use the Websites tab.</p>
          <Button onClick={() => setAttempt(attempt + 1)}>Try again</Button>
        </div>
      )}
      {!isLoading && !result.hasFailed && best.length === 0 && (
        <p className="mb-8 max-w-2xl rounded-2xl bg-berth p-7 text-xl">
          {result.hasMore
            ? 'Nothing in the newest listings is a close match. Show more to look further back.'
            : 'No internship here is a close match today. The websites below have many more.'}
        </p>
      )}
      <ul>
        {best.map((listing) => (
          <ListingRow key={listing.id} listing={listing} />
        ))}
      </ul>
      {related.length > 0 && (
        <>
          <h3 className="mt-10 text-3xl text-carriage">Related internships</h3>
          <p className="mt-2 mb-6 text-soft">The same kind of work, or the skills mention it. Read the details before you apply.</p>
          <ul>
            {related.map((listing) => (
              <ListingRow key={listing.id} listing={listing} />
            ))}
          </ul>
        </>
      )}
      {!isLoading && result.hasMore && (
        <div className="flex flex-wrap items-center gap-5 pt-8">
          <Button tone="outline" onClick={showMore} disabled={isLoadingMore}>
            {isLoadingMore ? 'Loading more' : 'Show more internships'}
          </Button>
          <p role="alert">{result.moreFailed && !isLoadingMore && 'More internships did not load. Try again.'}</p>
        </div>
      )}
      {role && !isLoading && (
        <div className="mt-12 rounded-2xl bg-berth p-6 sm:p-9">
          <h3 className="text-3xl text-carriage">Search “{role}” on bigger websites</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {bigWebsites.map((website) => (
              <li key={website.id}>
                <a href={website.search(`${role} internship`)} target="_blank" rel="noreferrer" className={buttonClass('outline')}>
                  {website.name}
                  <span className="sr-only">, opens in a new tab</span>
                </a>
              </li>
            ))}
          </ul>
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
    </>
  )
}

export default LiveListings
