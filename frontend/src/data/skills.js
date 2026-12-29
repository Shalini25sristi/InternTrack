// Skills that InternTrack looks for in a resume. "words" lists the other ways people write the same skill.
// "field" matches a name in utils/matching.js. General skills have no field, so they never decide the kind of work.
export const skills = [
  { name: 'Python', field: 'Software', words: ['python', 'django', 'flask', 'fastapi'] },
  { name: 'Java', field: 'Software', words: ['java', 'core java', 'spring boot'] },
  { name: 'JavaScript', field: 'Software', words: ['javascript', 'typescript', 'es6'] },
  { name: 'React', field: 'Software', words: ['react', 'react.js', 'reactjs', 'next.js', 'nextjs', 'redux'] },
  { name: 'Node.js', field: 'Software', words: ['node.js', 'nodejs', 'express.js', 'expressjs'] },
  { name: 'Angular or Vue', field: 'Software', words: ['angular', 'vue', 'vue.js'] },
  { name: 'HTML and CSS', field: 'Software', words: ['html', 'html5', 'css', 'css3', 'tailwind', 'tailwind css', 'bootstrap'] },
  { name: 'C or C++', field: 'Software', words: ['c++', 'c programming', 'c/c++', 'c language'] },
  { name: 'C# or .NET', field: 'Software', words: ['c#', '.net', 'asp.net'] },
  { name: 'PHP', field: 'Software', words: ['php', 'laravel'] },
  { name: 'Mobile apps', field: 'Software', words: ['android', 'kotlin', 'swift', 'flutter', 'react native', 'ios'] },
  { name: 'Databases', field: 'Software', words: ['mysql', 'postgresql', 'mongodb', 'dbms', 'database'] },
  { name: 'Cloud and DevOps', field: 'Software', words: ['aws', 'azure', 'google cloud', 'docker', 'kubernetes', 'devops', 'ci/cd'] },
  { name: 'Git', field: 'Software', words: ['git', 'github', 'gitlab'] },
  { name: 'Programming', field: 'Software', words: ['programming', 'software development', 'web development', 'full stack', 'data structures', 'algorithms', 'oops'] },
  { name: 'Computer Science', field: 'Software', words: ['computer science', 'cse', 'bca', 'mca', 'information technology', 'computer engineering', 'computer applications'] },
  { name: 'Networking', field: 'Software', words: ['computer networking', 'computer networks', 'ccna', 'it support', 'cyber security', 'cybersecurity', 'linux'] },
  { name: 'Embedded systems', field: 'Engineering', words: ['embedded systems', 'microcontrollers', 'arduino', 'raspberry pi', 'iot'] },

  { name: 'Machine Learning', field: 'Data and AI', words: ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'nlp', 'computer vision', 'artificial intelligence'] },
  { name: 'Data analysis', field: 'Data and AI', words: ['data analysis', 'data analytics', 'data science', 'database analysis', 'pandas', 'numpy', 'statistics'] },
  { name: 'SQL', field: 'Data and AI', words: ['sql'] },
  { name: 'Power BI or Tableau', field: 'Data and AI', words: ['power bi', 'tableau', 'looker'] },

  { name: 'UI and UX design', field: 'Design', words: ['ui/ux', 'ux design', 'ui design', 'user research', 'usability', 'wireframing', 'wireframes', 'prototyping', 'figma', 'adobe xd'] },
  { name: 'Graphic design', field: 'Design', words: ['graphic design', 'photoshop', 'illustrator', 'coreldraw', 'canva', 'indesign'] },
  { name: 'Video editing', field: 'Design', words: ['video editing', 'premiere pro', 'after effects', 'animation', 'blender'] },

  { name: 'Digital Marketing', field: 'Marketing', words: ['digital marketing', 'google ads', 'google analytics', 'email marketing', 'wordpress', 'marketing communication'] },
  { name: 'SEO', field: 'Marketing', words: ['seo', 'sem', 'search engine optimization'] },
  { name: 'Social media', field: 'Marketing', words: ['social media', 'instagram marketing', 'influencer'] },
  { name: 'Content writing', field: 'Marketing', words: ['content writing', 'copywriting', 'blog writing', 'content creation', 'content strategy'] },
  { name: 'Marketing', field: 'Marketing', words: ['marketing', 'brand management', 'public relations'] },
  { name: 'Market Research', field: 'Marketing', words: ['market research', 'surveys', 'competitor analysis'] },

  { name: 'Sales', field: 'Sales and business', words: ['sales', 'cold calling', 'lead generation', 'crm', 'negotiation'] },
  { name: 'Business Development', field: 'Sales and business', words: ['business development', 'business strategy', 'business operations', 'client relations', 'relationship management'] },

  { name: 'Accounting', field: 'Finance', words: ['accounting', 'accounts', 'bookkeeping', 'tally', 'gst', 'b.com', 'bcom', 'auditing', 'audit', 'taxation'] },
  { name: 'Finance', field: 'Finance', words: ['finance', 'financial analysis', 'financial modelling', 'financial modeling', 'banking', 'investment management', 'equity research'] },

  { name: 'Recruitment', field: 'HR', words: ['recruitment', 'talent acquisition', 'sourcing', 'resume screening', 'hr recruitment', 'ats'] },
  { name: 'Human Resources', field: 'HR', words: ['human resources', 'human resource', 'hr', 'payroll', 'employee engagement', 'personnel management', 'onboarding'] },

  { name: 'Mechanical Engineering', field: 'Engineering', words: ['mechanical engineering', 'mechanical', 'solidworks', 'ansys', 'catia', 'thermodynamics'] },
  { name: 'Civil Engineering', field: 'Engineering', words: ['civil engineering', 'civil', 'staad pro', 'surveying', 'construction', 'civil drawing'] },
  { name: 'Electrical Engineering', field: 'Engineering', words: ['electrical engineering', 'electrical', 'power systems', 'plc', 'scada'] },
  { name: 'Electronics', field: 'Engineering', words: ['electronics', 'ece', 'vlsi', 'verilog', 'matlab'] },
  { name: 'Chemical Engineering', field: 'Engineering', words: ['chemical engineering', 'process engineering'] },
  { name: 'AutoCAD', field: 'Engineering', words: ['autocad', 'technical drawing', 'drafting'] },

  { name: 'Library Science', words: ['library science', 'cataloguing'] },
  { name: 'Pharmacy', words: ['pharmacy', 'b.pharm', 'pharmacology'] },
  { name: 'Laboratory work', words: ['biochemistry', 'histopathology', 'microbiology', 'biotechnology', 'lab technician'] },
  { name: 'Project management', isGeneral: true, words: ['project management', 'agile', 'scrum', 'jira'] },
  { name: 'Excel', isGeneral: true, words: ['ms excel', 'ms-excel', 'microsoft excel', 'advanced excel', 'ms office', 'microsoft office', 'spreadsheets'] },
  { name: 'Communication', isGeneral: true, words: ['communication skills', 'public speaking', 'presentation skills'] },
  { name: 'Data entry', isGeneral: true, words: ['data entry', 'typing', 'computer operator'] },
]
