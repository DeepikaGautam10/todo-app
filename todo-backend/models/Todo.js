const mongoose = require('mongoose')

// this defines what a todo document looks like in MongoDB
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Number,
    default: () => Date.now(),
  },
})

module.exports = mongoose.model('Todo', todoSchema)
