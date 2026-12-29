import { useState } from 'react'
import { stages } from '../data/sample'
import Hills from './Hills'
import Train from './Train'

const stories = {
  Saved: {
    title: 'Save it before you lose the tab',
    text: 'Keep the link, stipend and deadline of every internship, whichever website it came from.',
  },
  Applied: {
    title: 'Remember exactly what you sent',
    text: 'See the date, the resume version you used and how long you have been waiting.',
  },
  Interview: {
    title: 'Arrive prepared',
    text: 'Find the interview time, the job description and your mentor’s feedback on one page.',
  },
  Offer: {
    title: 'Decide with every fact in front of you',
    text: 'Check the stipend, location and start date again before you reply.',
  },
}

// The train travels to whichever stage the visitor chooses.
function JourneyScene() {
  const [stage, setStage] = useState(stages[0])
  const position = ((stages.indexOf(stage) + 0.5) / stages.length) * 100

  return (
    <div>
      <div className="relative h-72 overflow-x-clip sm:h-80 lg:h-[22rem] min-[100rem]:h-[28vw]">
        <div className="absolute top-4 right-[14%] size-20 rounded-full bg-brass sm:size-28 lg:top-0" />
        <Hills className="min-h-full" />
        <svg aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 w-full">
          <defs>
            <pattern id="arches" width="88" height="112" patternUnits="userSpaceOnUse">
              <path fill="#4a1026" d="M0 0h88v112H76V54a32 32 0 0 0-64 0v58H0Z" />
            </pattern>
          </defs>
          <rect width="100%" height="112" fill="url(#arches)" />
        </svg>
        <div className="absolute bottom-28 w-full motion-safe:animate-arrive">
          <div
            style={{ left: `${position}%` }}
            className="absolute bottom-0 w-36 -translate-x-1/2 motion-safe:transition-[left] motion-safe:duration-[1600ms] motion-safe:ease-in-out sm:w-60 lg:w-80"
          >
            <Train className="block w-full" />
          </div>
        </div>
      </div>

      <div className="bg-carriage text-berth">
        <div role="group" aria-label="Choose a stage of the journey" className="grid grid-cols-4">
          {stages.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === stage}
              onClick={() => setStage(name)}
              className="group flex cursor-pointer flex-col items-center gap-3 pt-2 pb-4 transition-colors hover:text-white aria-pressed:text-brass"
            >
              <span className="size-5 rounded-full border-2 border-current transition-colors group-aria-pressed:bg-brass" />
              <span className="font-display text-lg sm:text-2xl">{name}</span>
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mx-auto min-h-52 w-full max-w-3xl px-5 pt-8 pb-14 text-center sm:min-h-44 sm:px-8">
          <h2 className="text-3xl text-white sm:text-4xl">{stories[stage].title}</h2>
          <p className="mt-3 text-xl">{stories[stage].text}</p>
        </div>
      </div>
    </div>
  )
}

export default JourneyScene
