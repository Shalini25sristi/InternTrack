const query = encodeURIComponent
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// "search" builds a link to the website's own search page.
// Websites without one open their main jobs page instead.
export const platforms = [
  { id: 'linkedin', name: 'LinkedIn', search: (role) => `https://www.linkedin.com/jobs/search/?keywords=${query(role)}&location=India` },
  { id: 'internshala', name: 'Internshala', search: (role) => `https://internshala.com/internships/keywords-${query(role)}/` },
  { id: 'naukri', name: 'Naukri', search: (role) => `https://www.naukri.com/${slug(role) || 'internship'}-jobs` },
  { id: 'indeed', name: 'Indeed', search: (role) => `https://in.indeed.com/jobs?q=${query(role)}` },
  { id: 'instahyre', name: 'Instahyre', page: 'https://www.instahyre.com/' },
  { id: 'unstop', name: 'Unstop', page: 'https://unstop.com/internships' },
  { id: 'wellfound', name: 'Wellfound', page: 'https://wellfound.com/jobs' },
  { id: 'foundit', name: 'Foundit', page: 'https://www.foundit.in/' },
]
