import express from 'express'
import { searchJobs } from '../services/jobService.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const { location, radius, remote, keywords } = req.query

    if (!location && !keywords) {
      return res.status(400).json({
        error: 'Please provide a location or keywords to search'
      })
    }

    const filters = {
      location: location || '',
      radius: parseInt(radius) || 25,
      remote: remote === 'true',
      keywords: keywords || ''
    }

    const jobs = await searchJobs(filters)

    res.json({
      jobs,
      count: jobs.length,
      filters
    })
  } catch (error) {
    console.error('Error in jobs route:', error)
    res.status(500).json({
      error: 'Failed to fetch jobs',
      message: error.message
    })
  }
})

export default router
