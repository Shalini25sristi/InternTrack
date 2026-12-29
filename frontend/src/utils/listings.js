// Real internships from two websites that let other apps show their listings.
// Both ask for a link back to the original page, where the student applies.
const youth4workUrl = 'https://mcp.youth4work.com/api/v1/public/tools/search_jobs'
const arbeitnowUrl = 'https://www.arbeitnow.com/api/job-board-api'

const isWebLink = (url) => /^https?:\/\//.test(url)

// Gives up after 30 seconds, so a slow website never leaves the student waiting.
async function getJson(url, { signal, ...options } = {}) {
  const timeout = AbortSignal.timeout(30000)
  const response = await fetch(url, { ...options, signal: signal ? AbortSignal.any([signal, timeout]) : timeout })
  if (!response.ok) throw new Error(`The website answered with ${response.status}`)
  return response.json()
}

// "1.5-1.75" becomes "₹1.5 to 1.75 lakh a year".
function readSalary(range) {
  if (!range) return ''
  const [low, high] = range.split('-').map((part) => part.trim())
  return `₹${!high || low === high ? low : `${low} to ${high}`} lakh a year`
}

async function searchIndia({ role, city, page, signal }) {
  // The website matches every word, so "marketing intern" works better as "marketing".
  const query = role.replace(/\b(interns?|internships?)\b/gi, '').trim()
  const data = await getJson(youth4workUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'internship', page, ...(query && { query }), ...(city && { city }) }),
    signal,
  })

  const listings = data.results
    // Some experienced jobs are listed as internships by mistake.
    .filter((job) => isWebLink(job.url) && !(parseInt(job.experienceYears, 10) >= 3))
    .map((job) => ({
      id: `youth4work-${job.id}`,
      role: job.title,
      company: job.company,
      location: job.city,
      stipend: readSalary(job.salaryLakhsPerYear),
      skills: job.skills ? job.skills.split(',').map((skill) => skill.trim()) : [],
      isGovernment: job.government,
      posted: job.posted,
      url: job.url,
      source: 'Youth4work',
    }))

  return { listings, hasMore: data.hasMore }
}

// This website has no internship filter, so each page is filtered here.
// Its pages are large, so they are loaded one at a time and remembered.
const europePages = new Map()
const lastEuropePage = 6

function loadEuropePage(page) {
  if (!europePages.has(page)) {
    const loading = getJson(`${arbeitnowUrl}?page=${page}`).then(({ data }) =>
      data
        .filter((job) => isWebLink(job.url) && /\b(interns?|internships?|praktikum|praktikant\w*)\b/i.test(job.title))
        .map((job) => ({
          id: `arbeitnow-${job.slug}`,
          role: job.title,
          company: job.company_name,
          location: job.remote ? `${job.location}, remote` : job.location,
          stipend: '',
          skills: job.tags ?? [],
          posted: new Date(job.created_at * 1000).toISOString().slice(0, 10),
          url: job.url,
          source: 'Arbeitnow',
        })),
    )
    europePages.set(page, loading)
    // A page that failed is forgotten, so "Try again" can load it.
    loading.catch(() => europePages.delete(page))
  }
  return europePages.get(page)
}

async function searchEurope({ role, city, page }) {
  const words = `${role} ${city}`.toLowerCase().replace(/\b(interns?|internships?)\b/g, '').split(/\s+/).filter(Boolean)
  const jobs = await loadEuropePage(page)
  const listings = jobs.filter((job) => {
    const text = `${job.role} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
  return { listings, hasMore: page < lastEuropePage }
}

export function searchListings(region, options) {
  return region === 'europe' ? searchEurope(options) : searchIndia(options)
}
