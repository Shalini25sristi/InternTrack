import { useState } from 'react'
import { Link } from 'react-router-dom'
import { stages } from '../data/sample'
import { addDays, daysBetween, formatDate } from '../utils/dates'

// Positions are percentages, so the chart fits any screen.
const yOf = (stage) => 100 - (stages.indexOf(stage) / (stages.length - 1)) * 100

// Based on railway timetable graphs: time runs across and stages run up,
// so a steeper line means the application moved faster.
function JourneyChart({ applications, today }) {
  const [selectedId, setSelectedId] = useState(applications[0].id)
  const selected = applications.find((application) => application.id === selectedId) ?? applications[0]

  // The chart starts just before the first date, and always shows at least 8 days.
  const firstDate = applications.map((application) => application.history[0].date).sort()[0]
  const totalDays = Math.max(8, daysBetween(firstDate, today) + 2)
  const chartStart = addDays(today, -totalDays)
  const markGap = Math.ceil(totalDays / 5)
  const dateMarks = [4, 3, 2, 1, 0].map((count) => addDays(today, -count * markGap)).filter((date) => date >= chartStart)
  const xOf = (date) => (daysBetween(chartStart, date) / totalDays) * 100

  function pathOf(application) {
    const points = application.history.map((step) => `${xOf(step.date)},${yOf(step.stage)}`)
    points.push(`100,${yOf(application.stage)}`)
    return `M${points.join('L')}`
  }

  // The selected line is drawn last so that it sits on top.
  const ordered = [...applications.filter((application) => application !== selected), selected]

  return (
    <div className="text-berth">
      <div aria-hidden="true" className="relative mt-10 mr-3 mb-20 ml-20 h-64 sm:ml-28 sm:h-80 lg:h-96">
        {stages.map((stage) => (
          <div key={stage} style={{ top: `${yOf(stage)}%` }} className="absolute inset-x-0 border-t border-berth/20">
            <span className="absolute -top-3.5 -left-20 sm:-left-28">{stage}</span>
          </div>
        ))}
        {dateMarks.map((date, index) => (
          <span
            key={date}
            style={{ left: `${xOf(date)}%` }}
            className={`absolute top-full mt-4 whitespace-nowrap ${
              date === today ? '-translate-x-[85%] text-brass' : `-translate-x-1/2 ${(dateMarks.length - index) % 2 === 0 ? 'hidden sm:block' : ''}`
            }`}
          >
            {date === today ? 'Today' : formatDate(date, true)}
          </span>
        ))}
        <div className="absolute inset-y-0 right-0 border-r border-dashed border-brass/60" />

        <div className="absolute inset-0 motion-safe:animate-journey">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible fill-none">
            {ordered.map((application) => (
              <path
                key={application.id}
                d={pathOf(application)}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                className={application === selected ? 'stroke-brass stroke-[4]' : 'stroke-berth/45 stroke-[1.5]'}
              />
            ))}
          </svg>
          {ordered.map((application) =>
            application.history.map((step) => (
              <span
                key={`${application.id}-${step.stage}`}
                style={{ left: `${xOf(step.date)}%`, top: `${yOf(step.stage)}%` }}
                className={`absolute -translate-1/2 rounded-full border-2 bg-carriage ${
                  application === selected ? 'size-4 border-brass' : 'size-2.5 border-berth/60'
                }`}
              />
            )),
          )}
        </div>
      </div>

      <div role="group" aria-label="Choose an application to follow" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {applications.map((application) => {
          const isSelected = application === selected
          return (
            <button
              key={application.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(application.id)}
              className={`cursor-pointer border-t-2 pt-4 pb-5 text-left leading-snug transition-colors ${
                isSelected ? 'border-brass text-white' : 'border-berth/25 hover:border-berth'
              }`}
            >
              <span className="block font-display text-xl">{application.role}</span>
              <span className="mt-1 block">{application.company.name}</span>
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
        <p>
          <span className="sr-only">{selected.role}: </span>
          {selected.history
            .map((step, index) => `${index ? step.stage.toLowerCase() : step.stage} on ${formatDate(step.date)}`)
            .join(', ')}.
        </p>
        <Link
          to={`/dashboard/applications/${selected.id}`}
          className="self-start text-brass underline decoration-1 underline-offset-6 hover:text-white lg:shrink-0"
        >
          View {selected.role} details
        </Link>
      </div>
    </div>
  )
}

export default JourneyChart
