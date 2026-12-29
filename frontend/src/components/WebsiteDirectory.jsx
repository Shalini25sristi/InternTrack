import { useState } from 'react'
import { useSession } from '../context/session'
import { groups, platforms } from '../data/platforms'
import FilterButtons from './FilterButtons'

// Every internship website, with a link that searches it for the same role when the website allows that.
function WebsiteDirectory({ role }) {
  const { user } = useSession()
  const [filter, setFilter] = useState('All')

  const mine = platforms.filter((platform) => user?.platforms?.[platform.id]?.allowed)
  const filters = ['All', ...(mine.length ? ['My websites'] : []), ...groups]
  const shown = filter === 'My websites' ? mine : platforms.filter((platform) => filter === 'All' || platform.group === filter)
  const words = role || 'internship'

  return (
    <>
      <FilterButtons label="Filter websites" options={filters} value={filter} onChange={setFilter} />
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((platform) => (
          <li key={platform.id} className="border-t border-berth-deep">
            <a
              href={platform.search ? platform.search(words) : platform.page}
              target="_blank"
              rel="noreferrer"
              className="group block h-full py-5"
            >
              <span className="block font-display text-2xl text-carriage">{platform.name}</span>
              <span className="mt-1 block">{platform.about}</span>
              <span className="mt-2 block text-leaf underline decoration-1 underline-offset-6 group-hover:text-carriage">
                {platform.search ? (role ? `Search for ${role}` : 'Search internships') : 'Open website'}
                <span className="sr-only"> on {platform.name}, opens in a new tab</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}

export default WebsiteDirectory
