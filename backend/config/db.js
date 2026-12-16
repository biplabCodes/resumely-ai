
const dns = require('node:dns')
const mongoose = require('mongoose')

// Use Google's DNS for MongoDB SRV lookup
dns.setServers(['8.8.8.8', '8.8.4.4'])

// Disable buffering while MongoDB is disconnected
mongoose.set('bufferCommands', false)

// Connection event listeners
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected successfully!')
})

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected. Waiting for reconnection...')
})

mongoose.connection.on('error', (error) => {
  console.error('MongoDB error:', error.message)
})

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    })

    return true
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    return false
  }
}

module.exports = connectDB
