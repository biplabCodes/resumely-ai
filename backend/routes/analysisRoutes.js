
const express = require('express')
const router = express.Router()

const Analysis = require('../models/Analysis')
const authMiddleware = require('../middleware/authMiddleware')

// Get logged-in user's analysis history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const analyses = await Analysis.find({
      user: req.user._id,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: analyses.length,
      analyses,
    })
  } catch (error) {
    console.error('Analysis history error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch analysis history.',
    })
  }
})

module.exports = router
