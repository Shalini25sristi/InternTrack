import { useEffect, useState } from 'react'
import { useResume } from '../context/session'
import { skills } from '../data/skills'
import { loadAllListings } from '../utils/listings'
import { readResume } from '../utils/readResume'
import { findFields, findQualifications, findSkills, matchResume } from '../utils/resumeMatch'
import BigWebsites from './BigWebsites'
import Button from './Button'
import ListingGroups from './ListingGroups'
import ListingSources from './ListingSources'
import ResumeUpload from './ResumeUpload'

// What to type on other websites for each kind of work.
const searchWords = { Software: 'software developer', 'Data and AI': 'data science', 'Sales and business': 'business development' }

// Finds internships that suit the skills in the student's resume.
function ResumeMatch() {
  const { resume, setResume } = useResume()
  const [error, setError] = useState('')
  const [isReading, setIsReading] = useState(false)
  const [places, setPlaces] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [wantsEurope, setWantsEurope] = useState(false)
  const hasResume = Boolean(resume)

  useEffect(() => {
    if (!hasResume) return undefined
    let isCurrent = true
    const load = (region) => {
      const save = (value) => isCurrent && setPlaces((current) => ({ ...current, [region]: value }))
      save('loading')
      loadAllListings(region).then(save, () => save('failed'))
    }
    load('india')
    if (wantsEurope) load('europe')
    return () => {
      isCurrent = false
    }
  }, [hasResume, wantsEurope, attempt])

  async function handleFile(file) {
    setError('')
    setIsReading(true)
    try {
      const text = await readResume(file)
      const found = findSkills(text)
      if (found.length === 0) throw new Error('No skills were recognised in this resume. Add a Skills section to it, then try again.')
      setResume({ fileName: file.name, skills: found, qualifications: findQualifications(text) })
    } catch (problem) {
      setError(problem.message)
    }
    setIsReading(false)
  }

  function addSkill(event) {
    event.preventDefault()
    const typed = new FormData(event.target).get('skill').trim()
    const name = skills.find((skill) => [skill.name, ...skill.words].some((word) => word.toLowerCase() === typed.toLowerCase()))?.name ?? typed
    if (name && !resume.skills.includes(name)) setResume({ ...resume, skills: [...resume.skills, name] })
    event.target.reset()
  }

  if (!resume) {
    return <ResumeUpload onFile={handleFile} isReading={isReading} error={error} />
  }

  const loaded = [places.india, places.europe].filter(Array.isArray).flat()
  const matches = matchResume(loaded, resume)
  const best = matches.filter((listing) => listing.match === 'best').length
  const fields = findFields(resume.skills)
  const isLoading = !places.india || places.india === 'loading' || (wantsEurope && places.europe === 'loading')
  const hasFailed = Object.values(places).includes('failed')

  return (
    <>
      <section className="rounded-2xl bg-berth p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <h2 className="text-3xl text-carriage">Skills in your resume</h2>
            <p className="mt-1 wrap-anywhere text-soft">
              {resume.fileName}
              {fields.length > 0 && `. It points to ${fields.join(', then ')}.`}
            </p>
          </div>
          <Button tone="outline" onClick={() => setResume(null)}>
            Use another resume
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {resume.skills.map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => setResume({ ...resume, skills: resume.skills.filter((item) => item !== name) })}
                className="flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-4 pt-2 pb-1.5 transition-colors hover:bg-berth-deep"
              >
                <span className="sr-only">Remove </span>
                {name}
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 stroke-current stroke-2">
                  <path d="M1 1l10 10M11 1L1 11" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={addSkill} className="mt-6 flex flex-wrap items-end gap-3">
          <div className="min-w-0 grow sm:max-w-sm">
            <label htmlFor="skill">Is a skill missing?</label>
            <input
              id="skill"
              name="skill"
              list="skill-names"
              required
              maxLength={40}
              autoComplete="off"
              className="mt-1 block w-full rounded-xl border border-soft bg-white px-4 pt-3 pb-2.5"
            />
            <datalist id="skill-names">
              {skills.map((skill) => (
                <option key={skill.name} value={skill.name} />
              ))}
            </datalist>
          </div>
          <Button type="submit">Add skill</Button>
        </form>
      </section>

      <div className="mt-14">
        <h2 className="text-3xl text-carriage sm:text-4xl">Internships for your resume</h2>
        <p role="status" className="mt-2 mb-7 text-soft">
          {isLoading && `Checking live internships${wantsEurope ? '. Europe can take up to a minute' : ''}`}
          {!isLoading && !hasFailed && `Checked ${loaded.length} internships. ${best} best ${best === 1 ? 'match' : 'matches'} and ${matches.length - best} related`}
        </p>
        {hasFailed && (
          <div className="mb-8 rounded-2xl bg-berth p-7">
            <p className="mb-5 max-w-xl text-xl">Some listings did not load. Check your internet connection.</p>
            <Button onClick={() => setAttempt(attempt + 1)}>Try again</Button>
          </div>
        )}
        {/* Starts again from the first 20 when the skills change. */}
        <ListingGroups
          key={resume.skills.join()}
          listings={matches}
          emptyMessage={isLoading || hasFailed ? '' : 'No live internship is a close match today. Add more skills, or try the websites below.'}
        />
        {!wantsEurope && !isLoading && (
          <div className="mt-8">
            <Button tone="outline" onClick={() => setWantsEurope(true)}>
              Check Europe too
            </Button>
          </div>
        )}
      </div>

      <BigWebsites role={searchWords[fields[0]] ?? fields[0] ?? resume.skills[0]} />
      <ListingSources />
    </>
  )
}

export default ResumeMatch
