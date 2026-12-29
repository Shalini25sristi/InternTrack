const query = encodeURIComponent
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const groups = ['India', 'Government', 'Startups and tech', 'Remote and worldwide']

// Every website where a student can find internships.
// "search" builds a link to the website's own results. The others open their internships or jobs page.
// "hasProfile" marks the ones where students usually keep a profile, for the Profile page.
export const platforms = [
  { id: 'internshala', name: 'Internshala', group: 'India', about: 'Internships for college students', hasProfile: true, search: (role) => `https://internshala.com/internships/keywords-${query(role)}/` },
  { id: 'linkedin', name: 'LinkedIn', group: 'India', about: 'Jobs, internships and recruiters', hasProfile: true, search: (role) => `https://www.linkedin.com/jobs/search/?keywords=${query(role)}&location=India` },
  { id: 'naukri', name: 'Naukri', group: 'India', about: 'Jobs across every industry', hasProfile: true, search: (role) => `https://www.naukri.com/${slug(role) || 'internship'}-jobs` },
  { id: 'indeed', name: 'Indeed', group: 'India', about: 'Listings from many company pages', hasProfile: true, search: (role) => `https://in.indeed.com/jobs?q=${query(role)}` },
  { id: 'unstop', name: 'Unstop', group: 'India', about: 'Internships, contests and hackathons', hasProfile: true, page: 'https://unstop.com/internships' },
  { id: 'foundit', name: 'Foundit', group: 'India', about: 'Jobs, formerly Monster India', hasProfile: true, page: 'https://www.foundit.in/' },
  { id: 'youth4work', name: 'Youth4work', group: 'India', about: 'Internships and skill tests', page: 'https://www.cos.youth4work.com/jobs' },
  { id: 'glassdoor', name: 'Glassdoor', group: 'India', about: 'Jobs with company reviews', hasProfile: true, page: 'https://www.glassdoor.co.in/Job/index.htm' },
  { id: 'shine', name: 'Shine', group: 'India', about: 'Entry-level and experienced jobs', search: (role) => `https://www.shine.com/job-search/${slug(role) || 'internship'}-jobs` },
  { id: 'timesjobs', name: 'TimesJobs', group: 'India', about: 'Jobs across every industry', page: 'https://www.timesjobs.com/' },
  { id: 'apna', name: 'Apna', group: 'India', about: 'Local and entry-level jobs', page: 'https://apna.co/jobs' },

  { id: 'aicte', name: 'AICTE Internship Portal', group: 'Government', about: 'Internships for students in technical colleges', page: 'https://internship.aicte-india.org/' },
  { id: 'pminternship', name: 'PM Internship Scheme', group: 'Government', about: 'Internships in large companies', page: 'https://pminternship.mca.gov.in/' },
  { id: 'ncs', name: 'National Career Service', group: 'Government', about: 'Jobs and career counselling', page: 'https://www.ncs.gov.in/' },
  { id: 'apprenticeship', name: 'Apprenticeship India', group: 'Government', about: 'Paid apprenticeships', page: 'https://www.apprenticeshipindia.gov.in/' },

  { id: 'instahyre', name: 'Instahyre', group: 'Startups and tech', about: 'Tech and product companies', hasProfile: true, page: 'https://www.instahyre.com/' },
  { id: 'wellfound', name: 'Wellfound', group: 'Startups and tech', about: 'Startup jobs, formerly AngelList', hasProfile: true, page: 'https://wellfound.com/jobs' },
  { id: 'cutshort', name: 'Cutshort', group: 'Startups and tech', about: 'Tech jobs in India', hasProfile: true, page: 'https://cutshort.io/jobs' },
  { id: 'hirist', name: 'Hirist', group: 'Startups and tech', about: 'Software and data jobs', page: 'https://www.hirist.com/' },
  { id: 'yc', name: 'Y Combinator', group: 'Startups and tech', about: 'Internships at funded startups', page: 'https://www.ycombinator.com/internships' },

  { id: 'simplify', name: 'Simplify', group: 'Remote and worldwide', about: 'Internships, mostly in the US', page: 'https://simplify.jobs/internships' },
  { id: 'weworkremotely', name: 'We Work Remotely', group: 'Remote and worldwide', about: 'Remote jobs', search: (role) => `https://weworkremotely.com/remote-jobs/search?term=${query(role)}` },
  { id: 'remotive', name: 'Remotive', group: 'Remote and worldwide', about: 'Remote jobs', page: 'https://remotive.com/remote-jobs' },
  { id: 'jobicy', name: 'Jobicy', group: 'Remote and worldwide', about: 'Remote jobs', page: 'https://jobicy.com/jobs' },
  { id: 'arbeitnow', name: 'Arbeitnow', group: 'Remote and worldwide', about: 'Jobs in Germany and Europe', page: 'https://www.arbeitnow.com/' },
  { id: 'gsoc', name: 'Google Summer of Code', group: 'Remote and worldwide', about: 'Paid open source projects', page: 'https://summerofcode.withgoogle.com/' },
  { id: 'outreachy', name: 'Outreachy', group: 'Remote and worldwide', about: 'Paid, remote open source internships', page: 'https://www.outreachy.org/' },
  { id: 'mlh', name: 'MLH Fellowship', group: 'Remote and worldwide', about: 'Open source training for students', page: 'https://fellowship.mlh.com/' },
]
