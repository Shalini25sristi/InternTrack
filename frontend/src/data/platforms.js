const query = encodeURIComponent
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const groups = ['India', 'Government', 'Startups and tech', 'Big companies', 'Remote', 'Abroad']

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
  { id: 'freshersworld', name: 'Freshersworld', group: 'India', about: 'Jobs and internships for freshers', page: 'https://www.freshersworld.com/' },
  { id: 'workindia', name: 'WorkIndia', group: 'India', about: 'Local and entry-level jobs', page: 'https://www.workindia.in/' },
  { id: 'jooble', name: 'Jooble', group: 'India', about: 'Listings from many job websites', page: 'https://in.jooble.org/jobs-internship' },
  { id: 'adzuna', name: 'Adzuna', group: 'India', about: 'Listings from many job websites', search: (role) => `https://www.adzuna.in/search?q=${query(role)}` },
  { id: 'simplyhired', name: 'SimplyHired', group: 'India', about: 'Listings from many company pages', search: (role) => `https://www.simplyhired.co.in/search?q=${query(role)}` },
  { id: 'careerjet', name: 'Careerjet', group: 'India', about: 'Listings from many company pages', search: (role) => `https://www.careerjet.co.in/jobs?s=${query(role)}&l=India` },
  { id: 'iimjobs', name: 'iimjobs', group: 'India', about: 'Management and finance jobs', page: 'https://www.iimjobs.com/' },
  { id: 'prosple', name: 'Prosple India', group: 'India', about: 'Graduate jobs and internships', page: 'https://in.prosple.com/' },
  { id: 'placementindia', name: 'PlacementIndia', group: 'India', about: 'Jobs across every industry', page: 'https://www.placementindia.com/' },

  { id: 'aicte', name: 'AICTE Internship Portal', group: 'Government', about: 'Internships for students in technical colleges', page: 'https://internship.aicte-india.org/' },
  { id: 'pminternship', name: 'PM Internship Scheme', group: 'Government', about: 'Internships in large companies', page: 'https://pminternship.mca.gov.in/' },
  { id: 'ncs', name: 'National Career Service', group: 'Government', about: 'Jobs and career counselling', page: 'https://www.ncs.gov.in/' },
  { id: 'apprenticeship', name: 'Apprenticeship India', group: 'Government', about: 'Paid apprenticeships', page: 'https://www.apprenticeshipindia.gov.in/' },
  { id: 'niti', name: 'NITI Aayog', group: 'Government', about: 'Internships in public policy', page: 'https://www.niti.gov.in/internship' },
  { id: 'mea', name: 'Ministry of External Affairs', group: 'Government', about: 'Internships in foreign affairs', page: 'https://internship.mea.gov.in/internship' },
  { id: 'mygov', name: 'MyGov', group: 'Government', about: 'Government contests and programmes', page: 'https://www.mygov.in/' },

  { id: 'instahyre', name: 'Instahyre', group: 'Startups and tech', about: 'Tech and product companies', hasProfile: true, page: 'https://www.instahyre.com/' },
  { id: 'wellfound', name: 'Wellfound', group: 'Startups and tech', about: 'Startup jobs, formerly AngelList', hasProfile: true, page: 'https://wellfound.com/jobs' },
  { id: 'cutshort', name: 'Cutshort', group: 'Startups and tech', about: 'Tech jobs in India', hasProfile: true, page: 'https://cutshort.io/jobs' },
  { id: 'hirist', name: 'Hirist', group: 'Startups and tech', about: 'Software and data jobs', page: 'https://www.hirist.com/' },
  { id: 'yc', name: 'Y Combinator', group: 'Startups and tech', about: 'Internships at funded startups', page: 'https://www.ycombinator.com/internships' },
  { id: 'devfolio', name: 'Devfolio', group: 'Startups and tech', about: 'Hackathons across India', page: 'https://devfolio.co/hackathons' },
  { id: 'hackerearth', name: 'HackerEarth', group: 'Startups and tech', about: 'Coding and hiring challenges', page: 'https://www.hackerearth.com/challenges/' },
  { id: 'githublist', name: 'Summer 2027 list on GitHub', group: 'Startups and tech', about: 'Tech internships, mostly in the US', page: 'https://github.com/SimplifyJobs/Summer2027-Internships' },
  { id: 'builtin', name: 'Built In', group: 'Startups and tech', about: 'Tech companies and startups', page: 'https://builtin.com/jobs' },
  { id: 'dice', name: 'Dice', group: 'Startups and tech', about: 'Tech jobs in the US', search: (role) => `https://www.dice.com/jobs?q=${query(role)}` },

  { id: 'google', name: 'Google', group: 'Big companies', about: 'Student programmes and internships', page: 'https://www.google.com/about/careers/applications/students/' },
  { id: 'microsoft', name: 'Microsoft', group: 'Big companies', about: 'Jobs for students and graduates', page: 'https://careers.microsoft.com/v2/global/en/students' },
  { id: 'amazon', name: 'Amazon', group: 'Big companies', about: 'Internships for students', page: 'https://www.amazon.jobs/en/teams/internships-for-students' },
  { id: 'unicef', name: 'UNICEF', group: 'Big companies', about: 'Internships with the United Nations', page: 'https://www.unicef.org/careers/internships' },
  { id: 'worldbank', name: 'World Bank', group: 'Big companies', about: 'Paid programme for young people', page: 'https://www.worldbank.org/en/about/careers/programs-and-internships/internship' },

  { id: 'weworkremotely', name: 'We Work Remotely', group: 'Remote', about: 'Remote jobs', search: (role) => `https://weworkremotely.com/remote-jobs/search?term=${query(role)}` },
  { id: 'remotive', name: 'Remotive', group: 'Remote', about: 'Remote jobs', page: 'https://remotive.com/remote-jobs' },
  { id: 'jobicy', name: 'Jobicy', group: 'Remote', about: 'Remote jobs', page: 'https://jobicy.com/jobs' },
  { id: 'gsoc', name: 'Google Summer of Code', group: 'Remote', about: 'Paid open source projects', page: 'https://summerofcode.withgoogle.com/' },
  { id: 'outreachy', name: 'Outreachy', group: 'Remote', about: 'Paid, remote open source internships', page: 'https://www.outreachy.org/' },
  { id: 'mlh', name: 'MLH Fellowship', group: 'Remote', about: 'Open source training for students', page: 'https://fellowship.mlh.com/' },
  { id: 'himalayas', name: 'Himalayas', group: 'Remote', about: 'Remote internships', page: 'https://himalayas.app/jobs/internship' },
  { id: 'workingnomads', name: 'Working Nomads', group: 'Remote', about: 'Remote jobs', page: 'https://www.workingnomads.com/jobs' },
  { id: 'nodesk', name: 'NoDesk', group: 'Remote', about: 'Remote jobs', page: 'https://nodesk.co/remote-jobs/' },
  { id: 'dynamitejobs', name: 'Dynamite Jobs', group: 'Remote', about: 'Remote jobs', page: 'https://dynamitejobs.com/' },
  { id: 'forage', name: 'Forage', group: 'Remote', about: 'Free practice projects from real companies', page: 'https://www.theforage.com/simulations' },
  { id: 'lfx', name: 'LFX Mentorship', group: 'Remote', about: 'Open source mentorships', page: 'https://mentorship.lfx.linuxfoundation.org/' },

  { id: 'simplify', name: 'Simplify', group: 'Abroad', about: 'Internships, mostly in the US', page: 'https://simplify.jobs/internships' },
  { id: 'arbeitnow', name: 'Arbeitnow', group: 'Abroad', about: 'Jobs in Germany and Europe', page: 'https://www.arbeitnow.com/' },
  { id: 'handshake', name: 'Handshake', group: 'Abroad', about: 'Internships for university students', page: 'https://joinhandshake.com/' },
  { id: 'internshipscom', name: 'Internships.com', group: 'Abroad', about: 'Internships, mostly in the US', page: 'https://www.internships.com/' },
  { id: 'wayup', name: 'WayUp', group: 'Abroad', about: 'Internships and first jobs in the US', page: 'https://www.wayup.com/' },
  { id: 'ripplematch', name: 'RippleMatch', group: 'Abroad', about: 'Matches students with companies', page: 'https://ripplematch.com/' },
  { id: 'themuse', name: 'The Muse', group: 'Abroad', about: 'Internships with company profiles', page: 'https://www.themuse.com/search/level/internship' },
  { id: 'idealist', name: 'Idealist', group: 'Abroad', about: 'Internships at non-profits', page: 'https://www.idealist.org/en/internships' },
  { id: 'aiesec', name: 'AIESEC', group: 'Abroad', about: 'Exchanges and internships abroad', page: 'https://aiesec.org/' },
  { id: 'iaeste', name: 'IAESTE', group: 'Abroad', about: 'Technical internships abroad', page: 'https://iaeste.org/' },
  { id: 'mitacs', name: 'Mitacs Globalink', group: 'Abroad', about: 'Summer research in Canada', page: 'https://www.mitacs.ca/our-programs/globalink-research-internship-students/' },
  { id: 'erasmus', name: 'ErasmusIntern', group: 'Abroad', about: 'Traineeships in Europe', page: 'https://erasmusintern.org/traineeships' },
  { id: 'eurobrussels', name: 'EuroBrussels', group: 'Abroad', about: 'Jobs in European affairs', page: 'https://www.eurobrussels.com/' },
  { id: 'higherin', name: 'Higherin', group: 'Abroad', about: 'Placements and internships in the UK', page: 'https://higherin.com/' },
  { id: 'targetjobs', name: 'targetjobs', group: 'Abroad', about: 'Internships in the UK', page: 'https://targetjobs.co.uk/internships' },
  { id: 'brightnetwork', name: 'Bright Network', group: 'Abroad', about: 'Internships in the UK', page: 'https://www.brightnetwork.co.uk/internships/' },
  { id: 'gradcracker', name: 'Gradcracker', group: 'Abroad', about: 'Science and engineering in the UK', page: 'https://www.gradcracker.com/' },
  { id: 'goabroad', name: 'GoAbroad', group: 'Abroad', about: 'Internship programmes abroad', page: 'https://www.goabroad.com/intern-abroad' },
  { id: 'gooverseas', name: 'Go Overseas', group: 'Abroad', about: 'Internship programmes abroad', page: 'https://www.gooverseas.com/internships-abroad' },
]
