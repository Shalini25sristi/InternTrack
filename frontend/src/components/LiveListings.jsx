import { useEffect, useState } from 'react'
import { searchListings } from '../utils/listings'
import Button from './Button'
import ListingRow from './ListingRow'

// Real internships that match the search words.
function LiveListings({ role, city, region }) {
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
      <h2 className="text-3xl text-carriage sm:text-4xl">{role ? `Internships for “${role}”` : 'Newest internships'}</h2>
      <p role="status" className="mt-2 mb-7 text-soft">
        {isLoading && `Looking for internships${region === 'europe' ? '. Europe can take up to 20 seconds' : ''}`}
        {!isLoading && !result.hasFailed && `Showing ${result.listings.length}${result.hasMore ? ', with more to load' : ''}`}
      </p>

      {!isLoading && result.hasFailed && (
        <div className="rounded-2xl bg-berth p-7">
          <p className="mb-5 max-w-xl text-xl">The listings did not load. Check your internet connection, or use the Websites tab.</p>
          <Button onClick={() => setAttempt(attempt + 1)}>Try again</Button>
        </div>
      )}
      {!isLoading && !result.hasFailed && result.listings.length === 0 && (
        <p className="max-w-2xl rounded-2xl bg-berth p-7 text-xl">
          {result.hasMore
            ? 'Nothing in the newest listings matches yet. Show more to look further back, or try one broader word.'
            : 'Nothing matches all of those words here today. Try one broader word, such as Software, or search the Websites tab.'}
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
    </>
  )
}

export default LiveListings
