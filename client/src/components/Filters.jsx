function Filters({ filters, setFilters }) {
  const handleRadiusChange = (e) => {
    setFilters({ ...filters, radius: parseInt(e.target.value) })
  }

  const handleRemoteToggle = (e) => {
    setFilters({ ...filters, remote: e.target.checked })
  }

  return (
    <div className="mt-6 pt-6 border-t border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Filters</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="radius" className="block text-sm font-medium text-gray-700 mb-2">
            Search Radius: {filters.radius} miles
          </label>
          <input
            type="range"
            id="radius"
            min="5"
            max="100"
            step="5"
            value={filters.radius}
            onChange={handleRadiusChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5 mi</span>
            <span>100 mi</span>
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="remote"
            checked={filters.remote}
            onChange={handleRemoteToggle}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="remote" className="ml-2 block text-sm text-gray-700">
            Include remote jobs
          </label>
        </div>
      </div>
    </div>
  )
}

export default Filters
