
const mongoose = require('mongoose')

const databaseMiddleware = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database temporarily unavailable. Please try again shortly.',
    })
  }

  next()
}

module.exports = databaseMiddleware
