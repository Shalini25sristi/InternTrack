import { platforms } from '../data/platforms'
import { buttonClass } from './buttonClass'

const bigWebsites = platforms.filter((platform) => ['linkedin', 'internshala', 'naukri', 'indeed'].includes(platform.id))

// Runs the same search on the websites with the most internships.
function BigWebsites({ role }) {
  return (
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
  )
}

export default BigWebsites
