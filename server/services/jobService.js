import axios from 'axios'
import { getLocationCoordinates, calculateDistance } from '../utils/location.js'

// Mock job data for testing
const mockJobs = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc',
    location: 'Boston, MA',
    description: 'We are seeking an experienced Full Stack Developer with expertise in React, Node.js, and PostgreSQL. Join our dynamic team building cutting-edge web applications.',
    salary: '$120,000 - $150,000',
    remote: false,
    created: new Date().toISOString(),
    url: 'https://example.com/job/1'
  },
  {
    id: '2',
    title: 'React Developer (Remote)',
    company: 'Digital Solutions LLC',
    location: 'Remote',
    description: 'Looking for a talented React developer to join our remote team. Must have 3+ years of experience with React, Redux, and modern JavaScript.',
    salary: '$100,000 - $130,000',
    remote: true,
    created: new Date().toISOString(),
    url: 'https://example.com/job/2'
  },
  {
    id: '3',
    title: 'Python Backend Engineer',
    company: 'DataCore Systems',
    location: 'Cambridge, MA',
    description: 'Join our backend team working on data-intensive applications. Experience with Python, Django, and cloud services required.',
    salary: '$110,000 - $140,000',
    remote: false,
    created: new Date().toISOString(),
    url: 'https://example.com/job/3'
  },
  {
    id: '4',
    title: 'DevOps Engineer',
    company: 'CloudTech Ventures',
    location: 'Worcester, MA',
    description: 'Seeking a DevOps engineer to help build and maintain our cloud infrastructure. AWS, Docker, and Kubernetes experience preferred.',
    salary: '$115,000 - $145,000',
    remote: false,
    created: new Date().toISOString(),
    url: 'https://example.com/job/4'
  },
  {
    id: '5',
    title: 'Frontend Developer (Remote)',
    company: 'WebCraft Studios',
    location: 'Remote',
    description: 'Creative frontend developer needed for exciting client projects. Proficiency in HTML, CSS, JavaScript, and modern frameworks required.',
    salary: '$90,000 - $120,000',
    remote: true,
    created: new Date().toISOString(),
    url: 'https://example.com/job/5'
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Springfield, MA',
    description: 'Join our data science team to work on machine learning and predictive analytics projects. Python, R, and SQL expertise required.',
    salary: '$125,000 - $155,000',
    remote: false,
    created: new Date().toISOString(),
    url: 'https://example.com/job/6'
  },
  {
    id: '7',
    title: 'Mobile App Developer',
    company: 'AppMasters Inc',
    location: 'Providence, RI',
    description: 'iOS and Android developer needed for mobile app development. React Native or Flutter experience is a plus.',
    salary: '$105,000 - $135,000',
    remote: false,
    created: new Date().toISOString(),
    url: 'https://example.com/job/7'
  },
  {
    id: '8',
    title: 'UI/UX Designer (Remote)',
    company: 'Design First',
    location: 'Remote',
    description: 'Talented UI/UX designer needed to create beautiful and intuitive user interfaces. Portfolio required.',
    salary: '$85,000 - $110,000',
    remote: true,
    created: new Date().toISOString(),
    url: 'https://example.com/job/8'
  }
]

/**
 * Search for jobs using various APIs and sources
 */
export async function searchJobs(filters) {
  const { location, radius, remote, keywords } = filters

  let allJobs = []

  // Try to fetch from Adzuna API if credentials are available
  if (process.env.ADZUNA_APP_ID && process.env.ADZUNA_API_KEY) {
    try {
      const adzunaJobs = await searchAdzuna(filters)
      allJobs = [...allJobs, ...adzunaJobs]
    } catch (error) {
      console.error('Adzuna API error:', error.message)
    }
  }

  // If no API results or using mock data
  if (allJobs.length === 0) {
    console.log('Using mock job data')
    allJobs = [...mockJobs]
  }

  // Filter jobs based on criteria
  let filteredJobs = allJobs

  // Filter by keywords
  if (keywords) {
    const keywordLower = keywords.toLowerCase()
    filteredJobs = filteredJobs.filter(job =>
      job.title.toLowerCase().includes(keywordLower) ||
      job.description.toLowerCase().includes(keywordLower) ||
      job.company.toLowerCase().includes(keywordLower)
    )
  }

  // Filter by remote status
  if (!remote) {
    filteredJobs = filteredJobs.filter(job => !job.remote)
  }

  return filteredJobs
}

/**
 * Search Adzuna API for jobs
 */
async function searchAdzuna(filters) {
  const { location, keywords } = filters
  const appId = process.env.ADZUNA_APP_ID
  const apiKey = process.env.ADZUNA_API_KEY

  // Adzuna uses country-specific endpoints
  const country = 'us'
  const url = `https://api.adzuna.com/v1/api/jobs/${country}/search/1`

  try {
    const response = await axios.get(url, {
      params: {
        app_id: appId,
        app_key: apiKey,
        what: keywords || 'software developer',
        where: location,
        results_per_page: 20,
        content-type: 'application/json'
      }
    })

    return response.data.results.map(job => ({
      id: job.id,
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      description: job.description,
      salary: job.salary_min && job.salary_max
        ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}`
        : null,
      remote: job.title.toLowerCase().includes('remote') ||
              job.description.toLowerCase().includes('remote'),
      created: job.created,
      url: job.redirect_url
    }))
  } catch (error) {
    console.error('Adzuna API error:', error.message)
    throw error
  }
}
