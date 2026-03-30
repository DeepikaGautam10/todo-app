require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const todosRouter = require('./routes/todos')

const app = express()
const PORT = process.env.PORT || 3001
const MONGO_URI = process.env.MONGO_URI

// middleware
app.use(cors())
app.use(express.json())

// routes
app.use('/api/todos', todosRouter)

// health check
app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running!' })
})

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message)
  })
