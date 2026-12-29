import { platforms } from '../data/platforms'

const profilePlatforms = platforms.filter((platform) => platform.hasProfile)

// Lets a student add a profile link for each website and mark the ones they use.
function PlatformAccess({ saved = {} }) {
  return (
    <ul>
      {profilePlatforms.map((platform) => (
        <li
          key={platform.id}
          className="grid items-end gap-x-8 gap-y-4 border-t border-berth-deep py-6 sm:grid-cols-[1fr_auto] lg:grid-cols-[10rem_1fr_auto] lg:items-center"
        >
          <h3 className="text-2xl sm:col-span-2 lg:col-span-1">{platform.name}</h3>
          <div>
            <label htmlFor={`profile-${platform.id}`} className="text-soft">
              Profile link or username
              <span className="sr-only"> for {platform.name}</span>
            </label>
            <input
              id={`profile-${platform.id}`}
              name={`profile-${platform.id}`}
              defaultValue={saved[platform.id]?.profile}
              autoComplete="off"
              className="mt-1 block w-full rounded-xl border border-soft bg-white px-4 pt-3 pb-2.5"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-3 py-2 lg:mt-7">
            <input
              type="checkbox"
              role="switch"
              name={`allow-${platform.id}`}
              defaultChecked={saved[platform.id]?.allowed}
              className="relative h-8 w-14 shrink-0 cursor-pointer appearance-none rounded-full border border-soft bg-white transition-colors before:absolute before:top-1 before:left-1 before:size-5.5 before:rounded-full before:bg-soft before:transition-transform checked:border-leaf checked:bg-leaf checked:before:translate-x-6 checked:before:bg-white"
            />
            <span>
              I use this <span className="sr-only">{platform.name}</span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  )
}

export default PlatformAccess
