import { stages } from '../data/sample'

// Shows one application as a train line, filled up to its current stage.
function RouteLine({ stage }) {
  const current = stages.indexOf(stage)
  const progress = (current / (stages.length - 1)) * 100

  return (
    <div>
      <p className="sr-only">Current stage: {stage}</p>
      <div aria-hidden="true">
        <div className="relative mx-2 h-6">
          <div className="absolute inset-x-0 top-2.5 h-1.5 bg-ink/20" />
          <div
            className="absolute left-0 top-2.5 h-1.5 origin-left bg-coach motion-safe:animate-depart"
            style={{ width: `${progress}%` }}
          />
          {stages.map((name, index) => (
            <span
              key={name}
              style={{ left: `${(index / (stages.length - 1)) * 100}%` }}
              className={`absolute top-1 size-4.5 -translate-x-1/2 rounded-full border-4 ${
                index === current ? 'scale-125 border-ink bg-board' : index < current ? 'border-coach bg-white' : 'border-[#a9b3c9] bg-white'
              }`}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-sm">
          {stages.map((name, index) => (
            <span key={name} className={index === current ? 'font-bold' : ''}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RouteLine
