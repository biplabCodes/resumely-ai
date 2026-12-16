
const express = require('express')

const User = require('../models/User')
const Analysis = require('../models/Analysis')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

const router = express.Router()

// Admin dashboard statistics
router.get(
  '/stats',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const [
        totalUsers,
        totalAnalyses,
        recentUsers,
        recentAnalyses,
      ] = await Promise.all([
        User.countDocuments(),

        Analysis.countDocuments(),

        User.find()
          .select('name email createdAt')
          .sort({ createdAt: -1 })
          .limit(5),

        Analysis.find()
          .select('fileName createdAt user')
          .populate('user', 'name email')
          .sort({ createdAt: -1 })
          .limit(5),
      ])

      return res.status(200).json({
        success: true,

        statistics: {
          totalUsers,
          totalAnalyses,
        },

        recentUsers,
        recentAnalyses,
      })
    } catch (error) {
      console.error('Admin dashboard error:', error.message)

      return res.status(500).json({
        success: false,
        message: 'Unable to load admin dashboard statistics.',
      })
    }
  }
)

module.exports = router
