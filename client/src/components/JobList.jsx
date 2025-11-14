import JobCard from './JobCard'

function JobList({ jobs }) {
  if (!jobs || jobs.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-gray-900">No jobs found</h3>
        <p className="mt-1 text-gray-500">Try adjusting your search criteria</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 text-gray-600">
        Found {jobs.length} job{jobs.length !== 1 ? 's' : ''}
      </div>
      <div className="space-y-4">
        {jobs.map((job, index) => (
          <JobCard key={job.id || index} job={job} />
        ))}
      </div>
    </div>
  )
}

export default JobList
