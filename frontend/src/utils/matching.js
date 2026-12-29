// Decides which internships really fit a search.
// The job title decides the field, so a sales job at a software company counts as sales, not software.
// "title" is tested on job titles and on the search words. "skills" is used only when a title names no field.
export const fields = [
  {
    name: 'Software',
    title: /\b(software|develop(er|ers)|programm(er|ing)|coding|python|java|javascript|typescript|react|angular|node(\.?js)?|php|c\+\+|web|website|full[- ]?stack|front[- ]?end|back[- ]?end|devops|cloud|cyber ?security|android|ios|mobile app|computer science|computer networking|information technology|informatik|softwareentwicklung|unity|tech)\b|\bIT\b(?! recruit)/i,
    skills: /\b(software development|programming|python|java|javascript|html|react|embedded systems|computer science|information technology)\b/i,
  },
  {
    name: 'Data and AI',
    title: /\b(data (scien\w+|analy\w+|engineer\w*)|analytics|machine learning|deep learning|artificial intelligence|ml|ai(?!-first)|r&d data|statistics)\b/i,
    skills: /\b(machine learning|data (science|analysis|analytics)|database analysis|power bi|tableau|sql)\b/i,
  },
  {
    name: 'Design',
    title: /\b(ui|ux|ui\/ux|graphics?|designer|(?<!(aircraft|mechanical|electrical|structural|circuit|vlsi) )design|figma|illustrat\w+|animation|video edit\w+)\b/i,
    skills: /\b(graphic design|application design|figma|photoshop|illustrator|usability)\b/i,
  },
  {
    name: 'Marketing',
    title: /\b(marketing|seo|social media|content|copywrit\w+|brand|communications?|growth|public relations|pr)\b/i,
    skills: /\b(digital marketing|marketing|social media|seo)\b/i,
  },
  {
    name: 'Sales and business',
    title: /\b(sales|business (development|growth|operations|analyst)|account manage\w+|partnerships?|vertrieb|strategic partner|consult(ant|ing))\b/i,
    skills: /\b(lead generation|business development|sales)\b/i,
  },
  {
    name: 'Finance',
    title: /\b(financ\w+|accounts?|accounting|audit\w*|tax|banking|investment|controlling|commerce)\b(?! manage)/i,
    skills: /\b(accounting|accounts|finance|bookkeeping|taxation)\b/i,
  },
  {
    name: 'HR',
    title: /\b(hr|human resources?|talent acquisition|recruit\w*|people ops|people operations)\b/i,
    skills: /\b(human resources?|personnel management|resume screening)\b/i,
  },
  {
    name: 'Engineering',
    title: /\b(engineer(s|ing)?|mechanical|civil|electrical|electronics|aircraft|automotive|chemical|draughtsman)\b/i,
    skills: /\b((mechanical|civil|electrical|chemical) engineering|engineering)\b/i,
  },
]

const businessFields = ['Sales and business', 'Marketing', 'HR', 'Finance', 'Design']
const technicalFields = ['Software', 'Data and AI']

export function fieldsInTitle(title) {
  const names = fields.filter((field) => field.title.test(title)).map((field) => field.name)
  // "Digital marketing for a software team" is marketing, and "Software engineer" is not mechanical or civil engineering.
  const isBusiness = names.some((name) => businessFields.includes(name))
  const isTechnical = names.some((name) => technicalFields.includes(name))
  return names.filter((name) => !(name === 'Software' && isBusiness) && !(name === 'Engineering' && (isBusiness || isTechnical)))
}

// Uses the title when it names a field, and the listed skills when it does not.
export function fieldsOf(listing) {
  const titleFields = fieldsInTitle(listing.role)
  if (titleFields.length > 0) return titleFields
  const skills = listing.skills.join(', ')
  return fields.filter((field) => field.skills.test(skills)).map((field) => field.name)
}

// Other names for the same city.
const cityNames = [
  ['bangalore', 'bengaluru'],
  ['gurgaon', 'gurugram'],
  ['mumbai', 'bombay'],
  ['delhi', 'new delhi'],
  ['chennai', 'madras'],
  ['kolkata', 'calcutta'],
]

function isInCity(listing, city) {
  const wanted = city.trim().toLowerCase()
  if (!wanted) return true
  const names = cityNames.find((group) => group.includes(wanted)) ?? [wanted]
  const place = `${listing.location} ${listing.role}`.toLowerCase()
  return /\b(remote|pan india|work from home)\b/.test(place) || names.some((name) => place.includes(name))
}

// Whole words only, so "java" does not find "javascript". The last letters may differ: "analyst" finds "analytics".
function hasWord(text, word) {
  const stem = word.replace(/(?<=analy)(sts?|sis|tics)$|(ers|er|ing|s)$/, '')
  const safe = (stem.length > 3 ? stem : word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-z0-9])${safe}${stem.length > 3 ? '(ers?|ing|s|ment|sts?|sis|tics)?' : ''}($|[^a-z0-9])`, 'i').test(text)
}

// Returns the internships that fit, best first. Each one gets a "match": "best" or "related".
export function rankListings(listings, { role, city }) {
  const query = role.replace(/\b(interns?|internships?|trainees?|jobs?)\b/gi, '').trim()
  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean)
  // "Software" means the whole field. "Python" means that skill first, then the rest of the field.
  const wholeField = fields.find((field) => field.name.toLowerCase().split(' ')[0] === query.toLowerCase())
  const isWholeField = Boolean(wholeField)
  const wantedFields = wholeField ? [wholeField] : fields.filter((field) => field.title.test(query))
  const wantedNames = wantedFields.map((field) => field.name)

  function scoreOf(listing) {
    const skills = listing.skills.join(', ')
    const isInTitle = words.every((word) => hasWord(listing.role, word))
    const isInSkills = words.every((word) => hasWord(`${listing.role}, ${skills}`, word))

    if (wantedFields.length === 0) {
      if (isInTitle) return 4
      if (isInSkills) return 3
      return words.every((word) => hasWord(listing.company, word)) ? 3 : 0
    }

    const titleFields = fieldsInTitle(listing.role)
    const isSameField = titleFields.some((name) => wantedNames.includes(name))
    if (isSameField) return isInTitle || isWholeField ? 4 : isInSkills ? 3 : 2
    // The title clearly says it is a different kind of work.
    if (titleFields.length > 0) return 0
    return isInSkills && !isWholeField ? 2 : wantedFields.some((field) => field.skills.test(skills)) ? 1 : 0
  }

  return listings
    .filter((listing) => isInCity(listing, city))
    .map((listing) => ({ ...listing, score: words.length === 0 ? 4 : scoreOf(listing) }))
    .filter((listing) => listing.score > 0)
    .sort((a, b) => b.score - a.score || b.posted.localeCompare(a.posted))
    .map(({ score, ...listing }) => ({ ...listing, match: score >= 3 ? 'best' : 'related' }))
}
