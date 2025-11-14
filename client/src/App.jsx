import { useState, useEffect } from 'react'
import axios from 'axios'
import JobList from './components/JobList'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'

function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    location: '',
    radius: 25,
    remote: false,
    jobType: 'tech',
    keywords: ''
  })

  const searchJobs = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await axios.get('/api/jobs', {
        params: filters
      })
      setJobs(response.data.jobs || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch jobs')
      console.error('Error fetching jobs:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (searchParams) => {
    setFilters(prev => ({ ...prev, ...searchParams }))
  }

  useEffect(() => {
    if (filters.location || filters.keywords) {
      searchJobs()
    }
  }, [filters])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Local Tech Jobs Finder</h1>
          <p className="mt-2 text-blue-100">Find remote and in-person tech jobs in your area</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <SearchBar onSearch={handleSearch} filters={filters} />
          <Filters filters={filters} setFilters={setFilters} />
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Searching for jobs...</p>
          </div>
        ) : (
          <JobList jobs={jobs} />
        )}
      </main>
    </div>
  )
}

export default App
