import { skills } from '../data/skills.js'
import { isOldListing } from './dates.js'
import { fieldsInTitle, fieldsOf } from './matching.js'

// Letters, numbers, + and # belong to a word, so "java" is not found in "javascript", nor "c" in "c++".
function includesWord(text, word) {
  const safe = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')
  return new RegExp(`(?<![a-z0-9+#])${safe}(?![a-z0-9+#])`, 'i').test(text)
}

// A skill the student typed that is not in the list is searched for as it is written.
function hasSkill(text, name) {
  const words = skills.find((skill) => skill.name === name)?.words ?? [name]
  return [name, ...words].some((word) => includesWord(text, word))
}

export function findSkills(text) {
  return skills.filter((skill) => hasSkill(text, skill.name)).map((skill) => skill.name)
}

// Some apprenticeships ask for an ITI certificate or a diploma instead of a degree.
export function findQualifications(text) {
  const has = (pattern) => pattern.test(text)
  return {
    hasDegree: has(/\bb\.?\s?(tech|e|sc|com|a|b\.?a|c\.?a|pharm|des)\b\.?(?=[\s,(:]|$)|\bbachelors?\b|\bm\.?\s?(tech|c\.?a|b\.?a|sc)\b|\bmasters?\b/i),
    hasIti: has(/\bITI\b|industrial training/),
    hasDiploma: has(/\bdiploma\b|\bpolytechnic\b/i),
  }
}

function missingQualification(title, { hasDegree, hasIti, hasDiploma } = {}) {
  if (!hasDegree) return ''
  if (/\bITI\b|\btrade apprentice\b/i.test(title) && !hasIti) return 'an ITI certificate'
  if (/\bdiploma\b|\btechnician\b/i.test(title) && !hasDiploma) return 'a diploma'
  return ''
}

// The kinds of work a resume points to, strongest first. A field needs two skills, or a good share of them,
// so one mention of "sales" does not turn a developer into a salesperson.
export function findFields(skillNames) {
  const counts = new Map()
  for (const { name, field } of skills) {
    if (field && skillNames.includes(name)) counts.set(field, (counts.get(field) ?? 0) + 1)
  }
  const sorted = [...counts].sort((a, b) => b[1] - a[1])
  return sorted.filter(([, count]) => count >= 2 || count >= sorted[0][1] * 0.4).map(([field]) => field)
}

const isGeneral = (name) => skills.find((skill) => skill.name === name)?.isGeneral

// Returns the internships that suit the skills, best first, each with the reason it was chosen.
export function matchResume(listings, { skills: skillNames, qualifications }) {
  const resumeFields = findFields(skillNames)

  return listings
    .map((listing) => {
      const text = `${listing.role}, ${listing.skills.join(', ')}`
      const shared = skillNames.filter((name) => hasSkill(text, name))
      const special = shared.filter((name) => !isGeneral(name))
      const inTitle = special.filter((name) => hasSkill(listing.role, name))

      const titleFields = fieldsInTitle(listing.role)
      const fits = resumeFields.filter((field) => fieldsOf(listing).includes(field))
      const isMainField = titleFields.includes(resumeFields[0])

      // A title that clearly names another kind of work is left out, even when a skill is shared.
      const isOtherWork = titleFields.length > 0 && fits.length === 0 && (resumeFields.length > 0 || inTitle.length === 0)
      const missing = missingQualification(listing.role, qualifications)
      if (isOtherWork || (special.length === 0 && !titleFields.some((field) => resumeFields.includes(field)))) return null

      const score = special.length * 2 + inTitle.length * 2 + (isMainField ? 3 : fits.length ? 1 : 0) + (shared.length - special.length) * 0.5
      const isClose = titleFields.length ? isMainField || special.length > 0 : special.length >= 2 && fits.length > 0
      // Civil and mechanical engineering are different degrees, so one is only related to the other.
      const branches = titleFields.includes('Engineering') ? findSkills(listing.role) : []
      const isOtherBranch = branches.length > 0 && !branches.some((name) => skillNames.includes(name))
      const isBest = isClose && !missing && !isOtherBranch
      const why = special.length ? `Matches your skills: ${shared.join(', ')}` : `Matches your field: ${fits.join(', ')}`
      const reason = missing ? `${why}. It may ask for ${missing}, so check that you can apply` : why
      return { ...listing, score, reason, match: isBest ? 'best' : 'related' }
    })
    .filter(Boolean)
    // Best matches first. Inside each group, older listings that may be closed go last.
    .sort((a, b) => a.match.localeCompare(b.match) || isOldListing(a.posted) - isOldListing(b.posted) || b.score - a.score || b.posted.localeCompare(a.posted))
}
