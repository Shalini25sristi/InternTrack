import { rankListings } from './matching.js'

// Real internships from two websites that let other apps show their listings.
// Both ask for a link back to the original page, where the student applies.
const youth4workUrl = 'https://mcp.youth4work.com/api/v1/public/tools/search_jobs'
const arbeitnowUrl = 'https://www.arbeitnow.com/api/job-board-api'

const isWebLink = (url) => /^https?:\/\//.test(url)

// Gives up after 30 seconds, so a slow website never leaves the student waiting.
async function getJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`The website answered with ${response.status}`)
  return response.json()
}

// "1.5-1.75" becomes "₹1.5 to 1.75 lakh a year".
function readSalary(range) {
  if (!range) return ''
  const [low, high] = range.split('-').map((part) => part.trim())
  return `₹${!high || low === high ? low : `${low} to ${high}`} lakh a year`
}

const pageSize = 20
let indiaListings

function getIndiaPage(page) {
  return getJson(youth4workUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'internship', page }),
  })
}

// The website's own search also matches company names, so every internship is loaded once and ranked here.
// There are only a few pages. The limit of 10 protects the website if that ever changes.
async function loadIndia() {
  const jobs = []
  for (let page = 1, hasMore = true; hasMore && page <= 10; page += 1) {
    const data = await getIndiaPage(page)
    jobs.push(...data.results)
    hasMore = data.hasMore
  }

  const seen = new Set()
  return (
    jobs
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
      // The same internship is sometimes posted several times.
      .filter((listing) => {
        const name = `${listing.role}|${listing.company}|${listing.location}`.toLowerCase()
        return !seen.has(name) && seen.add(name)
      })
  )
}

function getIndia() {
  indiaListings ??= loadIndia().catch((error) => {
    indiaListings = undefined
    throw error
  })
  return indiaListings
}

async function searchIndia({ role, city, page }) {
  const ranked = rankListings(await getIndia(), { role, city })
  return { listings: ranked.slice((page - 1) * pageSize, page * pageSize), hasMore: ranked.length > page * pageSize }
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
  return { listings: rankListings(await loadEuropePage(page), { role, city }), hasMore: page < lastEuropePage }
}

export function searchListings(region, options) {
  return region === 'europe' ? searchEurope(options) : searchIndia(options)
}

// Every internship from one place, for matching with a resume.
// Europe's pages are large, so only the newest three are used, and one failed page does not lose the others.
export async function loadAllListings(region) {
  if (region === 'india') return getIndia()
  const answers = await Promise.allSettled([1, 2, 3].map(loadEuropePage))
  const pages = answers.filter((answer) => answer.status === 'fulfilled').map((answer) => answer.value)
  if (pages.length === 0) throw new Error('No page loaded')
  return [...new Map(pages.flat().map((listing) => [listing.id, listing])).values()]
}
