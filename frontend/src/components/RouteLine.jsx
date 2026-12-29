import { stages } from '../data/sample'

// Shows one application as a line with a stop for each stage.
function RouteLine({ stage }) {
  const current = stages.indexOf(stage)
  const last = stages.length - 1

  return (
    <div>
      <p className="sr-only">Current stage: {stage}</p>
      <ol aria-hidden="true" className="grid grid-cols-4">
        {stages.map((name, index) => (
          <li key={name} className="relative pt-6 text-base">
            {index < last && (
              <span className={`absolute top-[7px] left-0 h-0.5 w-full ${index < current ? 'bg-carriage' : 'bg-berth-deep'}`} />
            )}
            <span
              className={`absolute top-0 left-0 size-4 rounded-full border-2 ${
                index === current ? 'border-carriage bg-brass' : index < current ? 'border-carriage bg-carriage' : 'border-berth-deep bg-white'
              }`}
            />
            <span className={index === current ? 'font-semibold' : 'text-soft'}>{name}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default RouteLine
