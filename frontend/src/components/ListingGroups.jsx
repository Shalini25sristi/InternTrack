import { useState } from 'react'
import Button from './Button'
import ListingRow from './ListingRow'

const step = 20

// Shows the best matches first, then the related ones, 20 at a time.
function ListingGroups({ listings, emptyMessage }) {
  const [count, setCount] = useState(step)
  const shown = listings.slice(0, count)
  const best = shown.filter((listing) => listing.match === 'best')
  const related = shown.filter((listing) => listing.match === 'related')

  return (
    <>
      {best.length === 0 && emptyMessage && <p className="mb-8 max-w-2xl rounded-2xl bg-berth p-7 text-xl">{emptyMessage}</p>}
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
      {count < listings.length && (
        <div className="pt-6">
          <Button tone="outline" onClick={() => setCount(count + step)}>
            Show more internships
          </Button>
        </div>
      )}
    </>
  )
}

export default ListingGroups
