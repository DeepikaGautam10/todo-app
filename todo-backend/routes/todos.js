const express = require('express')
const Todo = require('../models/Todo')

const router = express.Router()

// GET /api/todos - get all todos, newest first
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 })
    res.json(todos)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch todos' })
  }
})

// POST /api/todos - create a new todo
router.post('/', async (req, res) => {
  try {
    const { title, body } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' })
    }

    const todo = new Todo({ title, body })
    await todo.save()

    res.status(201).json(todo)
  } catch (err) {
    res.status(500).json({ message: 'Failed to create todo' })
  }
})

// PUT /api/todos/:id - update a todo
router.put('/:id', async (req, res) => {
  try {
    const { title, body } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' })
    }

    // { new: true } returns the updated doc instead of the old one
    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, body },
      { new: true }
    )

    if (!updated) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Failed to update todo' })
  }
})

// DELETE /api/todos/:id - delete a todo
router.delete('/:id', async (req, res) => {
   console.log('DELETE id received:', req.params.id) 
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json({ message: 'Deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete todo' })
  }
})

module.exports = router
