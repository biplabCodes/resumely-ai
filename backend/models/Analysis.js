


const mongoose = require('mongoose')

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    jobDescription: {
      type: String,
      required: true,
      maxlength: 12000,
    },

    analysis: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

// Fetch a user's history, newest first
analysisSchema.index({ user: 1, createdAt: -1 })

// Automatically delete analyses after 90 days
analysisSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 90 * 24 * 60 * 60 }
)

const Analysis = mongoose.model('Analysis', analysisSchema)

module.exports = Analysis
