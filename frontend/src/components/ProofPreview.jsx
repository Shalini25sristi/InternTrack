import { useState } from 'react'

const lines = [
  {
    text: 'Built a library website with React and Express',
    proof: 'Second-year project: college library website, React and Express',
  },
  { text: 'Wrote SQL reports for the college fest accounts', proof: 'Volunteer work: fest finance team, 2025' },
  { text: 'Led a team of twelve developers', proof: null },
]

// A small example of the planned Proof Check feature. The resume lines are made up.
function ProofPreview() {
  const [selected, setSelected] = useState(2)
  const { proof } = lines[selected]

  return (
    <div className="rounded-2xl bg-white p-6 sm:p-10">
      <h3 className="text-2xl">Suggested resume lines</h3>
      <p className="mt-1 text-soft">Choose a line to see what supports it.</p>
      <div role="group" aria-label="Suggested resume lines" className="mt-6">
        {lines.map((line, index) => (
          <button
            key={line.text}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`flex w-full cursor-pointer items-start gap-4 border-l-4 px-4 py-3 text-left leading-snug transition-colors ${
              index === selected ? 'border-carriage bg-berth/60' : 'border-berth hover:border-berth-deep'
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className={`size-6 shrink-0 fill-none stroke-2 ${line.proof ? 'stroke-leaf' : 'stroke-carriage'}`}
            >
              <circle cx="12" cy="12" r="10" />
              <path d={line.proof ? 'm7.5 12 3 3 6-6' : 'M12 7v6M12 16v1'} />
            </svg>
            <span className="flex-1">
              {line.text}
              <span className="sr-only">{line.proof ? ', supported' : ', needs proof'}</span>
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-6 min-h-24">
        <p className={`text-xl font-medium ${proof ? 'text-leaf' : 'text-carriage'}`}>{proof ? 'Supported by your profile' : 'Needs proof'}</p>
        <p className="mt-1">{proof ?? 'Nothing in your profile says this. Add the experience if it is true, or remove the line.'}</p>
      </div>
    </div>
  )
}

export default ProofPreview
